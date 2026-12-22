"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { MotionValue } from "framer-motion";

/**
 * Ordinateur portable fin en aluminium (three.js), écran bord à bord, dont le capot s'ouvre au défilement.
 * L'écran affiche une ILLUSTRATION d'interface de trading : aucun cours réel.
 */

const W = 3.2, D = 2.24, BASE_H = 0.09, LID_T = 0.05, SCREEN_H = 2.06;

/* ---------- Écran : interface de trading dessinée sur un canvas ---------- */
type Candle = { o: number; c: number; h: number; l: number };

function makeScreen() {
  const cv = document.createElement("canvas");
  cv.width = 1600; cv.height = 1030;
  const g = cv.getContext("2d")!;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  let p = 600, n = 0;
  const next = (): Candle => {
    const o = p;
    n++;
    const c = Math.min(900, Math.max(200, p + (rnd() - 0.5) * 70 + Math.sin(n / 9) * 16 - 3));
    p = c;
    return { o, c, h: Math.min(o, c) - 4 - rnd() * 30, l: Math.max(o, c) + 4 + rnd() * 30 };
  };
  const candles: Candle[] = Array.from({ length: 110 }, next);

  const font = (w: number, sz: number) => `${w} ${sz}px 'Inter Variable', Arial, sans-serif`;
  const BG = "#0d1016", PANEL = "#12161d", LINE = "rgba(255,255,255,0.07)", MUTED = "#7d8593";
  const watch = ["XAUUSD", "XAGUSD", "EURUSD", "DXY", "US10Y", "SPX"];

  const draw = () => {
    g.fillStyle = BG; g.fillRect(0, 0, 1600, 1030);
    // barre système
    g.fillStyle = "#07090c"; g.fillRect(0, 0, 1600, 30);
    g.fillStyle = "#d8d8d8"; g.font = font(600, 15);
    g.fillText("ALPHA IA", 18, 20);
    g.fillStyle = "#a9adb5"; g.font = font(500, 15);
    ["Fichier", "Édition", "Affichage", "Graphique", "Fenêtre", "Aide"].forEach((t, i) => g.fillText(t, 110 + i * 86, 20));
    g.fillStyle = "#a9adb5"; g.fillText("Illustration", 1500, 20);
    // barre d'outils
    g.fillStyle = PANEL; g.fillRect(0, 30, 1600, 52);
    g.fillStyle = "#d4a853"; g.beginPath(); g.roundRect(14, 42, 28, 28, 7); g.fill();
    g.fillStyle = "#000"; g.font = font(800, 17); g.fillText("A", 22, 62);
    g.fillStyle = "#fff"; g.font = font(700, 19); g.fillText("XAUUSD", 56, 63);
    g.fillStyle = MUTED; g.font = font(500, 16); g.fillText("Or / Dollar US", 140, 63);
    ["1m", "5m", "15m", "1H", "4H", "1J"].forEach((t, i) => {
      const x = 300 + i * 52;
      if (t === "1H") { g.fillStyle = "#1f2733"; g.beginPath(); g.roundRect(x - 8, 44, 44, 26, 6); g.fill(); }
      g.fillStyle = t === "1H" ? "#fff" : MUTED; g.font = font(600, 15); g.fillText(t, x, 62);
    });
    g.fillStyle = MUTED; g.font = font(500, 15); g.fillText("ƒx  Indicateurs", 640, 62); g.fillText("Alertes", 790, 62);
    g.fillStyle = "#2962ff"; g.beginPath(); g.roundRect(1220, 42, 94, 28, 6); g.fill();
    g.fillStyle = "#fff"; g.font = font(600, 14); g.fillText("Partager", 1238, 61);
    // outils à gauche
    g.fillStyle = PANEL; g.fillRect(0, 82, 44, 948);
    g.strokeStyle = LINE; g.beginPath(); g.moveTo(44, 82); g.lineTo(44, 1030); g.stroke();
    for (let i = 0; i < 12; i++) { g.strokeStyle = i === 2 ? "#d4a853" : "#59606c"; g.lineWidth = 2; g.strokeRect(13, 102 + i * 54, 18, 18); }
    // zone graphique
    const cx0 = 54, cx1 = 1258, cy0 = 92, cy1 = 930;
    g.strokeStyle = "rgba(255,255,255,0.045)"; g.lineWidth = 1;
    for (let y = cy0 + 60; y < cy1; y += 84) { g.beginPath(); g.moveTo(cx0, y); g.lineTo(cx1, y); g.stroke(); }
    for (let x = cx0 + 100; x < cx1; x += 150) { g.beginPath(); g.moveTo(x, cy0); g.lineTo(x, cy1); g.stroke(); }
    g.fillStyle = "#c9ced6"; g.font = font(600, 15); g.fillText("XAUUSD · 1H · OANDA", cx0 + 10, cy0 + 22);
    g.fillStyle = "#26a69a"; g.fillText("●", cx0 + 190, cy0 + 22);
    // bougies
    const step = (cx1 - cx0 - 40) / candles.length;
    candles.forEach((k, i) => {
      const x = cx0 + 20 + i * step, up = k.c < k.o;
      g.strokeStyle = g.fillStyle = up ? "#26a69a" : "#ef5350";
      g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x, k.h); g.lineTo(x, k.l); g.stroke();
      g.fillRect(x - step * 0.32, Math.min(k.o, k.c), step * 0.64, Math.max(2, Math.abs(k.c - k.o)));
    });
    // moyenne mobile
    g.strokeStyle = "#d4a853"; g.lineWidth = 2.5; g.beginPath();
    candles.forEach((_, i) => {
      const sl = candles.slice(Math.max(0, i - 12), i + 1);
      const m = sl.reduce((a, k) => a + k.c, 0) / sl.length;
      const x = cx0 + 20 + i * step;
      i ? g.lineTo(x, m) : g.moveTo(x, m);
    });
    g.stroke();
    const last = candles[candles.length - 1];
    g.setLineDash([5, 5]); g.strokeStyle = "rgba(239,83,80,.55)"; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(cx0, last.c); g.lineTo(cx1, last.c); g.stroke(); g.setLineDash([]);
    // échelle de droite (graduations sans valeurs)
    g.fillStyle = BG; g.fillRect(cx1, 82, 70, 860);
    g.strokeStyle = LINE; g.beginPath(); g.moveTo(cx1, 82); g.lineTo(cx1, 942); g.stroke();
    for (let y = cy0 + 60; y < cy1; y += 84) { g.fillStyle = "#3a404b"; g.fillRect(cx1 + 10, y - 1, 30, 2); }
    g.fillStyle = "#ef5350"; g.beginPath(); g.roundRect(cx1 + 4, last.c - 11, 60, 22, 4); g.fill();
    // axe du temps
    g.fillStyle = MUTED; g.font = font(500, 14);
    ["Lun", "Mar", "Mer", "Jeu", "Ven", "Lun", "Mar", "Mer"].forEach((t, i) => g.fillText(t, cx0 + 80 + i * 150, 958));
    // barre du bas
    g.fillStyle = PANEL; g.fillRect(44, 972, 1284, 58);
    g.fillStyle = MUTED; g.font = font(600, 14);
    ["1J", "5J", "1M", "3M", "6M", "YTD", "1A", "Tout"].forEach((t, i) => g.fillText(t, 64 + i * 48, 1006));
    g.fillText("Visuel d'illustration · aucun cours réel affiché", 520, 1006);
    // liste de suivi à droite
    g.fillStyle = PANEL; g.fillRect(1328, 82, 272, 948);
    g.strokeStyle = LINE; g.beginPath(); g.moveTo(1328, 82); g.lineTo(1328, 1030); g.stroke();
    g.fillStyle = "#fff"; g.font = font(700, 17); g.fillText("Liste de suivi", 1346, 118);
    g.fillStyle = MUTED; g.font = font(500, 13); g.fillText("Symbole", 1346, 148); g.fillText("Tendance", 1500, 148);
    watch.forEach((sym, i) => {
      const y = 168 + i * 54;
      if (i === 0) { g.fillStyle = "#1b2330"; g.fillRect(1330, y - 6, 270, 48); g.fillStyle = "#d4a853"; g.fillRect(1330, y - 6, 3, 48); }
      g.fillStyle = "#e6e8eb"; g.font = font(600, 16); g.fillText(sym, 1346, y + 24);
      g.strokeStyle = i % 2 ? "#ef5350" : "#26a69a"; g.lineWidth = 2; g.beginPath();
      for (let k = 0; k < 14; k++) {
        const xx = 1500 + k * 6, yy = y + 22 + Math.sin(k * 0.9 + i * 1.7 + n * 0.05) * 6 + (i % 2 ? k * 0.4 : -k * 0.4);
        k ? g.lineTo(xx, yy) : g.moveTo(xx, yy);
      }
      g.stroke();
    });
    g.fillStyle = "#fff"; g.font = font(700, 17); g.fillText("ALPHA IA", 1346, 530);
    g.fillStyle = "#26a69a"; g.beginPath(); g.arc(1352, 558, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#c9ced6"; g.font = font(500, 15); g.fillText("Exécution automatique", 1366, 563);
    g.fillStyle = MUTED; g.font = font(500, 14);
    ["Ordres envoyés à MT5", "Règles fixes", "Sans intervention"].forEach((t, i) => g.fillText("• " + t, 1346, 600 + i * 30));
  };
  draw();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return {
    tex,
    tick() { candles.shift(); candles.push(next()); draw(); tex.needsUpdate = true; },
  };
}

