"use client";

import { PageShell, PageHero } from "@/components/pages/PageShell";
import { GameGrid } from "@/components/lobby/GameGrid";
import { games } from "@/data/games";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

export function PopularPage() {
  const popularCount = games.filter((g) => g.featured).length;

  return (
    <PageShell>
      <PageHero
        {...pageMeta.popular}
        description={`The slots everyone's spinning right now. ${popularCount}+ crowd favorites from Pragmatic and Hacksaw — all demo, all instant.`}
        cta={{ label: "Spin Now", href: routes.lobby }}
        secondaryCta={{ label: "View Promos", href: routes.promotions }}
      />
      <GameGrid title="Popular Games" showFilters={false} initialTab="featured" />
    </PageShell>
  );
}
