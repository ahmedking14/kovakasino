import { PlatformMarquee } from "@/components/home/PlatformMarquee";
import { HeroBanner } from "@/components/home/HeroBanner";
import { StatsStrip } from "@/components/home/StatsStrip";
import { ToolsHub } from "@/components/home/ToolsHub";
import { GameGrid } from "@/components/lobby/GameGrid";

export default function HomePage() {
  return (
    <>
      <PlatformMarquee />
      <HeroBanner />
      <StatsStrip />
      <ToolsHub />
      <div className="mt-6">
        <GameGrid title="All Games" />
      </div>
    </>
  );
}
