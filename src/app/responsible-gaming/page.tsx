import { LegalPage } from "@/components/pages/LegalPage";
import { pageMeta } from "@/data/pageMeta";
import Link from "next/link";
import { routes } from "@/data/navigation";

export const metadata = { title: "Responsible Gaming" };

export default function ResponsibleGamingPage() {
  return (
    <>
      <LegalPage
        meta={pageMeta.responsible}
        sections={[
          {
            heading: "Play for Fun",
            body: "BetMetrix is demo-only with no real money at stake. Use it to learn odds formats, explore games, and enjoy entertainment without financial risk.",
          },
          {
            heading: "Know the Signs",
            body: "If real-money gambling is affecting your life, relationships, or finances, seek help immediately. Problem gambling is treatable.",
          },
          {
            heading: "Set Limits",
            body: "When playing real games elsewhere, set deposit limits, time limits, and never chase losses. Demo play here has no monetary consequence.",
          },
          {
            heading: "Get Help",
            body: "ConnexOntario provides free, confidential support 24/7 at connexontario.ca or 1-866-531-2600.",
          },
        ]}
      />
      <div className="mx-4 mb-10 text-center lg:mx-6">
        <Link href={routes.help} className="text-sm font-bold uppercase text-brand-orange hover:underline">
          Visit Help Center →
        </Link>
      </div>
    </>
  );
}
