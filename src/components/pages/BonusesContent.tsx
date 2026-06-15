"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageShell, PageHero, SectionTitle, StaggerGrid, StaggerItem } from "@/components/pages/PageShell";
import { routes } from "@/data/navigation";

const bonuses = [
  { title: "First Spin Bonus", amount: "+10,000", icon: "🚀", desc: "Auto-applied on first visit. Demo credits to explore every game.", active: true },
  { title: "Match Monday", amount: "100%", icon: "📅", desc: "Every Monday wallet top-ups are matched up to 5,000 demo credits.", active: true },
  { title: "Hacksaw Free Spins", amount: "50 Spins", icon: "💀", desc: "Try Wanted, Chaos Crew, or Le Bandit with boosted demo sessions.", active: true },
  { title: "Pragmatic Boost", amount: "+25% XP", icon: "⚡", desc: "Extra VIP XP on all Pragmatic Play titles this week.", active: true },
  { title: "Night Owl", amount: "+2,000", icon: "🦉", desc: "Play between 12AM–6AM for a nightly demo credit drop.", active: false },
  { title: "Streak Shield", amount: "Save Streak", icon: "🛡️", desc: "Miss a day? Use once per month to keep your daily streak alive.", active: false },
];

export function BonusesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Rewards Hub"
        title="BONUS"
        highlight="VAULT"
        description="Stack demo bonuses like a pro. Every reward feeds your wallet — zero deposit, maximum flex."
        emoji="🎁"
        gradient="from-blue-600/45 via-indigo-700/30 to-violet-900/40"
        cta={{ label: "Grab Bonuses", href: routes.lobby }}
        secondaryCta={{ label: "VIP Club", href: routes.vip }}
      />

      <SectionTitle sub="Available now on BetMetrix demo">Active Bonuses</SectionTitle>
      <StaggerGrid className="grid gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
        {bonuses.map((bonus) => (
          <StaggerItem key={bonus.title}>
            <motion.div
              whileHover={{ y: -4 }}
              className={`rounded-2xl border p-5 ${
                bonus.active
                  ? "border-neon/25 bg-surface-card hover:neon-glow-sm"
                  : "border-border bg-surface-card/50 opacity-60"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{bonus.icon}</span>
                {bonus.active ? (
                  <span className="rounded-md bg-neon/15 px-2 py-0.5 text-[8px] font-black uppercase text-neon">
                    Live
                  </span>
                ) : (
                  <span className="text-[8px] font-bold uppercase text-muted">Locked</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-black uppercase">{bonus.title}</h3>
              <p className="mt-1 font-display text-2xl font-black text-neon">{bonus.amount}</p>
              <p className="mt-2 text-sm text-muted">{bonus.desc}</p>
              {bonus.active && (
                <Link
                  href={routes.lobby}
                  className="mt-4 inline-block text-xs font-bold uppercase text-neon hover:underline"
                >
                  Claim →
                </Link>
              )}
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGrid>
      <div className="pb-10" />
    </PageShell>
  );
}
