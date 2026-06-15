"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { mockMatches, formatOdds } from "@/data/mockSports";
import { useApp } from "@/context/AppContext";
import { routes } from "@/data/navigation";

export default function PicksPage() {
  const { oddsFormat } = useApp();
  const [picks, setPicks] = useState<string[]>([]);

  const toggle = (id: string) =>
    setPicks((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <FeaturePage
      {...pageMeta.picks}
      cta={{ label: "View Sports", href: routes.sports }}
      cards={[
        { title: "Today's Picks", value: String(picks.length), desc: "Selections on your slip", image: pageMeta.picks.image },
        { title: "Win Rate", value: "68%", desc: "Demo accuracy this week" },
        { title: "Streak", value: "4W", desc: "Current hot streak" },
      ]}
    >
      <div className="space-y-2 px-4 lg:px-6">
        {mockMatches.map((m) => (
          <button
            key={m.id}
            onClick={() => toggle(m.id)}
            className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
              picks.includes(m.id) ? "border-brand-orange bg-brand-orange/10" : "casino-card"
            }`}
          >
            <div>
              <p className="text-xs font-bold text-brand-orange">{m.league}</p>
              <p className="font-bold">{m.away} @ {m.home}</p>
            </div>
            <span className="font-display font-black text-brand-green">
              {formatOdds(m.ml[0], oddsFormat)}
            </span>
          </button>
        ))}
      </div>
    </FeaturePage>
  );
}
