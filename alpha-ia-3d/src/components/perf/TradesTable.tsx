"use client";

import { useState } from "react";
import type { Trade } from "@/lib/stats";
import { dateTime, signedMoney } from "@/lib/format";

const PAGE = 15;

/** Historique des trades, paginé, avec filtre gagnants / perdants. */
export function TradesTable({ trades, currency }: { trades: Trade[]; currency: string }) {
  const [filter, setFilter] = useState<"all" | "win" | "loss">("all");
  const [page, setPage] = useState(0);
  const list = trades.filter((t) => (filter === "win" ? t.profit > 0 : filter === "loss" ? t.profit < 0 : true));
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const rows = list.slice(page * PAGE, page * PAGE + PAGE);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-white/10 p-1" role="group" aria-label="Filtrer les trades">
          {([["all", "Tous"], ["win", "Gagnants"], ["loss", "Perdants"]] as const).map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => { setFilter(k); setPage(0); }}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${filter === k ? "bg-gold-300 text-ink" : "text-mute hover:text-champagne"}`}
              aria-pressed={filter === k}
            >
              {l}
            </button>
          ))}
        </div>
        <p className="text-sm text-mute">{list.length} trade{list.length > 1 ? "s" : ""}</p>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-white/[0.07]">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-white/[0.03] text-left text-xs uppercase tracking-wider text-mute">
            <tr>
              <th className="px-4 py-3 font-medium">Clôture</th>
              <th className="px-4 py-3 font-medium">Symbole</th>
              <th className="px-4 py-3 font-medium">Sens</th>
              <th className="px-4 py-3 font-medium">Volume</th>
              <th className="px-4 py-3 font-medium">Ouverture</th>
              <th className="px-4 py-3 font-medium">Prix</th>
              <th className="px-4 py-3 text-right font-medium">Résultat</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.id} className="border-t border-white/[0.05] transition-colors hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono text-xs">{dateTime(t.closeTime)}</td>
                <td className="px-4 py-3">{t.symbol}</td>
                <td className="px-4 py-3">{t.direction === "buy" ? "Achat" : t.direction === "sell" ? "Vente" : "—"}</td>
                <td className="px-4 py-3 font-mono">{t.volume.toLocaleString("fr-FR")}</td>
                <td className="px-4 py-3 font-mono text-xs text-mute">{dateTime(t.openTime)}</td>
                <td className="px-4 py-3 font-mono text-xs text-mute">
                  {t.openPrice ?? "—"} → {t.closePrice ?? "—"}
                </td>
                <td className={`px-4 py-3 text-right font-mono ${t.profit > 0 ? "text-emerald-300" : t.profit < 0 ? "text-rose-300" : "text-mute"}`}>
                  {signedMoney(t.profit, currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-end gap-3 text-sm">
          <button type="button" className="btn-line btn-sm disabled:opacity-40" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Précédent</button>
          <span className="text-mute">{page + 1} / {pages}</span>
          <button type="button" className="btn-line btn-sm disabled:opacity-40" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}>Suivant</button>
        </div>
      )}
    </div>
  );
}
