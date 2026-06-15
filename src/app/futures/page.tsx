"use client";

import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { formatOdds } from "@/data/mockSports";
import { useApp } from "@/context/AppContext";
import { routes } from "@/data/navigation";

const futures = [
  { market: "NBA Champion", pick: "Boston Celtics", odds: 450 },
  { market: "MVP", pick: "Nikola Jokić", odds: 280 },
  { market: "Stanley Cup", pick: "Edmonton Oilers", odds: 520 },
  { market: "Super Bowl", pick: "Kansas City Chiefs", odds: 380 },
];

export default function FuturesPage() {
  const { oddsFormat } = useApp();

  return (
    <FeaturePage
      {...pageMeta.futures}
      cta={{ label: "Standings", href: routes.standings }}
      secondaryCta={{ label: "Sports", href: routes.sports }}
      cards={[
        { title: "Open Markets", value: "24", desc: "Season-long demo lines", image: pageMeta.futures.image },
        { title: "Top Mover", value: "+120", desc: "Chiefs Super Bowl odds" },
        { title: "Your Slips", value: "2", desc: "Active futures tickets" },
      ]}
    >
      <div className="space-y-2 px-4 lg:px-6">
        {futures.map((f) => (
          <div key={f.market} className="casino-card flex items-center justify-between p-4">
            <div>
              <p className="text-xs font-bold uppercase text-brand-orange">{f.market}</p>
              <p className="font-bold">{f.pick}</p>
            </div>
            <span className="font-display font-black text-brand-green">{formatOdds(f.odds, oddsFormat)}</span>
          </div>
        ))}
      </div>
    </FeaturePage>
  );
}
