"use client";

import { FeaturePage } from "@/components/pages/FeaturePageLayout";

interface LegalPageProps {
  meta: {
    eyebrow?: string;
    title: string;
    highlight?: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  sections: { heading: string; body: string }[];
}

export function LegalPage({ meta, sections }: LegalPageProps) {
  return (
    <FeaturePage {...meta} showOddsToggle={false}>
      <div className="mx-4 max-w-3xl space-y-6 px-2 lg:mx-6 lg:px-6">
        {sections.map((section) => (
          <article key={section.heading} className="casino-card p-6">
            <h2 className="font-display text-lg font-black uppercase text-[#d4af37]">{section.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{section.body}</p>
          </article>
        ))}
      </div>
    </FeaturePage>
  );
}
