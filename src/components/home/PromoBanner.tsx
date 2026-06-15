"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { routes } from "@/data/navigation";

export function PromoBanner() {
  const { promoDismissed, dismissPromo } = useApp();
  if (promoDismissed.worldcup) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative mx-4 mt-4 overflow-hidden rounded-xl border border-brand-green/30 bg-gradient-to-r from-emerald-800/90 to-green-900/80 lg:mx-6"
    >
      <button
        onClick={() => dismissPromo("worldcup")}
        className="absolute right-3 top-3 text-xs text-white/60 hover:text-white"
      >
        ✕
      </button>
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="text-2xl">⚽</span>
          <div>
            <p className="text-sm font-black uppercase text-white">
              Home Field Advantage — Canada Plays On Home Soil 🇨🇦
            </p>
            <p className="mt-0.5 text-xs text-emerald-100/80">
              World Cup 2026 · Toronto is a host city · Demo sports preview on BetMetrix
            </p>
          </div>
        </div>
        <Link
          href={routes.sports}
          className="shrink-0 rounded-lg bg-white px-4 py-2 text-xs font-black uppercase text-black hover:bg-emerald-50"
        >
          View Sports →
        </Link>
      </div>
    </motion.div>
  );
}
