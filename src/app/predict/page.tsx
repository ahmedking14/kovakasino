"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

const polls = [
  { q: "Who wins tonight: Lakers or Celtics?", a: ["Lakers", "Celtics"], votes: [42, 58] },
  { q: "Over/under 224.5 in TOR @ BOS?", a: ["Over", "Under"], votes: [61, 39] },
  { q: "First scorer: LeBron or Tatum?", a: ["LeBron", "Tatum"], votes: [47, 53] },
];

export default function PredictPage() {
  const [votes, setVotes] = useState<Record<number, number>>({});

  return (
    <FeaturePage
      {...pageMeta.predict}
      cta={{ label: "Leaderboard", href: routes.leaderboard }}
      cards={[
        { title: "Your Points", value: "1,240", desc: "Demo prediction score", image: pageMeta.predict.image },
        { title: "Rank", value: "#18", desc: "This week's position" },
        { title: "Accuracy", value: "72%", desc: "Last 30 predictions" },
      ]}
    >
      <div className="space-y-4 px-4 lg:px-6">
        {polls.map((poll, i) => (
          <div key={poll.q} className="casino-card p-5">
            <p className="font-bold">{poll.q}</p>
            <div className="mt-3 flex gap-2">
              {poll.a.map((option, j) => (
                <button
                  key={option}
                  onClick={() => setVotes((v) => ({ ...v, [i]: j }))}
                  className={`flex-1 rounded-xl py-2 text-xs font-bold uppercase ${
                    votes[i] === j ? "bg-brand-green text-[#052e16]" : "border border-border bg-surface-hover"
                  }`}
                >
                  {option} ({poll.votes[j]}%)
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </FeaturePage>
  );
}
