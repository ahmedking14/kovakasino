import Link from "next/link";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

export default function NotFound() {
  return (
    <div>
      <CinematicHero
        {...pageMeta.notFound}
        cta={{ label: "Back to Lobby", href: routes.lobby }}
        secondaryCta={{ label: "Help Center", href: routes.help }}
      />
      <p className="pb-16 text-center text-sm text-muted">
        Error 404 ·{" "}
        <Link href={routes.home} className="text-brand-orange hover:underline">
          Return home
        </Link>
      </p>
    </div>
  );
}
