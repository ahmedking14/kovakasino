"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PageShell, PageHero, SectionTitle, StaggerGrid, StaggerItem } from "@/components/pages/PageShell";
import { routes } from "@/data/navigation";

const tiers = [
  { name: "Bronze", emoji: "🥉", xp: 0, perks: ["Demo wallet", "Chat access", "Daily streak"], color: "from-amber-700/30 to-amber-900/20" },
  { name: "Silver", emoji: "🥈", xp: 500, perks: ["+10% top-ups", "Priority chat color", "Weekly bonus"], color: "from-zinc-400/20 to-zinc-600/10" },
  { name: "Gold", emoji: "🥇", xp: 2000, perks: ["+25% top-ups", "Gold badge", "Exclusive promos"], color: "from-yellow-500/25 to-amber-700/15", current: true },
  { name: "Platinum", emoji: "💠", xp: 8000, perks: ["+50% top-ups", "Platinum frame", "Early access"], color: "from-cyan-500/20 to-blue-800/15" },
  { name: "Diamond", emoji: "👑", xp: 25000, perks: ["Max top-ups", "Diamond crown", "VIP host"], color: "from-violet-500/25 to-purple-900/20" },
];

export function VipPage() {
  const currentXp = 2840;
  const nextXp = 8000;
  const progress = (currentXp / nextXp) * 100;

  return (
    <PageShell>
      <PageHero
        eyebrow="Membership"
        title="VIP"
        highlight="CLUB"
        description="Level up by playing demo slots. Unlock louder chat colors, fatter wallet top-ups, and bragging rights."
        emoji="👑"
        gradient="from-amber-500/40 via-yellow-600/20 to-orange-900/40"
        cta={{ label: "Start Grinding", href: routes.lobby }}
      />

      <div className="mx-4 mt-6 rounded-2xl border border-border bg-surface-card p-6 lg:mx-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-muted">Your Rank</p>
            <p className="font-display text-2xl font-black text-neon">GOLD</p>
          </div>
          <span className="text-4xl">🥇</span>
        </div>
        <div className="mt-4">
          <div className="mb-2 flex justify-between text-xs font-bold">
            <span className="text-muted">{currentXp.toLocaleString()} XP</span>
            <span className="text-neon">{nextXp.toLocaleString()} XP → Platinum</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-surface-hover">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-neon to-lime-400 neon-glow-sm"
            />
          </div>
        </div>
      </div>

      <SectionTitle sub="Every tier unlocks more drip">VIP Tiers</SectionTitle>
      <StaggerGrid className="grid gap-3 px-4 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:px-6">
        {tiers.map((tier) => (
          <StaggerItem key={tier.name}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className={`relative rounded-2xl border bg-gradient-to-b ${tier.color} p-4 ${
                tier.current ? "border-neon neon-glow-sm" : "border-border"
              }`}
            >
              {tier.current && (
                <span className="absolute -top-2 right-3 rounded-md bg-neon px-2 py-0.5 text-[8px] font-black uppercase text-black">
                  You
                </span>
              )}
              <span className="text-3xl">{tier.emoji}</span>
              <h3 className="mt-2 font-display text-lg font-black uppercase">{tier.name}</h3>
              <p className="text-xs text-muted">{tier.xp.toLocaleString()} XP</p>
              <ul className="mt-3 space-y-1">
                {tier.perks.map((p) => (
                  <li key={p} className="flex items-center gap-1.5 text-xs text-muted">
                    <span className="text-neon">✓</span> {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </PageShell>
  );
}
