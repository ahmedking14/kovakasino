"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Game } from "@/lib/types";
import { getGameThumbnail } from "@/lib/thumbnails";

interface GameCardProps {
  game: Game;
  index?: number;
}

export function GameCard({ game, index = 0 }: GameCardProps) {
  const thumbnail = getGameThumbnail(game);
  const providerLabel = game.provider === "pragmatic" ? "PRAGMATIC PLAY" : "HACKSAW GAMING";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-16px" }}
      transition={{
        duration: 0.35,
        delay: (index % 16) * 0.03,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="group relative">
        <div className="game-tile aspect-[3/4]">
          <Image
            src={thumbnail}
            alt={game.title}
            fill
            sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 10vw"
            className="game-tile-image object-cover"
          />

          {game.featured && (
            <span className="absolute left-2 top-2 z-10 rounded-lg bg-neon px-2 py-0.5 text-[8px] font-black uppercase tracking-wider text-black">
              Hot
            </span>
          )}

          {/* ACE.GG hover: Play + Demo */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/55 group-hover:opacity-100">
            <motion.div
              initial={false}
              className="flex w-[70%] flex-col gap-2"
            >
              <Link
                href={`/play/${game.slug}`}
                className="block w-full rounded-xl bg-neon py-2.5 text-center text-xs font-black uppercase tracking-wider text-black transition-transform hover:scale-105 neon-glow-sm"
              >
                Play
              </Link>
              <Link
                href={`/play/${game.slug}`}
                className="block w-full rounded-xl border border-white/30 bg-white/10 py-2 text-center text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                Demo
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="mt-2 px-0.5">
          <h3 className="truncate text-xs font-bold text-foreground group-hover:text-neon">
            {game.title}
          </h3>
          <p className="mt-0.5 truncate text-[9px] font-bold uppercase tracking-wider text-muted">
            {providerLabel}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
