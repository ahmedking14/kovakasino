"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageShell, PageHero, SectionTitle, StaggerGrid, StaggerItem } from "@/components/pages/PageShell";
import { CountdownTimer } from "@/components/pages/AnimatedUtils";
import { routes } from "@/data/navigation";

const promos = [
  {
    title: "Welcome Demo Pack",
    desc: "10,000 free demo credits + access to all 59 slots instantly.",
    value: "10K Credits",
    emoji: "🎉",
    gradient: "from-blue-600/30 to-indigo-900/30",
    tag: "New Players",
  },
  {
    title: "Daily Spin Streak",
    desc: "Play 3 different slots today. Unlock bonus demo credits tomorrow.",
    value: "+2,500",
    emoji: "🔥",
    gradient: "from-orange-600/30 to-red-900/30",
    tag: "Daily",
  },
  {
    title: "Weekend Warriors",
    desc: "Double demo wallet top-ups every Saturday & Sunday.",
    value: "2× Top-Up",
    emoji: "⚔️",
    gradient: "from-violet-600/30 to-purple-900/30",
    tag: "Weekend",
  },
  {
    title: "Hacksaw Heat",
    desc: "Play any 5 Hacksaw titles this week for exclusive chat badge.",
    value: "Badge",
    emoji: "💀",
    gradient: "from-pink-600/30 to-rose-900/30",
    tag: "Provider",
  },
  {
    title: "Pragmatic Power Hour",
    desc: "Featured Pragmatic games with boosted demo leaderboard points.",
    value: "1.5× XP",
    emoji: "⚡",
    gradient: "from-amber-600/30 to-orange-900/30",
    tag: "Hourly",
  },
  {
    title: "Refer & Flex",
    desc: "Share BetMetrix with friends. Both get 5,000 demo credits.",
    value: "5K Each",
    emoji: "🤝",
    gradient: "from-emerald-600/30 to-green-900/30",
    tag: "Social",
  },
];

export function PromotionsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Active Campaigns"
        title="PROMOTIONS"
        highlight="ON FIRE"
        description="Demo-only rewards that keep the grind fun. No deposit, no catch — just spin and stack perks."
        emoji="🎁"
        gradient="from-pink-600/50 via-rose-700/30 to-purple-900/40"
        cta={{ label: "Claim Welcome Pack", href: routes.lobby }}
        secondaryCta={{ label: "View All Games", href: routes.lobby }}
      />

      <div className="mx-4 mt-6 flex items-center justify-between rounded-2xl border border-neon/20 bg-neon/5 p-4 lg:mx-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-neon">Flash Deal Ends In</p>
          <p className="mt-1 text-sm text-muted">Welcome bonus refreshes when timer hits zero</p>
        </div>
        <CountdownTimer hours={4} minutes={32} seconds={18} />
      </div>

      <SectionTitle sub="Tap any promo to start playing">Live Promotions</SectionTitle>
      <StaggerGrid className="grid gap-3 px-4 pb-10 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
        {promos.map((promo) => (
          <StaggerItem key={promo.title}>
            <Link href={routes.lobby}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${promo.gradient} p-5 transition-all hover:border-neon/30 hover:neon-glow-sm`}
              >
                <span className="absolute right-4 top-4 text-4xl opacity-80 transition-transform group-hover:scale-110">
                  {promo.emoji}
                </span>
                <span className="rounded-lg bg-neon/15 px-2 py-0.5 text-[9px] font-black uppercase text-neon">
                  {promo.tag}
                </span>
                <h3 className="mt-3 font-display text-lg font-black uppercase text-foreground">
                  {promo.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{promo.desc}</p>
                <p className="mt-4 font-display text-2xl font-black text-neon">{promo.value}</p>
                <span className="mt-3 inline-flex text-xs font-bold uppercase text-foreground/60 group-hover:text-neon">
                  Activate →
                </span>
              </motion.div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </PageShell>
  );
}
