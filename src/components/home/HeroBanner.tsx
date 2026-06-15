"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { games } from "@/data/games";
import { routes } from "@/data/navigation";

export function HeroBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-4 mt-4 overflow-hidden rounded-2xl border border-brand-green/20 lg:mx-6"
    >
      <div className="absolute inset-0 hero-promo-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.08),transparent_45%)]" />

      <div className="relative grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-100"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse-neon" />
            New Members
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4 font-display text-3xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Sign Up & Spin
            <br />
            <span className="text-emerald-200">For Free Demo Wins</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-3 max-w-lg text-sm leading-relaxed text-emerald-50/80"
          >
            {games.length}+ Pragmatic & Hacksaw slots — instant demo play, zero deposit.
            Same energy as BetMetrics, built for the casino grind.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-5 flex flex-wrap gap-3"
          >
            <Link href={routes.bonuses} className="btn-cta rounded-xl px-6 py-3 text-sm uppercase tracking-wider">
              Claim 10K Credits
            </Link>
            <Link
              href={routes.lobby}
              className="rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:bg-white/15"
            >
              Browse Slots
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18 }}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
        >
          <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/80">Weekly Draw</p>
            <p className="mt-1 font-display text-3xl font-black text-white">10K</p>
            <p className="text-sm font-semibold text-brand-orange">Demo Credits</p>
            <p className="mt-2 text-xs text-emerald-100/70">Auto-entered every Friday. Demo only.</p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/80">Live Lobby</p>
            <p className="mt-1 font-display text-3xl font-black text-white">{games.length}</p>
            <p className="text-sm font-semibold text-white/90">Games Ready</p>
            <Link href={routes.popular} className="mt-2 inline-block text-xs font-bold uppercase text-brand-orange hover:underline">
              View Hot Picks →
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
