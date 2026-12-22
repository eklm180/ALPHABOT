"use client";

import { TradingViewWidget } from "./TradingViewWidget";
import { IconTrend } from "./Icons";

/* Trois mini-graphiques XAUUSD réels (TradingView) sur différents horizons. */
const ranges = [
  { r: "1D", label: "Aujourd'hui" },
  { r: "1M", label: "1 mois" },
  { r: "12M", label: "1 an" },
];

export function GoldHorizons() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {ranges.map((x) => (
        <div key={x.r} className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
            <p className="text-sm font-semibold text-white">XAUUSD · {x.label}</p>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">TradingView</span>
          </div>
          <div className="h-[200px]">
            <TradingViewWidget
              widget="mini-symbol-overview"
              minHeight={200}
              config={{
                symbol: "OANDA:XAUUSD",
                width: "100%",
                height: "100%",
                locale: "fr",
                dateRange: x.r,
                colorTheme: "dark",
                isTransparent: true,
                autosize: true,
                trendLineColor: "rgba(212, 168, 83, 1)",
                underLineColor: "rgba(212, 168, 83, 0.18)",
                underLineBottomColor: "rgba(212, 168, 83, 0)",
                noTimeScale: false,
              }}
              fallback={
                <div className="grid h-[200px] place-items-center px-6 text-center">
                  <div>
                    <IconTrend className="mx-auto h-6 w-6 text-gold-300/70" />
                    <p className="mt-3 text-sm text-mute">Le graphique en direct s&apos;affiche ici une fois le site en ligne.</p>
                  </div>
                </div>
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}
