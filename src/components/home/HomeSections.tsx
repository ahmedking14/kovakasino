"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { myTeamLeagues, nbaTeams } from "@/data/navigation";
import { OddsFormatToggle } from "@/components/shared/OddsFormatToggle";

export function PlatformMarquee() {
  const facts = [
    "9 demo providers — Pragmatic + Hacksaw",
    "59 games live right now",
    "Weekly prize pool — free 10K credits every Friday",
    "Ontario-style responsible gaming info",
  ];
  const loop = [...facts, ...facts];

  return (
    <div className="mx-4 mt-4 overflow-hidden rounded-lg border border-border bg-surface-card py-2 lg:mx-6">
      <p className="mb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-muted">Platform Activity</p>
      <div className="animate-ticker flex w-max items-center gap-6 px-3 text-xs text-muted">
        {loop.map((f, i) => (
          <span key={i} className="flex shrink-0 items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

export function EmptyGamesState() {
  return (
    <div className="mx-4 mt-4 rounded-xl border border-border bg-surface-card p-8 text-center lg:mx-6">
      <h2 className="font-display text-xl font-black uppercase">No Games Right Now</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        Check back closer to game time — or browse our full demo casino lobby with 59+ slots ready to play.
      </p>
      <div className="mt-4 flex justify-center">
        <OddsFormatToggle />
      </div>
    </div>
  );
}

export function TodaysSnapshot() {
  const stats = [
    { label: "Games", value: "59" },
    { label: "Sportsbooks Active", value: "9" },
    { label: "Data Source", value: "Demo" },
    { label: "Analytics Tools", value: "6" },
  ];

  return (
    <section className="mx-4 mt-6 lg:mx-6">
      <h3 className="mb-3 font-display text-sm font-black uppercase">Today&apos;s Snapshot</h3>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-surface-card p-4"
          >
            <p className="text-[10px] font-bold uppercase text-muted">{s.label}</p>
            <p className="mt-1 font-display text-xl font-black text-brand-green">{s.value}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function MyTeamsPanel() {
  const { myTeams, toggleTeam } = useApp();
  const [league, setLeague] = useState("nba");

  return (
    <section className="mx-4 mt-6 lg:mx-6">
      <h3 className="mb-3 font-display text-sm font-black uppercase">My Teams</h3>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {myTeamLeagues.map((l) => (
          <button
            key={l.id}
            onClick={() => setLeague(l.id)}
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              league === l.id ? "bg-brand-orange text-white" : "bg-surface-card text-muted"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {nbaTeams.map((t) => (
          <button
            key={t}
            onClick={() => toggleTeam(t)}
            className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold transition-all ${
              myTeams.includes(t)
                ? "bg-brand-green/20 text-brand-green ring-1 ring-brand-green/40"
                : "bg-surface-card text-muted hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {myTeams.length > 0 && (
        <p className="mt-2 text-xs text-muted">Selected: {myTeams.join(", ")}</p>
      )}
    </section>
  );
}
