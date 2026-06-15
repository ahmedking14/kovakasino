"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { toolCards } from "@/data/navigation";

export function ToolsHub() {
  return (
    <section className="mx-4 mt-6 lg:mx-6">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="font-display text-lg font-black uppercase tracking-tight">Tools & Highlights</h2>
          <p className="text-xs text-muted">Quick jumps — BetMetrics-style dashboard, casino edition</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {toolCards.map((tool, i) => (
          <motion.div
            key={tool.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.04 }}
            whileHover={{ y: -4 }}
          >
            <Link
              href={tool.href}
              className={`group flex h-full flex-col rounded-2xl border border-border bg-gradient-to-b ${tool.color} to-surface-card p-4 transition-all hover:border-brand-green/30`}
            >
              <span className="text-2xl">{tool.emoji}</span>
              <p className="mt-2 text-sm font-bold">{tool.label}</p>
              <p className="mt-1 text-[11px] leading-snug text-muted group-hover:text-foreground/80">
                {tool.desc}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
