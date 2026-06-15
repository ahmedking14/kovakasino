"use client";

import Image from "next/image";
import { getFeaturedGames } from "@/data/games";
import { getGameThumbnail } from "@/lib/thumbnails";
import { games } from "@/data/games";

const platformFacts = [
  `${games.length} demo slots live`,
  "Pragmatic + Hacksaw",
  "10K free credits on signup",
  "Weekly demo draw every Friday",
  "Zero deposit — 100% free play",
  "Cousin site to BetMetrics.ca",
];

const fakeWins = [
  { name: "Alex***", amount: "2,450", mult: "245x" },
  { name: "Sarah***", amount: "890", mult: "89x" },
  { name: "Mike***", amount: "12,800", mult: "1280x" },
  { name: "Jen***", amount: "340", mult: "34x" },
  { name: "Tom***", amount: "5,670", mult: "567x" },
];

export function PlatformMarquee() {
  const featured = getFeaturedGames().slice(0, 5);
  const facts = [...platformFacts, ...platformFacts];
  const wins = fakeWins.map((w, i) => ({ ...w, game: featured[i % featured.length] }));
  const winLoop = [...wins, ...wins];

  return (
    <div className="border-b border-border bg-surface">
      <div className="relative overflow-hidden py-2">
        <div className="absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface to-transparent" />
        <div className="animate-ticker flex w-max items-center gap-8 px-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
          {facts.map((fact, i) => (
            <span key={`f-${i}`} className="flex shrink-0 items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              {fact}
            </span>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-border/60 py-2">
        <div className="animate-ticker flex w-max items-center gap-5 px-4 [animation-duration:55s]">
          {winLoop.map((item, i) => (
            <div key={i} className="flex shrink-0 items-center gap-2.5">
              <div className="relative h-7 w-7 overflow-hidden rounded-md border border-border">
                <Image src={getGameThumbnail(item.game)} alt="" fill sizes="28px" className="object-cover" />
              </div>
              <span className="text-xs font-semibold text-muted">{item.name}</span>
              <span className="text-xs font-black text-gold">{item.amount}</span>
              <span className="rounded-md bg-brand-green/10 px-1.5 py-0.5 text-[10px] font-black text-brand-green">
                {item.mult}
              </span>
              <span className="text-muted-dark">·</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** @deprecated use PlatformMarquee */
export const BigWinsTicker = PlatformMarquee;
