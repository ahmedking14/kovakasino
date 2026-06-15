import { GameGrid } from "@/components/lobby/GameGrid";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";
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
    return null;
  }

  const meta = providerMeta[provider as "pragmatic" | "hacksaw"];

  return (
    <>
      <BigWinsTicker />
      <div className="py-4">
        <GameGrid
          initialProvider={provider as "pragmatic" | "hacksaw"}
          title={meta.name}
        />
      </div>
    </>
  );
}
