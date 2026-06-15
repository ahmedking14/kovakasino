"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { mockMatches } from "@/data/mockSports";
import { routes } from "@/data/navigation";

const lineups = [
  { name: "Friday Night Flex", entries: 1284, prize: "10K BetBucks" },
  { name: "NBA Showdown", entries: 892, prize: "$100 Gift Card" },
  { name: "World Cup Special", entries: 2103, prize: "25K BetBucks" },
];

export default function FantasyPage() {
  const [joined, setJoined] = useState<string[]>([]);

  return (
    <FeaturePage
      {...pageMeta.fantasy}
      cta={{ label: "View Standings", href: routes.standings }}
      secondaryCta={{ label: "Make Picks", href: routes.picks }}
      cards={[
        { title: "Active Leagues", value: "3", desc: "Demo fantasy contests running now", image: pageMeta.fantasy.image },
        { title: "Your Entries", value: String(joined.length), desc: "Leagues you've joined this week" },
        { title: "Next Lock", value: "7:00 PM", desc: "Tonight's NBA slate closes" },
      ]}
    >
      <div className="space-y-3 px-4 lg:px-6">
        {lineups.map((l) => (
          <div key={l.name} className="casino-card flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="font-display font-black uppercase">{l.name}</p>
              <p className="mt-1 text-sm text-muted">{l.entries.toLocaleString()} entries · Prize: {l.prize}</p>
            </div>
            <button
              onClick={() =>
                setJoined((prev) =>
                  prev.includes(l.name) ? prev.filter((x) => x !== l.name) : [...prev, l.name],
                )
              }
              className={`rounded-xl px-4 py-2 text-xs font-black uppercase ${
                joined.includes(l.name) ? "bg-brand-green text-[#052e16]" : "btn-gold"
              }`}
            >
              {joined.includes(l.name) ? "Entered ✓" : "Join Free"}
            </button>
          </div>
        ))}
        <div className="casino-card p-5">
          <p className="text-xs font-bold uppercase text-brand-orange">Tonight&apos;s Slate</p>
          <div className="mt-3 space-y-2">
            {mockMatches.slice(0, 3).map((m) => (
              <p key={m.id} className="text-sm">
                <span className="text-muted">{m.league}</span> · {m.away} @ {m.home}
              </p>
            ))}
          </div>
        </div>
      </div>
    </FeaturePage>
  );
}
