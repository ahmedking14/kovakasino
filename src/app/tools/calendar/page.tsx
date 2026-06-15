"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

const events = [
  { date: "Jun 15", event: "NBA Finals G5", league: "NBA" },
  { date: "Jun 16", event: "MLB: Yankees @ Red Sox", league: "MLB" },
  { date: "Jun 17", event: "NHL Draft", league: "NHL" },
  { date: "Jun 18", event: "Weekly Demo Draw", league: "BetMetrix" },
  { date: "Jun 20", event: "MLS: Toronto @ Vancouver", league: "MLS" },
];

export default function CalendarPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? events : events.filter((e) => e.league === filter);

  return (
    <FeaturePage
      {...pageMeta.calendar}
      cta={{ label: "Sports", href: routes.sports }}
      cards={[
        { title: "This Week", value: "5", desc: "Scheduled events", image: pageMeta.calendar.image },
        { title: "Draw Day", value: "Fri", desc: "Weekly demo lottery" },
        { title: "Live Games", value: "3", desc: "Happening today" },
      ]}
    >
      <div className="mb-4 flex flex-wrap gap-2 px-4 lg:px-6">
        {["all", "NBA", "MLB", "NHL", "BetMetrix"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              filter === f ? "bg-brand-orange text-white" : "casino-card text-muted"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="space-y-2 px-4 lg:px-6">
        {filtered.map((e) => (
          <div key={e.event} className="casino-card flex items-center gap-4 p-4">
            <span className="text-xs font-bold text-brand-orange">{e.date}</span>
            <div>
              <p className="font-bold">{e.event}</p>
              <p className="text-xs text-muted">{e.league}</p>
            </div>
          </div>
        ))}
      </div>
    </FeaturePage>
  );
}
