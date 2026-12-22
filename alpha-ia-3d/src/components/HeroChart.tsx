"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Graphique d'ILLUSTRATION, style MetaTrader : bougies + moyenne mobile + volume,
 * puis RSI(14), MACD(12,26,9) et ATR(14) calculés sur la même série.
 * Il ne s'affiche que si le graphique TradingView réel ne peut pas se charger ;
 * la série est générée et aucune échelle de prix n'est affichée.
 */

type Candle = { o: number; h: number; l: number; c: number; v: number };

const SHOW = 96; // bougies visibles
const WARM = 40; // historique pour initialiser les indicateurs
const W = 1200;

function generator(seed0: number) {
  let seed = seed0, p = 100, n = 0;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return (): Candle => {
    n++;
    const drift = Math.sin(n / 23) * 0.05 + Math.sin(n / 7) * 0.03;
    const o = p;
    const c = o + drift + (rnd() - 0.5) * 0.42;
    const h = Math.max(o, c) + rnd() * 0.18;
    const l = Math.min(o, c) - rnd() * 0.18;
    p = c;
    return { o, h, l, c, v: 0.2 + rnd() * 0.8 + (Math.abs(c - o) > 0.25 ? 0.5 : 0) };
  };
}

const sma = (a: number[], k: number) => a.map((_, i) => (i < k - 1 ? NaN : a.slice(i - k + 1, i + 1).reduce((s, x) => s + x, 0) / k));
function ema(a: number[], k: number) {
  const m = 2 / (k + 1), out: number[] = [];
  a.forEach((x, i) => out.push(i === 0 ? x : x * m + out[i - 1] * (1 - m)));
  return out;
}
function rsi(c: number[], k = 14) {
  const out: number[] = [NaN];
  let g = 0, l = 0;
  for (let i = 1; i < c.length; i++) {
    const d = c[i] - c[i - 1];
    const up = Math.max(d, 0), dn = Math.max(-d, 0);
    if (i <= k) { g += up / k; l += dn / k; out.push(i === k ? 100 - 100 / (1 + g / (l || 1e-9)) : NaN); }
    else { g = (g * (k - 1) + up) / k; l = (l * (k - 1) + dn) / k; out.push(100 - 100 / (1 + g / (l || 1e-9))); }
  }
  return out;
}
function atr(cs: Candle[], k = 14) {
  const tr = cs.map((x, i) => (i === 0 ? x.h - x.l : Math.max(x.h - x.l, Math.abs(x.h - cs[i - 1].c), Math.abs(x.l - cs[i - 1].c))));
  const out: number[] = [];
  tr.forEach((t, i) => out.push(i < k ? NaN : i === k ? tr.slice(1, k + 1).reduce((s, x) => s + x, 0) / k : (out[i - 1] * (k - 1) + t) / k));
  return out;
}

const path = (vals: number[], y: (v: number) => number, x: (i: number) => number) =>
  vals.map((v, i) => (Number.isNaN(v) ? "" : `${i && !Number.isNaN(vals[i - 1]) ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`)).join(" ");

function Pane({ label, h, children, last }: { label: string; h: number; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`relative min-h-0 ${last ? "" : "border-b border-white/25"}`} style={{ flex: h }}>
      <svg viewBox={`0 0 ${W} 100`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {[25, 50, 75].map((y) => <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="rgba(255,255,255,.14)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        {Array.from({ length: 16 }, (_, i) => <line key={i} x1={i * 80 + 40} x2={i * 80 + 40} y1="0" y2="100" stroke="rgba(255,255,255,.1)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        {children}
      </svg>
      <span className="absolute left-2 top-1 font-mono text-[10px] text-white/80">{label}</span>
    </div>
  );
}

export function HeroChart() {
  const gen = useMemo(() => generator(17), []);
  const [all, setAll] = useState<Candle[]>(() => Array.from({ length: SHOW + WARM }, gen));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setAll((cs) => [...cs.slice(1), gen()]), 1200);
    return () => clearInterval(id);
  }, [gen]);

  const closes = all.map((c) => c.c);
  const ma = sma(closes, 20).slice(WARM);
  const r = rsi(closes).slice(WARM);
  const e12 = ema(closes, 12), e26 = ema(closes, 26);
  const macdAll = e12.map((v, i) => v - e26[i]);
  const sigAll = ema(macdAll, 9);
  const macd = macdAll.slice(WARM), sig = sigAll.slice(WARM);
  const at = atr(all).slice(WARM);
  const cs = all.slice(WARM);

  const step = (W - 20) / SHOW;
  const x = (i: number) => 10 + i * step + step / 2;
  const bw = step * 0.62;

  // échelles internes (0–100 par panneau), sans valeur de prix affichée
  const hi = Math.max(...cs.map((c) => c.h)), lo = Math.min(...cs.map((c) => c.l));
  const yP = (v: number) => 6 + (1 - (v - lo) / (hi - lo)) * 70; // le bas du panneau est réservé au volume
  const vmax = Math.max(...cs.map((c) => c.v));
  const mAbs = Math.max(...macd.map(Math.abs), ...sig.map(Math.abs));
  const yM = (v: number) => 50 - (v / mAbs) * 44;
  const aMin = Math.min(...at), aMax = Math.max(...at);
  const yA = (v: number) => 90 - ((v - aMin) / (aMax - aMin || 1)) * 80;

  return (
    <div className="relative flex h-full w-full flex-col bg-black">
      <Pane label="XAUUSD · H1 · Illustration — MA (20)" h={50}>
        {cs.map((c, i) => (
          <rect key={`v${i}`} x={x(i) - 1} width="2" y={100 - (c.v / vmax) * 16} height={(c.v / vmax) * 16} fill="#2ecc40" opacity=".8" />
        ))}
        {cs.map((c, i) => {
          const up = c.c >= c.o;
          return (
            <g key={i}>
              <line x1={x(i)} x2={x(i)} y1={yP(c.h)} y2={yP(c.l)} stroke={up ? "#2ecc40" : "#f0f0f0"} strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <rect x={x(i) - bw / 2} width={bw} y={yP(Math.max(c.o, c.c))} height={Math.max(0.4, Math.abs(yP(c.o) - yP(c.c)))}
                fill={up ? "#000" : "#f0f0f0"} stroke={up ? "#2ecc40" : "#f0f0f0"} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </g>
          );
        })}
        <path d={path(ma, yP, x)} fill="none" stroke="#ff3b30" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </Pane>
      <Pane label="RSI (14)" h={16}>
        <path d={path(r, (v) => 100 - v, x)} fill="none" stroke="#3d8bff" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
      </Pane>
      <Pane label="MACD (12, 26, 9)" h={18}>
        <line x1="0" x2={W} y1="50" y2="50" stroke="rgba(255,255,255,.3)" vectorEffect="non-scaling-stroke" />
        {macd.map((v, i) => <line key={i} x1={x(i)} x2={x(i)} y1="50" y2={yM(v)} stroke="#d9d9d9" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
        <path d={path(sig, yM, x)} fill="none" stroke="#ff3b30" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
      </Pane>
      <Pane label="ATR (14)" h={16} last>
        <path d={path(at, yA, x)} fill="none" stroke="#20c9b5" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
      </Pane>
      <span className="pointer-events-none absolute bottom-2 right-3 rounded bg-black/80 px-2 py-0.5 text-[10px] text-white/70">
        Illustration · le cours réel s&apos;affiche ici une fois le site en ligne
      </span>
    </div>
  );
}
