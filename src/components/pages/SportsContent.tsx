"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageShell, PageHero, SectionTitle, StaggerGrid, StaggerItem } from "@/components/pages/PageShell";
import { PulseOrb } from "@/components/pages/AnimatedUtils";
import { routes } from "@/data/navigation";

const liveMatches = [
  { home: "Arsenal", away: "Chelsea", league: "Premier League", odds: ["1.85", "3.40", "4.20"], live: true, score: "1-0", min: "67'" },
  { home: "Lakers", away: "Celtics", league: "NBA", odds: ["1.72", "—", "2.10"], live: true, score: "98-94", min: "Q4" },
  { home: "Real Madrid", away: "Barcelona", league: "La Liga", odds: ["2.10", "3.25", "3.50"], live: false, kickoff: "20:45" },
  { home: "Djokovic", away: "Alcaraz", league: "ATP", odds: ["1.95", "—", "1.88"], live: false, kickoff: "15:00" },
];

const sports = [
  { name: "Football", emoji: "⚽", count: 842 },
  { name: "Basketball", emoji: "🏀", count: 156 },
  { name: "Tennis", emoji: "🎾", count: 89 },
  { name: "Esports", emoji: "🎮", count: 234 },
  { name: "MMA", emoji: "🥊", count: 45 },
  { name: "Cricket", emoji: "🏏", count: 67 },
];

export function SportsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Sportsbook Beta"
        title="LIVE"
        highlight="SPORTS"
        description="Demo sportsbook preview — browse live odds, track matches, and flex your picks. Real betting integration coming soon."
        emoji="⚽"
        gradient="from-emerald-600/45 via-green-700/30 to-teal-900/40"
        cta={{ label: "Play Slots Instead", href: routes.lobby }}
        secondaryCta={{ label: "View Promos", href: routes.promotions }}
      />

      <div className="mx-4 mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 lg:mx-6">
        <PulseOrb color="bg-emerald-400" />
        <p className="text-xs font-bold text-emerald-400">Demo Mode — Odds are simulated for preview only</p>
      </div>

      <SectionTitle sub="Simulated live feed">Featured Matches</SectionTitle>
      <div className="space-y-3 px-4 lg:px-6">
        {liveMatches.map((match, i) => (
          <motion.div
            key={`${match.home}-${match.away}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.01 }}
            className="rounded-2xl border border-border bg-surface-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted">{match.league}</span>
              {match.live ? (
                <span className="flex items-center gap-1.5 text-[10px] font-black uppercase text-red-400">
                  <PulseOrb color="bg-red-500" /> Live {match.min}
                </span>
              ) : (
                <span className="text-[10px] font-bold text-muted">{match.kickoff}</span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex-1">
                <p className="font-bold">{match.home}</p>
                <p className="mt-1 font-bold">{match.away}</p>
              </div>
              {match.score && (
                <p className="font-display text-2xl font-black text-neon">{match.score}</p>
              )}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {match.odds.map((odd, j) => (
                <button
                  key={j}
                  className="rounded-xl border border-border bg-surface-hover py-2 text-center text-sm font-black transition-all hover:border-neon/40 hover:bg-neon/10"
                >
                  {odd}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <SectionTitle sub="Explore by sport">Categories</SectionTitle>
      <StaggerGrid className="grid grid-cols-2 gap-3 px-4 pb-10 sm:grid-cols-3 lg:px-6">
        {sports.map((sport) => (
          <StaggerItem key={sport.name}>
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-border bg-surface-card p-5 text-center"
            >
              <span className="text-3xl">{sport.emoji}</span>
              <p className="mt-2 font-bold">{sport.name}</p>
              <p className="text-xs text-muted">{sport.count} events</p>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </PageShell>
  );
}
