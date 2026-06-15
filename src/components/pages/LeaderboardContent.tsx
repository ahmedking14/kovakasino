"use client";

import { motion } from "framer-motion";
import { PageShell, PageHero, SectionTitle } from "@/components/pages/PageShell";
import { AnimatedCounter } from "@/components/pages/AnimatedUtils";
import { routes } from "@/data/navigation";

const leaders = [
  { rank: 1, name: "CryptoWolf", xp: 48200, win: "12,450", game: "Gates of Olympus", badge: "👑" },
  { rank: 2, name: "SlotQueen", xp: 42100, win: "9,820", game: "Wanted Dead or a Wild", badge: "🥈" },
  { rank: 3, name: "SpinDoc", xp: 38900, win: "8,100", game: "Sweet Bonanza", badge: "🥉" },
  { rank: 4, name: "LuckyLuna", xp: 31200, win: "6,440", game: "Chaos Crew 2", badge: "" },
  { rank: 5, name: "BigWinBob", xp: 29800, win: "5,900", game: "Le Bandit", badge: "" },
  { rank: 6, name: "DemoPro", xp: 26400, win: "4,750", game: "Sugar Rush", badge: "" },
  { rank: 7, name: "NeonAce", xp: 24100, win: "4,200", game: "Starlight Princess", badge: "" },
  { rank: 8, name: "WildCard", xp: 21800, win: "3,880", game: "Hand of Anubis", badge: "" },
];

export function LeaderboardPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Weekly Rankings"
        title="TOP"
        highlight="PLAYERS"
        description="Climb the demo leaderboard by playing slots. Biggest wins and most sessions earn XP and bragging rights."
        emoji="🏆"
        gradient="from-amber-500/45 via-yellow-600/25 to-orange-900/35"
        cta={{ label: "Play to Rank Up", href: routes.lobby }}
        secondaryCta={{ label: "VIP Perks", href: routes.vip }}
      />

      <div className="mx-4 mt-6 grid grid-cols-3 gap-3 lg:mx-6">
        {[
          { label: "Active Players", val: 1247 },
          { label: "Biggest Win Today", val: 12450, prefix: "" },
          { label: "Sessions Today", val: 8934 },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-border bg-surface-card p-4 text-center"
          >
            <p className="text-[10px] font-bold uppercase text-muted">{stat.label}</p>
            <p className="mt-1 font-display text-xl font-black text-neon">
              <AnimatedCounter target={stat.val} />
            </p>
          </motion.div>
        ))}
      </div>

      <SectionTitle sub="Resets every Monday — demo credits only">This Week</SectionTitle>
      <div className="space-y-2 px-4 pb-10 lg:px-6">
        {leaders.map((player, i) => (
          <motion.div
            key={player.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ x: 4 }}
            className={`flex items-center gap-4 rounded-2xl border px-4 py-3 ${
              player.rank <= 3
                ? "border-neon/25 bg-neon/5"
                : "border-border bg-surface-card"
            }`}
          >
            <span className="w-8 text-center font-display text-lg font-black text-muted">
              {player.badge || `#${player.rank}`}
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-600 text-sm font-black text-white">
              {player.name[0]}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold">{player.name}</p>
              <p className="truncate text-xs text-muted">{player.game}</p>
            </div>
            <div className="text-right">
              <p className="font-display font-black text-gold">{player.win}</p>
              <p className="text-[10px] text-muted">{player.xp.toLocaleString()} XP</p>
            </div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
