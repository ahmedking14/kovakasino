"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { games } from "@/data/games";
import type { Provider } from "@/lib/types";
import { GameCard } from "@/components/lobby/GameCard";

type FilterTab = "all" | "featured" | "pragmatic" | "hacksaw" | "new" | "extreme" | Provider;

const filterTabs: { id: FilterTab; label: string; icon: string }[] = [
  { id: "all", label: "All Games", icon: "🎮" },
  { id: "featured", label: "Hot Picks", icon: "🔥" },
  { id: "pragmatic", label: "Pragmatic", icon: "⚡" },
  { id: "hacksaw", label: "Hacksaw", icon: "💀" },
  { id: "new", label: "New Games", icon: "✨" },
  { id: "extreme", label: "Extreme Vol.", icon: "🌋" },
];

interface GameGridProps {
  initialProvider?: Provider;
  initialTab?: FilterTab;
  initialQuery?: string;
  title?: string;
  showFilters?: boolean;
}

export function GameGrid({
  initialProvider,
  initialTab,
  initialQuery = "",
  title,
  showFilters = true,
}: GameGridProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>(
    initialTab ?? initialProvider ?? "all",
  );
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    let result = games;

    if (activeTab === "featured") result = result.filter((g) => g.featured);
    else if (activeTab === "pragmatic") result = result.filter((g) => g.provider === "pragmatic");
    else if (activeTab === "hacksaw") result = result.filter((g) => g.provider === "hacksaw");
    else if (activeTab === "extreme") result = result.filter((g) => g.volatility === "extreme");
    else if (activeTab === "new")
      result = result.slice(-12);
    else if (initialProvider && activeTab === "all")
      result = result.filter((g) => g.provider === initialProvider);

    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.tags.some((t) => t.includes(q)),
      );
    }

    return result;
  }, [activeTab, query, initialProvider]);

  return (
    <div className="px-4 pb-8 lg:px-6">
      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 font-display text-2xl font-black uppercase tracking-tight text-foreground"
        >
          {title}
        </motion.h2>
      )}

      {showFilters && (
        <>
          <div className="mb-4 flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
            {filterTabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all ${
                  activeTab === tab.id
                    ? "bg-neon text-black neon-glow-sm"
                    : "border border-border bg-surface-card text-muted hover:text-foreground"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </motion.button>
            ))}
          </div>

          <div className="relative mb-5">
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Search games..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-dark outline-none transition-all focus:border-neon/40 focus:neon-glow-sm"
            />
          </div>
        </>
      )}

      <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-muted">
        {filtered.length} games
      </p>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeTab + query}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8"
        >
          {filtered.map((game, i) => (
            <GameCard key={game.slug} game={game} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="font-display text-xl font-black text-muted">NO GAMES FOUND</p>
        </div>
      )}
    </div>
  );
}
