"use client";

import { TradingViewWidget } from "./TradingViewWidget";
import { HeroChart } from "./HeroChart";
import { goldChartConfig } from "@/lib/tvChart";

/** Graphique XAUUSD réel en vedette sur l'accueil ; illustration étiquetée si TradingView est indisponible. */
export function HeroMarket() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-ink-900">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-[10px] font-bold text-black">Au</span>
          <span className="font-semibold text-white">XAUUSD</span>
          <span className="hidden text-mute sm:inline">Or / Dollar US</span>
        </div>
        <span className="text-xs text-mute">TradingView</span>
      </div>
      <TradingViewWidget
        widget="advanced-chart"
        minHeight={560}
        className="h-[560px] sm:h-[720px]"
        fallback={<div className="h-[560px] sm:h-[720px]"><HeroChart /></div>}
        config={goldChartConfig("60")}
      />
    </div>
  );
}
