"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PageShell, PageHero, SectionTitle, StaggerGrid, StaggerItem } from "@/components/pages/PageShell";
import { CountdownTimer, AnimatedCounter } from "@/components/pages/AnimatedUtils";
import { routes } from "@/data/navigation";

const prizes = [
  { place: "1st", amount: "50,000", emoji: "🏆" },
  { place: "2nd", amount: "25,000", emoji: "🥈" },
  { place: "3rd", amount: "10,000", emoji: "🥉" },
  { place: "4-10", amount: "2,500", emoji: "🎟️" },
];

const winners = [
  { name: "CryptoWolf", ticket: "#8842", prize: "50,000" },
  { name: "LuckyLuna", ticket: "#7721", prize: "25,000" },
  { name: "SpinDoc", ticket: "#9103", prize: "10,000" },
];

export function LotteryPage() {
  const [tickets, setTickets] = useState(3);

  return (
    <PageShell>
      <PageHero
        eyebrow="Mega Draw"
        title="DEMO"
        highlight="LOTTERY"
        description="Collect tickets by playing slots. Every demo spin earns entries. Next draw pays out demo credits to winners."
        emoji="🎟️"
        gradient="from-amber-500/40 via-orange-600/25 to-red-900/30"
        cta={{ label: "Earn Tickets", href: routes.lobby }}
      />

      <div className="mx-4 mt-6 grid gap-4 lg:mx-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-border bg-surface-card p-6"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-neon">Next Draw</p>
          <CountdownTimer hours={18} minutes={42} seconds={7} />
          <p className="mt-4 text-sm text-muted">
            Prize pool:{" "}
            <span className="font-black text-gold">
              <AnimatedCounter target={125000} suffix=" credits" />
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-neon/20 bg-neon/5 p-6"
        >
          <p className="text-xs font-bold uppercase text-muted">Your Tickets</p>
          <AnimatePresence mode="popLayout">
            <motion.p
              key={tickets}
              initial={{ scale: 1.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-display text-5xl font-black text-neon"
            >
              {tickets}
            </motion.p>
          </AnimatePresence>
          <button
            onClick={() => setTickets((t) => t + 1)}
            className="mt-4 rounded-xl bg-neon px-4 py-2 text-xs font-black uppercase text-black hover:scale-105"
          >
            + Play to Earn
          </button>
          <p className="mt-2 text-[10px] text-muted">1 ticket per demo session played</p>
        </motion.div>
      </div>

      <SectionTitle sub="Demo credits — no real money">Prize Breakdown</SectionTitle>
      <StaggerGrid className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-4 lg:px-6">
        {prizes.map((p) => (
          <StaggerItem key={p.place}>
            <div className="rounded-2xl border border-border bg-surface-card p-4 text-center">
              <span className="text-2xl">{p.emoji}</span>
              <p className="mt-2 text-xs font-bold uppercase text-muted">{p.place}</p>
              <p className="font-display text-xl font-black text-gold">{p.amount}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <SectionTitle sub="Last week's demo draw">Recent Winners</SectionTitle>
      <div className="space-y-2 px-4 pb-10 lg:px-6">
        {winners.map((w, i) => (
          <motion.div
            key={w.name}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between rounded-xl border border-border bg-surface-card px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neon/15 font-black text-neon">
                {w.name[0]}
              </div>
              <div>
                <p className="text-sm font-bold">{w.name}</p>
                <p className="text-xs text-muted">Ticket {w.ticket}</p>
              </div>
            </div>
            <p className="font-display font-black text-gold">{w.prize}</p>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
