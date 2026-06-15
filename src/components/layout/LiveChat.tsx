"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { routes } from "@/data/navigation";

const messages = [
  { user: "CryptoKing", color: "text-brand-green", msg: "Just hit 500x on Gates! 🔥", time: "2m" },
  { user: "SlotQueen", color: "text-brand-orange", msg: "Wanted Dead demo is insane today", time: "3m" },
  { user: "LuckyAce", color: "text-sky-400", msg: "Anyone playing Chaos Crew 2?", time: "5m" },
  { user: "SpinMaster", color: "text-amber-400", msg: "Le Bandit bonus is cracked", time: "7m" },
  { user: "DemoPro", color: "text-violet-400", msg: "59 games and all free 🎰", time: "9m" },
  { user: "BigWinBob", color: "text-emerald-400", msg: "Sweet Bonanza never misses", time: "12m" },
];

export function LiveChat() {
  return (
    <aside className="hidden w-[260px] shrink-0 flex-col border-l border-border bg-surface xl:flex">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse-neon" />
          <span className="text-sm font-black uppercase tracking-wide">Live Chat</span>
        </div>
        <span className="rounded-lg bg-surface-card px-2 py-0.5 text-[10px] font-bold text-muted">
          1,247
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="m-3 rounded-xl border border-brand-green/20 bg-brand-green/5 p-3"
      >
        <div className="flex items-start gap-2">
          <span className="text-2xl">💬</span>
          <div>
            <p className="text-xs font-bold text-foreground">Join the hype!</p>
            <p className="mt-0.5 text-[10px] text-muted">Flex wins with players worldwide</p>
            <Link
              href={routes.lobby}
              className="btn-cta mt-2 inline-block rounded-lg px-3 py-1 text-[10px] uppercase"
            >
              Join Chat
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 space-y-3 overflow-y-auto px-3 pb-3 scrollbar-thin">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex gap-2"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-card text-[10px] font-black">
              {m.user[0]}
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className={`text-xs font-bold ${m.color}`}>{m.user}</span>
                <span className="text-[9px] text-muted-dark">{m.time}</span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{m.msg}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-card px-3 py-2">
          <input
            placeholder="Send message..."
            className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-dark outline-none"
            disabled
          />
          <button className="text-brand-green">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
