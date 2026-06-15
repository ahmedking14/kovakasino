"use client";

import { useApp } from "@/context/AppContext";
import type { OddsFormat } from "@/data/mockSports";

const formats: { id: OddsFormat; label: string }[] = [
  { id: "american", label: "+150" },
  { id: "decimal", label: "2.50" },
  { id: "fractional", label: "3/2" },
];

export function OddsFormatToggle({ className = "" }: { className?: string }) {
  const { oddsFormat, setOddsFormat } = useApp();

  return (
    <div className={`inline-flex rounded-lg border border-border bg-surface p-0.5 ${className}`}>
      {formats.map((f) => (
        <button
          key={f.id}
          onClick={() => setOddsFormat(f.id)}
          className={`rounded-md px-3 py-1.5 text-xs font-bold transition-all ${
            oddsFormat === f.id
              ? "bg-brand-orange text-white"
              : "text-muted hover:text-foreground"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
