"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

const threads = [
  { title: "Best demo slot this week?", author: "SpinDoc", replies: 24, hot: true },
  { title: "Wanted Dead strategy tips", author: "CryptoKing", replies: 18 },
  { title: "Chaos Crew 2 vs Le Bandit?", author: "SlotQueen", replies: 31, hot: true },
  { title: "Weekly draw winners thread", author: "DemoPro", replies: 9 },
];

export default function ForumPage() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <FeaturePage
      {...pageMeta.forum}
      cta={{ label: "Join Live Chat", href: routes.chat }}
      secondaryCta={{ label: "Popular Slots", href: routes.popular }}
    >
      <div className="space-y-2 px-4 lg:px-6">
        {threads.map((t, i) => (
          <button
            key={t.title}
            onClick={() => setExpanded(expanded === i ? null : i)}
            className="casino-card w-full p-4 text-left"
          >
            <div className="flex items-start justify-between">
              <div>
                {t.hot && <span className="text-[10px] font-bold uppercase text-brand-orange">Hot · </span>}
                <span className="font-bold">{t.title}</span>
                <p className="mt-1 text-xs text-muted">by {t.author} · {t.replies} replies</p>
              </div>
            </div>
            {expanded === i && (
              <p className="mt-3 text-sm text-muted">
                Demo discussion thread. Continue in live chat for real-time banter!
              </p>
            )}
          </button>
        ))}
      </div>
    </FeaturePage>
  );
}
