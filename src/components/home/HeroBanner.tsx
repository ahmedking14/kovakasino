"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { games } from "@/data/games";
import { routes } from "@/data/navigation";
import { useApp } from "@/context/AppContext";

export function HeroBanner() {
  const { openAuth } = useApp();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative mx-4 mt-4 overflow-hidden rounded-2xl lg:mx-6"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80')",
        }}
      />
      <div className="relative grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:p-8">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange">New Members</p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase leading-tight text-white lg:text-4xl">
            Sign Up For Your
            <br />
            Chance To Win
          </h1>
          <div className="mt-4 flex flex-wrap gap-3">
            <div className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase text-muted">Weekly Draw</p>
              <p className="font-display text-2xl font-black text-brand-green">$100</p>
              <p className="text-xs text-white/80">Visa Gift Card</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase text-muted">Fantasy</p>
              <p className="font-display text-2xl font-black text-brand-orange">10K</p>
              <p className="text-xs text-white/80">Demo Credits Weekly</p>
            </div>
          </div>
          <button
            onClick={() => openAuth("signup")}
            className="btn-cta mt-5 rounded-xl px-8 py-3 text-sm uppercase tracking-wider"
          >
            Create Free Account
          </button>
        </div>
        <div className="hidden flex-col items-end justify-center text-right lg:flex">
          <p className="font-display text-5xl font-black uppercase text-white/10">BETMETRIX</p>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/40">Compare. Bet. Win.</p>
        </div>
      </div>
    </motion.section>
  );
}

export function BrandRow() {
  return (
    <div className="mx-4 mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface-card px-4 py-4 lg:mx-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange/20 font-black text-brand-orange">
          B
        </div>
        <div>
          <p className="font-display text-sm font-black uppercase">BetMetrix</p>
          <p className="text-xs text-muted">{games.length} demo slots across 2 providers</p>
        </div>
      </div>
      <div className="text-center">
        <p className="font-display text-3xl font-black text-brand-green">{games.length}</p>
        <p className="text-[10px] font-bold uppercase text-muted">Games</p>
      </div>
      <Link href={routes.lobby} className="btn-cta rounded-lg px-5 py-2.5 text-xs uppercase">
        View Lines
      </Link>
    </div>
  );
}
