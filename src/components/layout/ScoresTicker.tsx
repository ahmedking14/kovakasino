"use client";

import { mockScores } from "@/data/mockSports";

export function ScoresTicker() {
  const items = [...mockScores, ...mockScores];

  return (
    <div className="relative overflow-hidden border-b border-border bg-[#0b1019] py-2">
      <div className="animate-ticker flex w-max items-center gap-6 px-4 text-xs">
        {items.map((s, i) => (
          <div key={i} className="flex shrink-0 items-center gap-2 text-muted">
            <span className="rounded bg-surface-card px-1.5 py-0.5 text-[10px] font-bold text-brand-orange">
              {s.league}
            </span>
            <span className="font-semibold text-foreground">{s.away}</span>
            <span className="font-black text-foreground">{s.awayScore}</span>
            <span className="text-muted-dark">@</span>
            <span className="font-semibold text-foreground">{s.home}</span>
            <span className="font-black text-foreground">{s.homeScore}</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[9px] font-black uppercase ${
                s.status === "LIVE" ? "bg-red-500/20 text-red-400" : "bg-surface-card text-muted"
              }`}
            >
              {s.status}
            </span>
            <span className="text-muted-dark">{s.time}</span>
            <span>·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
