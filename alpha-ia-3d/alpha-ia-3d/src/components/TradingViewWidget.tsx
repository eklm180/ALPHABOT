"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Nom du widget TradingView, ex. "advanced-chart", "technical-analysis", "single-quote". */
  widget: string;
  config: Record<string, unknown>;
  className?: string;
  /** Hauteur réservée pendant le chargement (évite les sauts de mise en page). */
  minHeight?: number;
  /** Contenu affiché si TradingView ne se charge pas (sinon un message). */
  fallback?: React.ReactNode;
  /** N'affiche rien en cas d'échec. */
  quiet?: boolean;
};

/**
 * Intègre un widget officiel TradingView (données de marché réelles fournies par TradingView).
 * Si le script ne se charge pas (bloqueur, réseau), un message clair remplace le widget :
 * aucune donnée n'est jamais simulée.
 */
export function TradingViewWidget({ widget, config, className = "", minHeight = 120, fallback, quiet }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const json = JSON.stringify(config);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    el.innerHTML = "";
    const inner = document.createElement("div");
    inner.className = "tradingview-widget-container__widget";
    inner.style.height = "100%";
    el.appendChild(inner);

    const script = document.createElement("script");
    script.src = `https://s3.tradingview.com/external-embedding/embed-widget-${widget}.js`;
    script.async = true;
    script.type = "text/javascript";
    script.innerHTML = json;
    script.onerror = () => setFailed(true);
    el.appendChild(script);

    // Si TradingView est bloqué (bloqueur, réseau, aperçu restreint), aucun iframe n'apparaît :
    // on bascule alors sur le contenu de secours au lieu de laisser un cadre vide.
    const noWidget = window.setTimeout(() => {
      if (!el.querySelector("iframe")) setFailed(true);
    }, 6000);

    return () => { window.clearTimeout(noWidget); el.innerHTML = ""; };
  }, [widget, json]);

  return (
    <div className={className} style={{ minHeight: failed && quiet ? 0 : minHeight }}>
      {failed && quiet ? null : failed && fallback ? (
        <div key="fallback" className="h-full">{fallback}</div>
      ) : failed ? (
        <div key="message" className="flex h-full min-h-[inherit] items-center justify-center rounded-xl border border-white/10 p-6 text-center text-sm text-mute">
          Les données TradingView n&apos;ont pas pu être chargées (connexion ou bloqueur de contenu).
        </div>
      ) : (
        <div key="widget" ref={host} className="tradingview-widget-container h-full" style={{ minHeight }} />
      )}
    </div>
  );
}

export function TradingViewCredit() {
  return (
    <p className="mt-3 text-[11px] text-mute/70">
      Données de marché fournies par{" "}
      <a href="https://fr.tradingview.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-champagne">
        TradingView
      </a>
      . Elles peuvent être différées selon la source.
    </p>
  );
}
