"use client";

import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

const posts = [
  { title: "Gates of Olympus Still King in June", date: "Jun 14", tag: "Slots" },
  { title: "Weekly Draw Winners Announced", date: "Jun 13", tag: "Promos" },
  { title: "NBA Finals Betting Preview", date: "Jun 12", tag: "Sports" },
  { title: "Hacksaw's New Releases Ranked", date: "Jun 10", tag: "Reviews" },
];

export default function BlogPage() {
  return (
    <FeaturePage
      {...pageMeta.blog}
      cta={{ label: "Promotions", href: routes.promotions }}
      secondaryCta={{ label: "Forum", href: routes.forum }}
      cards={[
        { title: "Posts This Week", value: "4", desc: "Fresh editorial content", image: pageMeta.blog.image },
        { title: "Newsletter", value: "2.1K", desc: "Demo subscribers" },
        { title: "Top Read", value: "Gates", desc: "Most opened article" },
      ]}
    >
      <div className="space-y-2 px-4 lg:px-6">
        {posts.map((p) => (
          <article key={p.title} className="casino-card p-5">
            <span className="text-[10px] font-bold uppercase text-brand-orange">{p.tag}</span>
            <h3 className="mt-1 font-display font-black uppercase">{p.title}</h3>
            <p className="mt-1 text-xs text-muted">{p.date}</p>
          </article>
        ))}
      </div>
    </FeaturePage>
  );
}
