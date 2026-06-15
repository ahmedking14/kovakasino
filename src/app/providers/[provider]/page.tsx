import { notFound } from "next/navigation";
import { GameGrid } from "@/components/lobby/GameGrid";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";
import { pageMeta } from "@/data/pageMeta";
import { providerMeta } from "@/data/games";

interface ProviderPageProps {
  params: Promise<{ provider: string }>;
}

export async function generateMetadata({ params }: ProviderPageProps) {
  const { provider } = await params;
  if (provider !== "pragmatic" && provider !== "hacksaw") {
    return { title: "Provider Not Found" };
  }
  return { title: providerMeta[provider].name };
}

export default async function ProviderPage({ params }: ProviderPageProps) {
  const { provider } = await params;
  if (provider !== "pragmatic" && provider !== "hacksaw") {
    notFound();
  }

  const meta = provider === "pragmatic" ? pageMeta.pragmatic : pageMeta.hacksaw;
  const providerData = providerMeta[provider];

  return (
    <>
      <BigWinsTicker />
      <CinematicHero {...meta} />
      <div className="py-4">
        <GameGrid initialProvider={provider} title={providerData.name} />
      </div>
    </>
  );
}
