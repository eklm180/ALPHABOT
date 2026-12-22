/**
 * Horaires des grandes sessions de marché, définis dans le fuseau de chaque place
 * (l'heure d'été est donc gérée automatiquement).
 */
export type Session = { id: string; name: string; tz: string; open: number; close: number; color: string };

export const SESSIONS: Session[] = [
  { id: "sydney", name: "Sydney", tz: "Australia/Sydney", open: 7, close: 16, color: "#8c6a26" },
  { id: "tokyo", name: "Tokyo", tz: "Asia/Tokyo", open: 9, close: 18, color: "#b08632" },
  { id: "londres", name: "Londres", tz: "Europe/London", open: 8, close: 17, color: "#d9b970" },
  { id: "newyork", name: "New York", tz: "America/New_York", open: 8, close: 17, color: "#f3e6c4" },
];

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function parts(date: Date, tz: string) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" });
    fmtCache.set(tz, f);
  }
  const p = Object.fromEntries(f.formatToParts(date).map((x) => [x.type, x.value]));
  return { wd: p.weekday as string, h: Number(p.hour), m: Number(p.minute) };
}

/** Une session est ouverte du lundi au vendredi, entre ses heures d'ouverture locales. */
export function sessionOpen(s: Session, date: Date) {
  const { wd, h, m } = parts(date, s.tz);
  if (wd === "Sat" || wd === "Sun") return false;
  const t = h + m / 60;
  return t >= s.open && t < s.close;
}

/**
 * Marché de l'or (référence CME Globex, heure de New York) :
 * du dimanche 18 h au vendredi 17 h, avec une pause quotidienne de 17 h à 18 h.
 * Les jours fériés et les horaires propres à chaque courtier ne sont pas pris en compte.
 */
export function goldOpen(date: Date) {
  const { wd, h } = parts(date, "America/New_York");
  if (wd === "Sat") return false;
  if (wd === "Sun") return h >= 18;
  if (wd === "Fri") return h < 17;
  return h !== 17;
}

/** Découpe la journée locale en segments où une condition est vraie (pas de 15 min). */
export function daySegments(dayStart: Date, test: (d: Date) => boolean) {
  const STEP = 15, N = (24 * 60) / STEP;
  const segs: { from: number; to: number }[] = [];
  let cur: { from: number; to: number } | null = null;
  for (let i = 0; i < N; i++) {
    const d = new Date(dayStart.getTime() + i * STEP * 60000);
    if (test(d)) {
      if (!cur) cur = { from: i * STEP, to: (i + 1) * STEP };
      else cur.to = (i + 1) * STEP;
    } else if (cur) { segs.push(cur); cur = null; }
  }
  if (cur) segs.push(cur);
  return segs;
}

export const minToLabel = (min: number) =>
  `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
