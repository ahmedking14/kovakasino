import { GameGrid } from "@/components/lobby/GameGrid";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";

export const metadata = {
  title: "Lobby",
  description: "Browse and play premium demo slots from Pragmatic Play and Hacksaw Gaming.",
};

export default function LobbyPage() {
  return (
    <>
      <BigWinsTicker />
      <div className="py-4">
        <GameGrid title="Game Lobby" />
      </div>
    </>
  );
}
