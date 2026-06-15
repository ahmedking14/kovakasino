import { notFound } from "next/navigation";
import { getGameBySlug } from "@/data/games";
import { GamePlayer } from "@/components/play/GamePlayer";

interface PlayPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PlayPageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return { title: "Game Not Found" };
  return {
    title: `${game.title} Demo`,
    description: game.description,
  };
}

export default async function PlayPage({ params }: PlayPageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return <GamePlayer game={game} />;
}
