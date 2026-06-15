"use client";

import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { nbaTeams, routes } from "@/data/navigation";

const standings = nbaTeams.slice(0, 10).map((team, i) => ({
  team,
  w: 62 - i * 3,
  l: 20 + i * 2,
  pct: (0.75 - i * 0.04).toFixed(3),
}));

export default function StandingsPage() {
  return (
    <FeaturePage
      {...pageMeta.standings}
      cta={{ label: "Sports Odds", href: routes.sports }}
      cards={[
        { title: "Teams", value: "30", desc: "Full NBA table", image: pageMeta.standings.image },
        { title: "Playoff Spots", value: "16", desc: "Locked with 8 games left" },
        { title: "Longest Streak", value: "7W", desc: "Oklahoma City Thunder" },
      ]}
    >
      <div className="overflow-x-auto px-4 lg:px-6">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase text-muted">
              <th className="py-2">#</th>
              <th>Team</th>
              <th>W</th>
              <th>L</th>
              <th>PCT</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row, i) => (
              <tr key={row.team} className="border-b border-border/50">
                <td className="py-3 text-muted">{i + 1}</td>
                <td className="font-bold">{row.team}</td>
                <td>{row.w}</td>
                <td>{row.l}</td>
                <td className="text-brand-green">{row.pct}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FeaturePage>
  );
}
