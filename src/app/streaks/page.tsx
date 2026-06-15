"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function StreaksPage() {
  const [streak, setStreak] = useState(5);
  const [checked, setChecked] = useState<Record<string, boolean>>({
    Mon: true, Tue: true, Wed: true, Thu: true, Fri: true,
  });

  return (
    <FeaturePage
      {...pageMeta.streaks}
      cta={{ label: "Play Now", href: routes.lobby }}
      cards={[
        { title: "Current Streak", value: `${streak} days`, desc: "Keep it going!", image: pageMeta.streaks.image },
        { title: "Best Streak", value: "12 days", desc: "Personal record" },
        { title: "Bonus Today", value: "+500", desc: "Demo credits if you play" },
      ]}
    >
      <div className="flex flex-wrap gap-2 px-4 lg:px-6">
        {days.map((d) => (
          <button
            key={d}
            onClick={() => {
              setChecked((c) => ({ ...c, [d]: !c[d] }));
              if (!checked[d]) setStreak((s) => s + 1);
            }}
            className={`rounded-xl px-4 py-3 text-sm font-bold ${
              checked[d] ? "bg-brand-orange text-white" : "casino-card text-muted"
            }`}
          >
            {d} {checked[d] ? "✓" : ""}
          </button>
        ))}
      </div>
    </FeaturePage>
  );
}
