"use client";

import { TradingViewWidget } from "./TradingViewWidget";

/** Bandeau de cotations en direct (widget officiel TradingView). Masqué s'il ne peut pas se charger. */
export function MarketTicker() {
  return (
    <div className="relative z-[1] mt-[108px] border-b border-white/[0.08] bg-black">
      <TradingViewWidget
        widget="ticker-tape"
        quiet
        minHeight={46}
        config={{
          symbols: [
            { proName: "OANDA:XAUUSD", title: "Or / Dollar" },
            { proName: "OANDA:XAGUSD", title: "Argent / Dollar" },
            { proName: "TVC:DXY", title: "Dollar Index" },
            { proName: "TVC:US10Y", title: "Taux US 10 ans" },
            { proName: "FX:EURUSD", title: "EUR / USD" },
            { proName: "SP:SPX", title: "S&P 500" },
          ],
          showSymbolLogo: true,
          isTransparent: true,
          displayMode: "adaptive",
          colorTheme: "dark",
          locale: "fr",
        }}
      />
    </div>
  );
}
