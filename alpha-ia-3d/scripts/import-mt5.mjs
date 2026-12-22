#!/usr/bin/env node
/**
 * Convertit l'export CSV de MetaTrader 5 (script mql5/ExportHistoryALPHA.mq5)
 * en data/trades.json, utilisé par la page « Performances ».
 *
 * Usage :
 *   npm run import:mt5 -- chemin/vers/alpha_history.csv
 * Options :
 *   --symbol=XAUUSD   ne garder que ce symbole (recommandé si le compte trade autre chose)
 *   --magic=123456    ne garder que les positions ouvertes par ce magic number (celui du bot)
 *
 * Aucune donnée n'est inventée : chaque trade provient d'une ligne de l'export.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, basename } from "node:path";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const opt = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("=")));

if (!file) {
  console.error("Indiquez le fichier CSV : npm run import:mt5 -- alpha_history.csv");
  process.exit(1);
}

// MT5 peut écrire en UTF-16 ou ANSI selon les options : on gère les deux.
const buf = readFileSync(resolve(file));
let text = buf[0] === 0xff && buf[1] === 0xfe ? buf.toString("utf16le") : buf.toString("utf8");
text = text.replace(/^\uFEFF/, "");

const lines = text.split(/\r?\n/).filter((l) => l.trim());
const header = lines.shift().split(";").map((h) => h.trim());
const required = ["time", "position", "kind", "direction", "symbol", "volume", "price", "profit", "commission", "swap"];
for (const r of required) {
  if (!header.includes(r)) {
    console.error(`Colonne manquante : « ${r} ». Utilisez le script ExportHistoryALPHA.mq5 fourni.`);
    process.exit(1);
  }
}
const rows = lines.map((l) => {
  const cells = l.split(";");
  return Object.fromEntries(header.map((h, i) => [h, (cells[i] ?? "").trim()]));
});

// "2024.05.01 13:45:10" -> "2024-05-01T13:45:10" (heure du serveur du courtier)
const iso = (t) => t.replace(/^(\d{4})\.(\d{2})\.(\d{2})\s+/, "$1-$2-$3T");
const num = (v) => Number(String(v).replace(",", ".")) || 0;

const deposits = [];
const positions = new Map();
let currency = null;

for (const r of rows) {
  currency = currency || r.currency || null;
  if (r.kind === "balance") {
    deposits.push({ time: iso(r.time), amount: num(r.profit) });
    continue;
  }
  if (r.kind !== "in" && r.kind !== "out") continue;
  const id = r.position;
  const p = positions.get(id) || { id, symbol: r.symbol, direction: null, volume: 0, openTime: null, openPrice: null, closeTime: null, closePrice: null, profit: 0, magic: null, closed: false };
  p.profit += num(r.profit) + num(r.commission) + num(r.swap);
  if (r.kind === "in") {
    p.direction = r.direction;
    p.volume += num(r.volume);
    p.openTime = p.openTime || iso(r.time);
    p.openPrice = p.openPrice ?? num(r.price);
    p.magic = r.magic ?? null;
  } else {
    // Une clôture « sell » ferme un achat, et inversement.
    if (!p.direction) p.direction = r.direction === "sell" ? "buy" : "sell";
    if (!p.volume) p.volume = num(r.volume);
    p.closeTime = iso(r.time);
    p.closePrice = num(r.price);
    p.closed = true;
  }
  positions.set(id, p);
}

let trades = [...positions.values()].filter((p) => p.closed);
if (opt.symbol) trades = trades.filter((t) => t.symbol.toUpperCase().startsWith(opt.symbol.toUpperCase()));
if (opt.magic) trades = trades.filter((t) => t.magic === opt.magic);

trades = trades
  .sort((a, b) => a.closeTime.localeCompare(b.closeTime))
  .map(({ closed, magic, ...t }) => ({ ...t, volume: Math.round(t.volume * 100) / 100, profit: Math.round(t.profit * 100) / 100 }));

const out = {
  source: `Export MetaTrader 5 (${basename(file)})`,
  generatedAt: new Date().toISOString(),
  currency,
  deposits: deposits.sort((a, b) => a.time.localeCompare(b.time)),
  trades,
};

writeFileSync(resolve("data/trades.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`✓ ${trades.length} trades clôturés et ${deposits.length} mouvements de solde importés dans data/trades.json`);
if (!trades.length) console.log("  Aucun trade clôturé trouvé : vérifiez la période exportée et les filtres --symbol / --magic.");
