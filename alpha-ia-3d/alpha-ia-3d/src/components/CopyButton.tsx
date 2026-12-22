"use client";

import { useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(value); } catch { /* presse-papiers indisponible */ }
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      className="btn-line btn-sm"
      aria-label={label}
    >
      {done ? "Copié ✓" : "Copier"}
    </button>
  );
}
