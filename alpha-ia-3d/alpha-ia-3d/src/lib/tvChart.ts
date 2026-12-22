/**
 * Configuration commune du graphique TradingView XAUUSD (données réelles),
 * avec les indicateurs affichés comme dans MetaTrader :
 * moyenne mobile, volume, RSI (14), MACD (12, 26, 9) et ATR (14).
 */
export const goldChartConfig = (interval = "60") => ({
  autosize: true,
  symbol: "OANDA:XAUUSD",
  interval,
  timezone: "Europe/Paris",
  theme: "dark",
  style: "1",
  locale: "fr",
  backgroundColor: "rgba(0, 0, 0, 1)",
  gridColor: "rgba(255, 255, 255, 0.08)",
  hide_side_toolbar: false,
  allow_symbol_change: false,
  save_image: false,
  calendar: false,
  studies: ["MASimple@tv-basicstudies", "RSI@tv-basicstudies", "MACD@tv-basicstudies", "ATR@tv-basicstudies"],
  support_host: "https://www.tradingview.com",
});
