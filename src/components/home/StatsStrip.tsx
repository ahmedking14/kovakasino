"use client";

import { motion } from "framer-motion";
import { games } from "@/data/games";

const stats = [
  { label: "Games Live", value: games.length, suffix: "" },
  { label: "Players Online", value: 1247, suffix: "" },
  { label: "Biggest Win Today", value: 12800, prefix: "", suffix: "" },
  { label: "Demo Credits Given", value: 284000, suffix: "+" },
];

export function StatsStrip() {
  return (
    <section className="mx-4 mt-4 grid grid-cols-2 gap-2 lg:mx-6 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="rounded-2xl border border-border bg-surface-card p-4"
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted">{stat.label}</p>
          <p className="mt-1 font-display text-2xl font-black text-brand-green">
            {stat.prefix}
            {stat.value.toLocaleString()}
            {stat.suffix}
          </p>
        </motion.div>
      ))}
    </section>
  );
}
