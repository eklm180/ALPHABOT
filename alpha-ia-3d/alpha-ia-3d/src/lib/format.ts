export const money = (v: number, cur: string) =>
  `${v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${cur ? ` ${cur}` : ""}`;

export const signedMoney = (v: number, cur: string) => `${v > 0 ? "+" : ""}${money(v, cur)}`;

export const pct = (v: number, digits = 1) => `${v.toLocaleString("fr-FR", { maximumFractionDigits: digits, minimumFractionDigits: digits })} %`;

/** Les dates de MT5 sont en heure du serveur du courtier, sans fuseau : on les affiche telles quelles. */
export const dateTime = (iso: string | null) => {
  if (!iso) return "—";
  const [d, t = ""] = iso.split("T");
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y} ${t.slice(0, 5)}`;
};

const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
export const monthLabel = (ym: string) => {
  const [y, m] = ym.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
};
