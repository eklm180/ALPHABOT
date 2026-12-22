"use client";

import { useEffect, useRef } from "react";

/**
 * Arrière-plan animé, décoratif et discret : grille fine, courbes et bougies abstraites qui défilent.
 * Aucun axe, aucun prix, aucun symbole : ce n'est pas un cours de marché.
 */
export function MarketBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1;

    // Séries abstraites générées une fois (marche aléatoire lissée)
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const makeSeries = (n: number, vol: number) => {
      const out: number[] = []; let v = 0, m = 0;
      for (let i = 0; i < n; i++) { m = m * 0.92 + (rnd() - 0.5) * vol; v += m; out.push(v); }
      const min = Math.min(...out), max = Math.max(...out);
      return out.map((x) => (x - min) / (max - min || 1));
    };
    const lines = [
      { s: makeSeries(900, 0.9), y: 0.28, amp: 0.16, speed: 9, alpha: 0.2, width: 1.5 },
      { s: makeSeries(900, 1.2), y: 0.62, amp: 0.2, speed: 14, alpha: 0.12, width: 1.1 },
      { s: makeSeries(900, 0.7), y: 0.84, amp: 0.1, speed: 6, alpha: 0.08, width: 1 },
    ];
    const candles = makeSeries(600, 1.4);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = `${w}px`; cv.style.height = `${h}px`;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const STEP = 14;
    const draw = (t: number) => {
      g.clearRect(0, 0, w, h);
      const scroll = window.scrollY;

      // Grille fine, légère parallaxe
      const gs = 72, oy = -(scroll * 0.15) % gs;
      g.strokeStyle = "rgba(255,255,255,0.04)"; g.lineWidth = 1;
      g.beginPath();
      for (let x = 0.5; x < w; x += gs) { g.moveTo(x, 0); g.lineTo(x, h); }
      for (let y = oy + 0.5; y < h; y += gs) { g.moveTo(0, y); g.lineTo(w, y); }
      g.stroke();

      // Bougies abstraites très discrètes
      const cOff = (t * 0.006) % STEP;
      const cStart = Math.floor(t * 0.006 / STEP);
      const baseY = h * 0.5 - scroll * 0.05;
      for (let i = 0; i * STEP < w + STEP; i++) {
        const k = (cStart + i) % (candles.length - 1);
        const a = candles[k], b = candles[k + 1];
        const x = i * STEP - cOff;
        const y1 = baseY + (0.5 - a) * h * 0.35, y2 = baseY + (0.5 - b) * h * 0.35;
        const up = b >= a;
        g.fillStyle = up ? "rgba(212,168,83,0.08)" : "rgba(255,255,255,0.05)";
        g.fillRect(x, Math.min(y1, y2), 6, Math.max(2, Math.abs(y2 - y1)));
        g.fillRect(x + 2.5, Math.min(y1, y2) - 6, 1, Math.abs(y2 - y1) + 12);
      }

      // Courbes dorées avec halo
      for (const L of lines) {
        const off = (t * L.speed) / 1000;
        const start = Math.floor(off);
        const frac = off - start;
        const yc = h * L.y - scroll * 0.08 * L.speed / 10;
        g.beginPath();
        for (let i = 0; i * 8 < w + 16; i++) {
          const k = (start + i) % L.s.length;
          const x = i * 8 - frac * 8;
          const y = yc + (0.5 - L.s[k]) * h * L.amp;
          if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.strokeStyle = `rgba(212,168,83,${L.alpha})`;
        g.lineWidth = L.width;
        g.shadowColor = "rgba(212,168,83,0.5)"; g.shadowBlur = 8;
        g.stroke();
        g.shadowBlur = 0;
      }

      // Balayage lumineux vertical, très lent
      const sx = ((t * 0.02) % (w + 400)) - 200;
      const grd = g.createLinearGradient(sx - 200, 0, sx + 200, 0);
      grd.addColorStop(0, "rgba(212,168,83,0)"); grd.addColorStop(0.5, "rgba(212,168,83,0.025)"); grd.addColorStop(1, "rgba(212,168,83,0)");
      g.fillStyle = grd; g.fillRect(sx - 200, 0, 400, h);
    };

    let raf = 0, last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 images/s
      last = now;
      draw(now);
    };
    if (reduce) draw(0); else raf = requestAnimationFrame(loop);
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(loop); };
    document.addEventListener("visibilitychange", onVis);
    const onScroll = () => { if (reduce) draw(0); };
    addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize); removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <canvas ref={ref} className="absolute inset-0" />
      {/* vignette pour garder le texte lisible */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% 40%, transparent 50%, rgba(5,5,5,.7) 100%)" }} />
    </div>
  );
}
