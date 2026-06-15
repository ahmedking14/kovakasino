"use client";

import { useSearchParams } from "next/navigation";
import { GameGrid } from "@/components/lobby/GameGrid";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { pageMeta } from "@/data/pageMeta";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";

export function LobbyClient() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const meta = pageMeta.lobby;

  return (
    <>
      <BigWinsTicker />
      <CinematicHero {...meta} />
      <div className="py-4">
        <GameGrid key={search} title="Game Lobby" initialQuery={search} />
      </div>
    </>
  );
}
