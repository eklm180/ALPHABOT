"use client";

import { TradingViewCredit, TradingViewWidget } from "./TradingViewWidget";
import { HeroChart } from "./HeroChart";
import { goldChartConfig } from "@/lib/tvChart";

/** Graphique interactif XAUUSD + synthèse technique de TradingView (tendances). */
export function GoldCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
      <div className="card p-2 sm:p-3">
        <TradingViewWidget
          widget="advanced-chart"
          minHeight={720}
          className="h-[720px]"
          fallback={<div className="h-[720px]"><HeroChart /></div>}
          config={goldChartConfig("60")}
        />
      </div>
      <div className="card flex flex-col p-5">
        <p className="eyebrow">Tendances</p>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Synthèse calculée par TradingView à partir de moyennes mobiles et d&apos;oscillateurs. Changez l&apos;unité de temps pour
          comparer la tendance de court et de long terme. Indication informative, pas une recommandation.
        </p>
        <TradingViewWidget
          widget="technical-analysis"
          minHeight={420}
          className="mt-4 flex-1"
          config={{
            interval: "1h",
            width: "100%",
            isTransparent: true,
            height: 420,
            symbol: "OANDA:XAUUSD",
            showIntervalTabs: true,
            displayMode: "single",
            locale: "fr",
            colorTheme: "dark",
          }}
        />
      </div>
      <div className="lg:col-span-2"><TradingViewCredit /></div>
    </div>
  );
}
