import { PromoBanner } from "@/components/home/PromoBanner";
import { HeroBanner, BrandRow } from "@/components/home/HeroBanner";
import {
  PlatformMarquee,
  EmptyGamesState,
  TodaysSnapshot,
  MyTeamsPanel,
} from "@/components/home/HomeSections";
import { GameGrid } from "@/components/lobby/GameGrid";

export default function HomePage() {
  return (
    <>
      <PromoBanner />
      <HeroBanner />
      <BrandRow />
      <PlatformMarquee />
      <EmptyGamesState />
      <TodaysSnapshot />
      <MyTeamsPanel />
      <div className="mt-8">
        <GameGrid title="Featured Demo Slots" initialTab="featured" />
      </div>
    </>
  );
}
