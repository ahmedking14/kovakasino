"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageShell, PageHero, SectionTitle, StaggerGrid, StaggerItem } from "@/components/pages/PageShell";
import { routes } from "@/data/navigation";

const tables = [
  { name: "Blackjack Pro", emoji: "🃏", players: 128, min: "100", desc: "Classic 21 with neon felt and slick animations.", tag: "Popular" },
  { name: "European Roulette", emoji: "🎡", players: 94, min: "50", desc: "Single zero wheel — cleaner odds, smoother spins.", tag: "Live" },
  { name: "Baccarat Elite", emoji: "💎", players: 67, min: "200", desc: "Banker vs Player with cinematic card reveals.", tag: "VIP" },
  { name: "Casino Hold'em", emoji: "♠️", players: 45, min: "100", desc: "Texas Hold'em against the house — demo chips only.", tag: "New" },
  { name: "Lightning Dice", emoji: "🎲", players: 82, min: "25", desc: "Multipliers strike random totals every round.", tag: "Hot" },
  { name: "Poker Trips", emoji: "🂡", players: 38, min: "75", desc: "Three-card poker with bonus side bets.", tag: "Soon" },
];

export function TableGamesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Classic Casino"
        title="TABLE"
        highlight="GAMES"
        description="Blackjack, roulette, baccarat and more — demo tables with live player counts and slick UI previews."
        emoji="🃏"
        gradient="from-red-700/40 via-rose-800/25 to-purple-900/35"
        cta={{ label: "Play Slots Now", href: routes.lobby }}
        secondaryCta={{ label: "Try Crash", href: routes.crash }}
      />

      <div className="mx-4 mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 lg:mx-6">
        <p className="text-xs font-bold text-amber-400">
          Preview Mode — Table games launch soon. Slots are fully playable with 59 demos.
        </p>
      </div>

      <SectionTitle sub="Pick your table">Live Lobby</SectionTitle>
      <StaggerGrid className="grid gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
        {tables.map((table) => (
          <StaggerItem key={table.name}>
            <motion.div
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface-card p-5 transition-all hover:border-neon/30"
            >
              <span className="absolute right-4 top-4 rounded-md bg-neon/15 px-2 py-0.5 text-[8px] font-black uppercase text-neon">
                {table.tag}
              </span>
              <span className="text-4xl">{table.emoji}</span>
              <h3 className="mt-3 font-display text-lg font-black uppercase">{table.name}</h3>
              <p className="mt-2 text-sm text-muted">{table.desc}</p>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted">{table.players} playing</span>
                <span className="font-bold text-neon">Min {table.min}</span>
              </div>
              <Link
                href={routes.lobby}
                className="mt-4 inline-block w-full rounded-xl border border-border py-2 text-center text-xs font-black uppercase transition-all group-hover:border-neon group-hover:bg-neon group-hover:text-black"
              >
                {table.tag === "Soon" ? "Notify Me" : "Join Table"}
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGrid>
      <div className="pb-10" />
    </PageShell>
  );
}
