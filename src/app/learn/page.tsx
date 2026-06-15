"use client";

import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

const articles = [
  { title: "How Demo Odds Work", read: "5 min", level: "Beginner" },
  { title: "Reading Moneyline vs Spread", read: "8 min", level: "Intermediate" },
  { title: "Bankroll Management 101", read: "6 min", level: "Beginner" },
  { title: "Slot Volatility Explained", read: "4 min", level: "Casino" },
  { title: "Responsible Gaming Guide", read: "3 min", level: "Essential", href: routes.responsible },
];

export default function LearnPage() {
  return (
    <FeaturePage
      {...pageMeta.learn}
      cta={{ label: "Help Center", href: routes.help }}
      cards={[
        { title: "Guides", value: "12", desc: "Free educational articles", image: pageMeta.learn.image },
        { title: "Beginner Track", value: "5", desc: "Start here if you're new" },
        { title: "Casino Module", value: "4", desc: "Slots & volatility deep dives" },
      ]}
    >
      <div className="grid gap-2 px-4 sm:grid-cols-2 lg:px-6">
        {articles.map((a) => (
          <a
            key={a.title}
            href={a.href ?? routes.learn}
            className="casino-card block p-4 transition-colors hover:border-[#d4af37]/30"
          >
            <p className="font-bold">{a.title}</p>
            <p className="mt-1 text-xs text-muted">{a.read} · {a.level}</p>
          </a>
        ))}
      </div>
    </FeaturePage>
  );
}
