"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PageShell, PageHero, SectionTitle } from "@/components/pages/PageShell";
import { routes } from "@/data/navigation";

const faqs = [
  {
    q: "Is BetMetrix real money gambling?",
    a: "No. BetMetrix is 100% demo-only. You play with virtual credits stored locally in your browser. No deposits, no withdrawals, no real money.",
  },
  {
    q: "How do I get more demo credits?",
    a: "Use the wallet top-up button in the top bar. You start with 10,000 credits and can refill anytime. Promotions and bonuses add extra demo credits too.",
  },
  {
    q: "Why won't a game load?",
    a: "Demo games load from Pragmatic Play and Hacksaw servers. Try refreshing, disabling ad blockers, or switching browsers. Some regions may block provider CDNs.",
  },
  {
    q: "What's the difference between Play and Demo?",
    a: "Both launch the same free demo session. Play opens full-screen; Demo is the same embed with a quick-launch label on the tile.",
  },
  {
    q: "How does the VIP club work?",
    a: "Earn XP by playing slots. Higher tiers unlock cosmetic perks, chat badges, and boosted demo wallet top-ups — all virtual, all flex.",
  },
  {
    q: "Are Sports and Table Games available?",
    a: "Sports betting and table games are preview pages with demo teasers. Full integrations coming soon — slots are live now with 59 titles.",
  },
];

export function HelpPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PageShell>
      <PageHero
        eyebrow="Support"
        title="HELP"
        highlight="CENTER"
        description="Everything you need to know about demo play, wallet credits, games, and account perks."
        emoji="❓"
        gradient="from-slate-600/40 via-zinc-700/30 to-neutral-900/40"
        cta={{ label: "Browse Games", href: routes.lobby }}
        secondaryCta={{ label: "Live Chat", href: routes.lobby }}
      />

      <SectionTitle sub="Tap to expand">FAQ</SectionTitle>
      <div className="space-y-2 px-4 lg:px-6">
        {faqs.map((faq, i) => (
          <motion.div
            key={faq.q}
            layout
            className="overflow-hidden rounded-2xl border border-border bg-surface-card"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="text-sm font-bold">{faq.q}</span>
              <motion.span
                animate={{ rotate: open === i ? 45 : 0 }}
                className="text-xl text-neon"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-border"
                >
                  <p className="px-5 py-4 text-sm leading-relaxed text-muted">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <SectionTitle sub="Quick links">Need More?</SectionTitle>
      <div className="grid gap-3 px-4 pb-10 sm:grid-cols-3 lg:px-6">
        {[
          { label: "Promotions", href: routes.promotions, emoji: "🎁" },
          { label: "VIP Club", href: routes.vip, emoji: "👑" },
          { label: "Leaderboard", href: routes.leaderboard, emoji: "🏆" },
        ].map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="flex items-center gap-3 rounded-2xl border border-border bg-surface-card p-4 transition-all hover:border-neon/30 hover:neon-glow-sm"
          >
            <span className="text-2xl">{link.emoji}</span>
            <span className="font-bold">{link.label}</span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
