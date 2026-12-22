/**
 * Calcul des statistiques à partir de data/trades.json (historique réel exporté de MT5).
 * Toutes les valeurs affichées sur la page Performances proviennent de ces calculs.
 */
import raw from "../../data/trades.json";

export type Trade = {
  id: string;
  symbol: string;
  direction: "buy" | "sell" | null;
  volume: number;
  openTime: string | null;
  openPrice: number | null;
  closeTime: string;
  closePrice: number | null;
  profit: number;
};

type Data = {
  source: string | null;
  generatedAt: string | null;
  currency: string | null;
  deposits: { time: string; amount: number }[];
  trades: Trade[];
};

const data = raw as unknown as Data;

export type Stats = ReturnType<typeof computeStats>;

export function computeStats() {
  const trades = [...data.trades].sort((a, b) => a.closeTime.localeCompare(b.closeTime));
  const deposits = [...data.deposits].sort((a, b) => a.time.localeCompare(b.time));
  const hasData = trades.length > 0;

  const wins = trades.filter((t) => t.profit > 0);
  const losses = trades.filter((t) => t.profit < 0);
  const grossWin = wins.reduce((s, t) => s + t.profit, 0);
  const grossLoss = losses.reduce((s, t) => s + t.profit, 0);
  const net = grossWin + grossLoss;

  // Courbe de balance : dépôts/retraits + résultat de chaque trade, dans l'ordre chronologique.
  type Ev = { time: string; delta: number; kind: "flow" | "trade" };
  const events: Ev[] = [
    ...deposits.map((d) => ({ time: d.time, delta: d.amount, kind: "flow" as const })),
    ...trades.map((t) => ({ time: t.closeTime, delta: t.profit, kind: "trade" as const })),
  ].sort((a, b) => a.time.localeCompare(b.time) || (a.kind === "flow" ? -1 : 1));

  let balance = 0;
  let peak = 0;
  let maxDdAbs = 0;
  let maxDdPct = 0;
  const curve: { time: string; balance: number }[] = [];
  for (const e of events) {
    balance += e.delta;
    if (e.kind === "flow") {
      // Un dépôt ou un retrait déplace aussi le sommet de référence : ce n'est pas un gain ni une perte.
      peak = Math.max(peak + e.delta, balance);
      curve.push({ time: e.time, balance });
      continue;
    }
    peak = Math.max(peak, balance);
    const dd = peak - balance;
    if (dd > maxDdAbs) maxDdAbs = dd;
    if (peak > 0 && dd / peak > maxDdPct) maxDdPct = dd / peak;
    curve.push({ time: e.time, balance });
  }
  const hasCapital = deposits.some((d) => d.amount > 0);

  // Résultats mensuels (mois de clôture du trade)
  const months = new Map<string, { month: string; trades: number; wins: number; profit: number; startBalance: number }>();
  let running = 0;
  for (const e of events) {
    const month = e.time.slice(0, 7);
    if (e.kind === "trade") {
      if (!months.has(month)) months.set(month, { month, trades: 0, wins: 0, profit: 0, startBalance: running });
      const m = months.get(month)!;
      m.trades++;
      if (e.delta > 0) m.wins++;
      m.profit += e.delta;
    }
    running += e.delta;
  }
  const monthly = [...months.values()].map((m) => ({
    ...m,
    returnPct: hasCapital && m.startBalance > 0 ? (m.profit / m.startBalance) * 100 : null,
  }));

  return {
    hasData,
    source: data.source,
    generatedAt: data.generatedAt,
    currency: data.currency || "",
    totalTrades: trades.length,
    wins: wins.length,
    losses: losses.length,
    breakeven: trades.length - wins.length - losses.length,
    winRate: trades.length ? (wins.length / trades.length) * 100 : 0,
    net,
    grossWin,
    grossLoss,
    profitFactor: grossLoss < 0 ? grossWin / Math.abs(grossLoss) : null,
    avgWin: wins.length ? grossWin / wins.length : 0,
    avgLoss: losses.length ? grossLoss / losses.length : 0,
    best: trades.length ? Math.max(...trades.map((t) => t.profit)) : 0,
    worst: trades.length ? Math.min(...trades.map((t) => t.profit)) : 0,
    maxDrawdownAbs: maxDdAbs,
    maxDrawdownPct: hasCapital ? maxDdPct * 100 : null,
    firstDate: trades[0]?.closeTime ?? null,
    lastDate: trades[trades.length - 1]?.closeTime ?? null,
    curve,
    monthly,
    trades: [...trades].reverse(),
  };
}
