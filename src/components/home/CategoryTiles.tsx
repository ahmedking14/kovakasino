"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categoryTiles } from "@/data/navigation";

export function CategoryTiles() {
  return (
    <div className="grid grid-cols-2 gap-2 px-4 sm:grid-cols-3 md:grid-cols-5 lg:px-6">
      {categoryTiles.map((cat, i) => (
        <motion.div
          key={cat.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.06 }}
          whileHover={{ scale: 1.04, y: -4 }}
        >
          <Link
            href={cat.href}
            className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-b ${cat.gradient} p-4 transition-all hover:border-neon/30 hover:neon-glow-sm`}
          >
            <motion.span
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
              className="text-3xl sm:text-4xl"
            >
              {cat.emoji}
            </motion.span>
            <span className="mt-2 text-xs font-black uppercase tracking-wider text-foreground">
              {cat.label}
            </span>
            {cat.badge && (
              <span className="absolute right-2 top-2 rounded-md bg-neon/15 px-1.5 py-0.5 text-[8px] font-black uppercase text-neon">
                {cat.badge}
              </span>
            )}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
