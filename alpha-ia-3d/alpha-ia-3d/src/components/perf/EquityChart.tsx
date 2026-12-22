"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { dateTime, money } from "@/lib/format";

type Point = { time: string; balance: number };

/** Courbe de capital (balance) tracée à partir de l'historique réel. */
export function EquityChart({ points, currency }: { points: Point[]; currency: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [w, setW] = useState(800);
  const [hover, setHover] = useState<number | null>(null);
  const H = 320, pad = { l: 64, r: 16, t: 16, b: 28 };

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(320, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (points.length < 2) return null;
  const vals = points.map((p) => p.balance);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.08; max += span * 0.08;
  const x = (i: number) => pad.l + (i / (points.length - 1)) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const d = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.balance).toFixed(1)}`).join(" ");
  const ticks = Array.from({ length: 5 }, (_, i) => min + ((max - min) * i) / 4);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left;
    const i = Math.round(((px - pad.l) / (w - pad.l - pad.r)) * (points.length - 1));
    setHover(Math.max(0, Math.min(points.length - 1, i)));
  };

  return (
    <div ref={wrap} className="relative">
      <svg width={w} height={H} className="block max-w-full" onPointerMove={onMove} onPointerLeave={() => setHover(null)} role="img" aria-label="Courbe de capital">
        <defs>
          <linearGradient id="eq-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9b970" stopOpacity=".3" />
            <stop offset="1" stopColor="#d9b970" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="rgba(239,226,198,.06)" />
            <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" className="fill-mute font-mono text-[10px]">
              {Math.round(t).toLocaleString("fr-FR")}
            </text>
          </g>
        ))}
        <motion.path
          d={`${d} L${x(points.length - 1)} ${H - pad.b} L${x(0)} ${H - pad.b}Z`}
          fill="url(#eq-area)"
          initial={reduce ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.8 }}
        />
        <motion.path
          d={d} fill="none" stroke="#d9b970" strokeWidth="2" strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="rgba(217,185,112,.35)" />
            <circle cx={x(hover)} cy={y(points[hover].balance)} r="4.5" fill="#fbf6e9" stroke="#b08632" strokeWidth="2" />
          </g>
        )}
        <text x={pad.l} y={H - 6} className="fill-mute font-mono text-[10px]">{dateTime(points[0].time).slice(0, 10)}</text>
        <text x={w - pad.r} y={H - 6} textAnchor="end" className="fill-mute font-mono text-[10px]">{dateTime(points[points.length - 1].time).slice(0, 10)}</text>
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute rounded-lg border border-gold-300/30 bg-ink-700 px-3 py-2 text-xs"
          style={{ left: Math.min(x(hover) + 12, w - 190), top: 8 }}
        >
          <p className="font-mono text-white">{money(points[hover].balance, currency)}</p>
          <p className="text-mute">{dateTime(points[hover].time)}</p>
        </div>
      )}
    </div>
  );
}