/** Plateau : clavier aux touches noires gravées (AZERTY) et grand pavé tactile en verre (fond transparent). */
function makeDeck() {
  const cv = document.createElement("canvas");
  const CW = 2048, CH = 1434; // proportions W x D
  cv.width = CW; cv.height = CH;
  const g = cv.getContext("2d")!;
  g.clearRect(0, 0, CW, CH);
  const rr = (x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const font = (w: number, sz: number) => `${w} ${sz}px 'Inter Variable', Arial, sans-serif`;

  const key = (x: number, y: number, w: number, h: number, label = "", small = false) => {
    // découpe sombre autour de la touche
    rr(x - 5, y - 5, w + 10, h + 10, 14); g.fillStyle = "rgba(10,10,12,0.85)"; g.fill();
    rr(x, y, w, h, 11);
    const grd = g.createLinearGradient(0, y, 0, y + h);
    grd.addColorStop(0, "#1b1c1f"); grd.addColorStop(1, "#0f1012");
    g.fillStyle = grd; g.fill();
    if (label) {
      g.fillStyle = "rgba(235,235,235,0.82)";
      g.font = font(500, small ? 19 : 30);
      g.textAlign = small ? "left" : "center"; g.textBaseline = small ? "bottom" : "middle";
      if (small) g.fillText(label, x + 12, y + h - 10); else g.fillText(label, x + w / 2, y + h / 2 + 1);
      g.textAlign = "left"; g.textBaseline = "alphabetic";
    }
  };

  const kx = 150, kw = CW - 300;
  const gap = 14;
  let y = 70;
  // rangée de fonctions
  const fh = 62;
  {
    const n = 14, u = (kw - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) key(kx + i * (u + gap), y, u, fh, i === 0 ? "esc" : i < 13 ? `F${i}` : "", true);
  }
  y += fh + gap + 6;
  const KH = 112;
  type K = [number, string, boolean?];
  const rows: K[][] = [
    [[1, "²"], [1, "&"], [1, "é"], [1, "\""], [1, "'"], [1, "("], [1, "§"], [1, "è"], [1, "!"], [1, "ç"], [1, "à"], [1, ")"], [1, "-"], [1.5, "⌫", true]],
    [[1.5, "⇥", true], [1, "A"], [1, "Z"], [1, "E"], [1, "R"], [1, "T"], [1, "Y"], [1, "U"], [1, "I"], [1, "O"], [1, "P"], [1, "^"], [1, "$"], [1, ""]],
    [[1.8, "⇪", true], [1, "Q"], [1, "S"], [1, "D"], [1, "F"], [1, "G"], [1, "H"], [1, "J"], [1, "K"], [1, "L"], [1, "M"], [1, "ù"], [1.7, "↩", true]],
    [[1.3, "⇧", true], [1, "<"], [1, "W"], [1, "X"], [1, "C"], [1, "V"], [1, "B"], [1, "N"], [1, ","], [1, ";"], [1, ":"], [1, "="], [2.2, "⇧", true]],
  ];
  rows.forEach((row) => {
    const sum = row.reduce((a, k) => a + k[0], 0);
    const u = (kw - gap * (row.length - 1)) / sum;
    let xx = kx;
    row.forEach(([w, l, sm]) => { key(xx, y, u * w, KH, l, !!sm); xx += u * w + gap; });
    y += KH + gap;
  });
  {
    const u = (kw - gap * 13) / 14.5;
    let xx = kx;
    [["fn", 1], ["ctrl", 1], ["alt", 1], ["cmd", 1.25]].forEach(([l, w]) => { key(xx, y, u * (w as number), KH, l as string, true); xx += u * (w as number) + gap; });
    const arrowsW = u * 3 + gap * 2;
    const spaceW = kx + kw - xx - (u * 1.25 + gap) - (u + gap) - arrowsW - gap;
    key(xx, y, spaceW, KH); xx += spaceW + gap;
    key(xx, y, u * 1.25, KH, "cmd", true); xx += u * 1.25 + gap;
    key(xx, y, u, KH, "alt", true); xx += u + gap;
    const hh = KH / 2 - 3;
    key(xx, y + KH / 2 + 3, u, hh, "◀"); key(xx + u + gap, y, u, hh, "▲");
    key(xx + u + gap, y + KH / 2 + 3, u, hh, "▼"); key(xx + (u + gap) * 2, y + KH / 2 + 3, u, hh, "▶");
  }

  // pavé tactile en verre
  const tw = 1000, th = 560, tx = (CW - tw) / 2, ty = CH - th - 60;
  rr(tx, ty, tw, th, 30);
  const tg = g.createLinearGradient(0, ty, 0, ty + th);
  tg.addColorStop(0, "rgba(255,255,255,0.06)"); tg.addColorStop(1, "rgba(0,0,0,0.04)");
  g.fillStyle = tg; g.fill();
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 4; g.stroke();
  rr(tx + 3, ty + 3, tw - 6, th - 6, 27); g.strokeStyle = "rgba(255,255,255,0.07)"; g.lineWidth = 2; g.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Contour en rectangle arrondi (vue de dessus) pour l'extrusion du châssis. */
function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function slab(w: number, h: number, depth: number, r: number, bevel: number) {
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(w - bevel * 2, h - bevel * 2, r), {
    depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 24,
  });
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  return geo;
}

/* ---------- Téléphone : écran d'application (illustration) ---------- */
function makePhoneScreen() {
  const cv = document.createElement("canvas");
  cv.width = 780; cv.height = 1640;
  const g = cv.getContext("2d")!;
  const font = (w: number, s: number) => `${w} ${s}px 'Inter Variable', Arial, sans-serif`;
  let phase = 0;

  const gauge = (cx: number, cy: number, r: number, value: number, label: string, sub: string) => {
    const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
    for (let i = 0; i < 6; i++) {
      const s0 = a0 + ((a1 - a0) * i) / 6 + 0.02, s1 = a0 + ((a1 - a0) * (i + 1)) / 6 - 0.02;
      g.beginPath(); g.arc(cx, cy, r, s0, s1); g.arc(cx, cy, r * 0.62, s1, s0, true); g.closePath();
      g.fillStyle = `rgba(0,0,0,${0.05 + i * 0.035})`; g.fill();
    }
    g.fillStyle = "#8a8a8a"; g.font = font(500, 24); g.textAlign = "center";
    ["Faible", "", "Moyenne", "", "Forte"].forEach((t, i) => {
      if (!t) return;
      const a = a0 + ((a1 - a0) * i) / 4;
      g.fillText(t, cx + Math.cos(a) * (r + 44), cy + Math.sin(a) * (r + 44) + 8);
    });
    const a = a0 + (a1 - a0) * value;
    g.save(); g.translate(cx, cy); g.rotate(a);
    g.fillStyle = "#111"; g.beginPath(); g.moveTo(0, -9); g.lineTo(r * 0.92, 0); g.lineTo(0, 9); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = "#111"; g.beginPath(); g.arc(cx, cy, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(cx, cy, 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#6b6b6b"; g.font = font(500, 30); g.fillText(label, cx, cy + r * 0.75);
    g.fillStyle = "#111"; g.font = font(700, 38); g.fillText(sub, cx, cy + r * 0.75 + 46);
    g.textAlign = "left";
  };

  const draw = () => {
    g.clearRect(0, 0, 780, 1640);
    g.save();
    g.beginPath(); g.roundRect(0, 0, 780, 1640, 110); g.clip();
    g.fillStyle = "#f6f6f4"; g.fillRect(0, 0, 780, 1640);
    // barre d'état + capteur
    g.fillStyle = "#111"; g.font = font(700, 36); g.fillText("9:41", 70, 92);
    g.beginPath(); g.roundRect(285, 42, 210, 66, 33); g.fill();
    g.fillRect(616, 70, 10, 20); g.fillRect(632, 62, 10, 28); g.fillRect(648, 54, 10, 36);
    g.beginPath(); g.roundRect(672, 58, 54, 30, 8); g.fill();
    // en-tête
    g.textAlign = "center";
    g.fillStyle = "#6b6b6b"; g.font = font(600, 30); g.fillText("XAUUSD", 390, 190);
    g.fillStyle = "#111"; g.font = font(800, 38); g.fillText("Or / Dollar US", 390, 236);
    g.textAlign = "left";
    g.strokeStyle = "#111"; g.lineWidth = 5; g.beginPath(); g.moveTo(80, 170); g.lineTo(58, 194); g.lineTo(80, 218); g.stroke();
    // onglets
    g.fillStyle = "#8a8a8a"; g.font = font(500, 30); g.fillText("Résumé", 50, 330);
    g.fillStyle = "#111"; g.font = font(700, 32); g.fillText("Marché", 300, 330);
    g.fillStyle = "#8a8a8a"; g.font = font(500, 30); g.fillText("Bot", 600, 330);
    g.fillStyle = "#e9e9e6"; g.fillRect(0, 366, 780, 3);
    g.fillStyle = "#111"; g.fillRect(270, 362, 190, 7);
    // titre
    g.fillStyle = "#111"; g.font = font(800, 46); g.fillText("Conditions de marché", 50, 460);
    g.fillStyle = "#7a7a7a"; g.font = font(500, 29);
    ["Lecture rapide de l'activité du GOLD", "pendant les sessions de la journée."].forEach((t, i) => g.fillText(t, 50, 512 + i * 40));
    // badge illustration
    g.fillStyle = "#111"; g.beginPath(); g.roundRect(50, 600, 210, 48, 24); g.fill();
    g.fillStyle = "#f2c55a"; g.font = font(700, 24); g.fillText("Illustration", 82, 633);
    // jauges
    const v1 = 0.55 + Math.sin(phase) * 0.06, v2 = 0.68 + Math.cos(phase * 0.8) * 0.05;
    gauge(200, 860, 150, v1, "Volatilité", "Moyenne");
    gauge(580, 860, 150, v2, "Activité", "Élevée");
    // mini graphique
    g.fillStyle = "#fff"; g.beginPath(); g.roundRect(40, 1140, 700, 380, 36); g.fill();
    g.fillStyle = "#111"; g.font = font(700, 32); g.fillText("Tendance du jour", 80, 1205);
    g.fillStyle = "#8a8a8a"; g.font = font(500, 24); g.fillText("Visuel d'illustration, aucun cours réel", 80, 1245);
    g.beginPath();
    for (let i = 0; i <= 60; i++) {
      const x = 80 + i * 10.3, y = 1420 - (Math.sin(i / 8 + phase * 0.5) * 45 + i * 1.6);
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.strokeStyle = "#c9962a"; g.lineWidth = 6; g.lineJoin = "round"; g.stroke();
    g.lineTo(698, 1490); g.lineTo(80, 1490); g.closePath();
    const grd = g.createLinearGradient(0, 1280, 0, 1490); grd.addColorStop(0, "rgba(230,178,60,.35)"); grd.addColorStop(1, "rgba(230,178,60,0)");
    g.fillStyle = grd; g.fill();
    // barre d'accueil
    g.fillStyle = "#111"; g.beginPath(); g.roundRect(270, 1592, 240, 12, 6); g.fill();
    g.restore();
  };
  draw();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return { tex, tick(dt: number) { phase += dt; draw(); tex.needsUpdate = true; } };
}

/* ---------- Positions clés selon le défilement ---------- */
const ease = (t: number) => t * t * (3 - 2 * t);
type Key = { lid: number; x: number; y: number; ry: number; rx: number; s: number };
type PKey = { x: number; y: number; z: number; rx: number; ry: number; rz: number };
const PKEYS: { p: number; k: PKey }[] = [
  { p: 0, k: { x: 5.2, y: -3.2, z: 1.5, rx: 0.4, ry: -0.9, rz: 0.3 } },
  { p: 0.35, k: { x: 5.2, y: -3.2, z: 1.5, rx: 0.4, ry: -0.9, rz: 0.3 } },
  { p: 0.75, k: { x: 3.05, y: 0.05, z: 1.6, rx: 0.12, ry: -0.42, rz: 0.06 } },
  { p: 1, k: { x: 2.25, y: -0.15, z: 1.9, rx: 0.08, ry: -0.32, rz: 0.04 } },
];
function pkeyAt(p: number): PKey {
  let i = 0;
  while (i < PKEYS.length - 2 && p > PKEYS[i + 1].p) i++;
  const a = PKEYS[i], b = PKEYS[i + 1];
  const t = ease(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
  const L = (u: number, v: number) => u + (v - u) * t;
  return { x: L(a.k.x, b.k.x), y: L(a.k.y, b.k.y), z: L(a.k.z, b.k.z), rx: L(a.k.rx, b.k.rx), ry: L(a.k.ry, b.k.ry), rz: L(a.k.rz, b.k.rz) };
}
const KEYS: { p: number; k: Key }[] = [
  { p: 0, k: { lid: 1.35, x: 1.75, y: 0.15, ry: -0.55, rx: 0.42, s: 0.82 } },
  { p: 0.45, k: { lid: -0.22, x: 1.6, y: 0.0, ry: -0.42, rx: 0.3, s: 0.86 } },
  { p: 1, k: { lid: -0.24, x: -0.45, y: -0.85, ry: 0.0, rx: 0.3, s: 1.0 } },
];
function keyAt(p: number): Key {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = ease(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
  const L = (u: number, v: number) => u + (v - u) * t;
  return { lid: L(a.k.lid, b.k.lid), x: L(a.k.x, b.k.x), y: L(a.k.y, b.k.y), ry: L(a.k.ry, b.k.ry), rx: L(a.k.rx, b.k.rx), s: L(a.k.s, b.k.s) };
}

export function Laptop3D({ progress }: { progress: MotionValue<number> }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // WebGL indisponible : le texte du hero reste lisible
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 1.1, 9);
    camera.lookAt(0, 0.4, 0);

    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 5, 4); scene.add(key);
    const rimL = new THREE.DirectionalLight(0xdfe6ff, 1.1); rimL.position.set(-5, 3, -2); scene.add(rimL);
    const warm = new THREE.DirectionalLight(0xffc766, 0.9); warm.position.set(-4, 1, -3); scene.add(warm);

    // Aluminium anodisé gris sidéral, finition microbillée
    const alu = new THREE.MeshPhysicalMaterial({ color: 0x6a6d73, metalness: 1, roughness: 0.42, clearcoat: 0.1, clearcoatRoughness: 0.4, envMapIntensity: 0.9 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0a0a0b, metalness: 0.3, roughness: 0.6 });

    const laptop = new THREE.Group();
    // Base : plateau aux coins arrondis, à plat (l'extrusion se fait sur Z puis on bascule)
    const base = new THREE.Mesh(slab(W, D, BASE_H, 0.16, 0.03), alu);
    base.rotation.x = -Math.PI / 2;
    base.position.y = BASE_H / 2;
    laptop.add(base);
    const deck = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.08, D - 0.08),
      new THREE.MeshStandardMaterial({ map: makeDeck(), transparent: true, roughness: 0.55, metalness: 0.2 })
    );
    deck.rotation.x = -Math.PI / 2;
    deck.position.set(0, BASE_H + 0.0015, 0);
    laptop.add(deck);
    // encoche de préhension à l'avant
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.025, 0.02), dark);
    scoop.position.set(0, BASE_H - 0.012, D / 2 - 0.004);
    laptop.add(scoop);
    // ports latéraux
    const port = new THREE.BoxGeometry(0.01, 0.022, 0.1);
    [[-W / 2, -0.55], [-W / 2, -0.38], [-W / 2, 0.55], [W / 2, -0.45], [W / 2, 0.5]].forEach(([x, z]) => {
      const m = new THREE.Mesh(port, dark); m.position.set(x as number, BASE_H / 2, z as number); laptop.add(m);
    });

    // Charnière noire sur toute la largeur
    const hingeBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, W - 0.5, 24), new THREE.MeshStandardMaterial({ color: 0x111113, metalness: 0.6, roughness: 0.4 }));
    hingeBar.rotation.z = Math.PI / 2;
    hingeBar.position.set(0, BASE_H + 0.01, -D / 2 + 0.05);
    laptop.add(hingeBar);

    // Capot (pivot sur l'arête arrière)
    const hinge = new THREE.Group();
    hinge.position.set(0, BASE_H + 0.01, -D / 2 + 0.05);
    laptop.add(hinge);
    const LH = SCREEN_H + 0.14;
    const lid = new THREE.Mesh(slab(W, LH, LID_T, 0.16, 0.02), alu);
    lid.position.set(0, LH / 2, 0);
    hinge.add(lid);
    // Dalle noire bord à bord (verre)
    const glassFront = new THREE.Mesh(
      new THREE.ShapeGeometry(roundedRectShape(W - 0.05, LH - 0.05, 0.14), 16),
      new THREE.MeshPhysicalMaterial({ color: 0x030303, metalness: 0, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.6 })
    );
    glassFront.position.set(0, LH / 2, LID_T / 2 + 0.001);
    hinge.add(glassFront);
    const screen = makeScreen();
    const DW = W - 0.16, DH = DW * (1030 / 1600);
    const display = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshBasicMaterial({ map: screen.tex, toneMapped: false }));
    display.position.set(0, LH / 2 - 0.005, LID_T / 2 + 0.002);
    hinge.add(display);
    // encoche de la caméra
    const notch = new THREE.Mesh(new THREE.ShapeGeometry(roundedRectShape(0.34, 0.09, 0.03), 8), new THREE.MeshBasicMaterial({ color: 0x030303 }));
    notch.position.set(0, LH / 2 + DH / 2 - 0.035, LID_T / 2 + 0.003);
    hinge.add(notch);
    const cam = new THREE.Mesh(new THREE.CircleGeometry(0.012, 16), new THREE.MeshBasicMaterial({ color: 0x1a2233 }));
    cam.position.set(0, LH / 2 + DH / 2 - 0.03, LID_T / 2 + 0.004);
    hinge.add(cam);
    // reflet du verre par-dessus l'image
    const glare = new THREE.Mesh(
      new THREE.PlaneGeometry(DW, DH),
      new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.18, envMapIntensity: 1.4, depthWrite: false })
    );
    glare.position.set(0, LH / 2 - 0.005, LID_T / 2 + 0.005);
    hinge.add(glare);

    // reflet de l'écran sur le clavier
    const glow = new THREE.PointLight(0xffd27a, 0, 4);
    glow.position.set(0, 0.9, -0.6);
    laptop.add(glow);

    laptop.position.y = -0.2;
    const pivot = new THREE.Group();
    pivot.add(laptop);
    scene.add(pivot);

    // téléphone
    const PW = 0.98, PH = 2.02, PT = 0.085;
    const phoneMat = new THREE.MeshPhysicalMaterial({ color: 0x1d1e21, metalness: 0.9, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.8 });
    const phone = new THREE.Group();
    phone.add(new THREE.Mesh(new RoundedBoxGeometry(PW, PH, PT, 6, 0.12), phoneMat));
    const pScreen = makePhoneScreen();
    const pDisplay = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.06, PH - 0.06), new THREE.MeshBasicMaterial({ map: pScreen.tex, transparent: true, toneMapped: false }));
    pDisplay.position.z = PT / 2 + 0.002;
    phone.add(pDisplay);
    const btnGeo = new RoundedBoxGeometry(0.02, 0.2, 0.04, 2, 0.008);
    [[-PW / 2 - 0.006, 0.45], [-PW / 2 - 0.006, 0.18], [PW / 2 + 0.006, 0.3]].forEach(([x, y]) => {
      const b = new THREE.Mesh(btnGeo, phoneMat); b.position.set(x, y, 0); phone.add(b);
    });
    scene.add(phone);

    // ombre douce
    const sc = document.createElement("canvas"); sc.width = sc.height = 256;
    const sg = sc.getContext("2d")!;
    const grd = sg.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(0,0,0,.8)"); grd.addColorStop(1, "rgba(0,0,0,0)");
    sg.fillStyle = grd; sg.fillRect(0, 0, 256, 256);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.6, D * 1.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.21;
    laptop.add(shadow);

    const narrow = () => el.clientWidth < 768;
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = narrow() ? 13 : 9;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(el);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, visible = true, sp = progress.get(), lastTick = 0, lastPhone = 0;
    const frame = (now: number) => {
      sp += (progress.get() - sp) * 0.08;
      const k = keyAt(Math.min(1, Math.max(0, sp)));
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      hinge.rotation.x = k.lid;
      const nx = narrow();
      pivot.position.set(nx ? 0 : k.x, k.y + (nx ? 1.4 * (1 - Math.min(1, sp * 1.3)) : 0), 0);
      pivot.rotation.set(k.rx + mouse.y * 0.06, k.ry + mouse.x * 0.12, 0);
      pivot.scale.setScalar(k.s * (nx ? 0.95 - 0.25 * Math.min(1, sp) : 1));
      const open = Math.min(1, Math.max(0, (1.35 - k.lid) / 1.5));
      (display.material as THREE.MeshBasicMaterial).color.setScalar(0.25 + 0.75 * open);
      glow.intensity = open * 0.15;
      if (!reduce && now - lastTick > 900 && open > 0.6) { screen.tick(); lastTick = now; }
      const pk = pkeyAt(Math.min(1, Math.max(0, sp)));
      const float = reduce ? 0 : Math.sin(now / 1100) * 0.04;
      if (nx) {
        // sur mobile : le téléphone reste discret, en bas à droite
        phone.position.set(pk.x * 0.32, pk.y * 0.6 - 0.9 + float, pk.z);
        phone.scale.setScalar(0.62);
      } else {
        phone.position.set(pk.x, pk.y + float, pk.z);
        phone.scale.setScalar(1);
      }
      phone.rotation.set(pk.rx + mouse.y * 0.08, pk.ry + mouse.x * 0.18, pk.rz);
      phone.visible = sp > 0.3;
      if (!reduce && phone.visible && now - lastPhone > 60) { pScreen.tick(0.06); lastPhone = now; }
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    });
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
        mats.forEach((mt) => { (mt as THREE.MeshBasicMaterial).map?.dispose(); mt.dispose(); });
      });
      pmrem.dispose(); renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [progress]);

  return <div ref={host} aria-hidden className="h-full w-full" />;
}
