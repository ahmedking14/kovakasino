"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { WalletBar } from "@/components/wallet/WalletBar";
import { Logo } from "@/components/ui/Logo";
import { leaguePills, routes } from "@/data/navigation";

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 glass-dark">
      <div className="flex h-14 items-center justify-between gap-3 px-4 lg:px-5">
        <Logo size="md" className="lg:hidden" priority />

        <div className="hidden min-w-0 flex-1 items-center gap-2 lg:flex">
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scrollbar-hide">
            {leaguePills.map((pill) => {
              const active = pathname === pill.href || pathname.startsWith(`${pill.href}/`);
              return (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide transition-all ${
                    active ? "pill-active" : "pill-idle"
                  }`}
                >
                  {pill.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <WalletBar />

          <Link href={routes.promotions} className="hidden sm:block">
            <motion.span
              whileHover={{ scale: 1.04 }}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-card text-muted transition-colors hover:text-foreground"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.6 6.6 0 00-1.258-3.843M9 17h6m-6 0a2 2 0 01-2-2v-0a2 2 0 012-2h6a2 2 0 012 2v0a2 2 0 01-2 2m-6 0v1a2 2 0 002 2h2a2 2 0 002-2v-1" />
              </svg>
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-brand-orange animate-pulse-neon" />
            </motion.span>
          </Link>

          <Link href={routes.bonuses} className="btn-cta hidden rounded-xl px-4 py-2 text-xs uppercase tracking-wider sm:inline-flex">
            Play Free
          </Link>
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto border-t border-border/60 px-4 py-2 scrollbar-hide lg:hidden">
        {leaguePills.map((pill) => {
          const active = pathname === pill.href || pathname.startsWith(`${pill.href}/`);
          return (
            <Link
              key={pill.label}
              href={pill.href}
              className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${
                active ? "pill-active" : "pill-idle"
              }`}
            >
              {pill.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
