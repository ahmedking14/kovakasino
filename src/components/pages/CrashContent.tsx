"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PageShell, PageHero, SectionTitle } from "@/components/pages/PageShell";
import { AnimatedCounter, PulseOrb } from "@/components/pages/AnimatedUtils";
import { routes } from "@/data/navigation";

const crashGames = [
  { name: "Aviator", emoji: "✈️", players: 342, peak: "847x" },
  { name: "JetX", emoji: "🚀", players: 198, peak: "1,204x" },
  { name: "Spaceman", emoji: "👨‍🚀", players: 156, peak: "523x" },
  { name: "Crash X", emoji: "💥", players: 89, peak: "2,100x" },
];

export function CrashPage() {
  const [multiplier, setMultiplier] = useState(1.0);
  const [crashed, setCrashed] = useState(false);
  const [history, setHistory] = useState([2.41, 1.08, 5.67, 1.23, 12.4, 1.01, 3.88]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMultiplier((m) => {
        const next = m + 0.01 + Math.random() * 0.04;
        if (next > 3 + Math.random() * 8) {
          setCrashed(true);
          setHistory((h) => [parseFloat(next.toFixed(2)), ...h.slice(0, 6)]);
          setTimeout(() => {
            setCrashed(false);
            setMultiplier(1.0);
          }, 2000);
          return next;
        }
        return next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <PageShell>
      <PageHero
        eyebrow="Multiplier Games"
        title="CRASH"
        highlight="ZONE"
        description="Watch the multiplier climb — cash out before it crashes. Demo preview with live-feeling animations."
        emoji="📈"
        gradient="from-orange-600/45 via-red-700/30 to-rose-900/40"
        cta={{ label: "Play Real Slots", href: routes.lobby }}
        secondaryCta={{ label: "Leaderboard", href: routes.leaderboard }}
      />

      <div className="mx-4 mt-6 lg:mx-6">
        <motion.div
          className={`relative overflow-hidden rounded-2xl border p-8 text-center ${
            crashed ? "border-red-500/50 bg-red-500/10" : "border-neon/30 bg-surface-card"
          }`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(191,255,0,0.06),transparent_60%)]" />
          <div className="relative">
            <div className="mb-4 flex items-center justify-center gap-2">
              <PulseOrb color={crashed ? "bg-red-500" : "bg-neon"} />
              <span className="text-xs font-black uppercase tracking-wider">
                {crashed ? "Crashed!" : "Flying..."}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={crashed ? "crash" : multiplier.toFixed(2)}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`font-display text-6xl font-black sm:text-7xl ${
                  crashed ? "text-red-400" : "text-neon neon-text"
                }`}
              >
                {crashed ? "💥" : `${multiplier.toFixed(2)}x`}
              </motion.p>
            </AnimatePresence>
            <div className="mt-6 flex justify-center gap-3">
              <button className="rounded-xl bg-neon px-6 py-2.5 text-xs font-black uppercase text-black hover:scale-105">
                Cash Out
              </button>
              <button className="rounded-xl border border-border px-6 py-2.5 text-xs font-bold uppercase text-muted">
                Auto 2.00x
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-4 flex flex-wrap gap-2">
          {history.map((h, i) => (
            <span
              key={`${h}-${i}`}
              className={`rounded-lg px-3 py-1 text-xs font-black ${
                h >= 2 ? "bg-neon/15 text-neon" : "bg-surface-card text-muted"
              }`}
            >
              {h}x
            </span>
          ))}
        </div>
      </div>

      <SectionTitle sub="Choose your crash game">Live Games</SectionTitle>
      <div className="grid gap-3 px-4 sm:grid-cols-2 lg:px-6">
        {crashGames.map((game, i) => (
          <motion.div
            key={game.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4 rounded-2xl border border-border bg-surface-card p-4"
          >
            <span className="text-3xl">{game.emoji}</span>
            <div className="flex-1">
              <p className="font-display font-black uppercase">{game.name}</p>
              <p className="text-xs text-muted">{game.players} players · Peak {game.peak}</p>
            </div>
            <Link
              href={routes.lobby}
              className="rounded-lg bg-neon/15 px-3 py-1.5 text-[10px] font-black uppercase text-neon hover:bg-neon hover:text-black"
            >
              Play
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mx-4 mt-6 rounded-2xl border border-border bg-surface-card p-4 text-center lg:mx-6">
        <p className="text-xs text-muted">Total demo bets today</p>
        <p className="font-display text-2xl font-black text-neon">
          <AnimatedCounter target={2847291} />
        </p>
      </div>
      <div className="pb-10" />
    </PageShell>
  );
}
