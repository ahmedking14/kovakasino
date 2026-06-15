"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Game } from "@/lib/types";
import { getGameEmbedUrl } from "@/lib/game-urls";
import { getGameThumbnail } from "@/lib/thumbnails";
import { useWallet, formatCredits } from "@/context/WalletContext";
import { ProviderBadge, DemoBadge, LiveBadge } from "@/components/ui/Badge";

interface GamePlayerProps {
  game: Game;
}

export function GamePlayer({ game }: GamePlayerProps) {
  const { balance, recordSession } = useWallet();
  const [loaded, setLoaded] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const embedUrl = getGameEmbedUrl(game.provider, game.gameKey);
  const thumbnail = getGameThumbnail(game);

  useEffect(() => {
    recordSession(game.slug);
  }, [game.slug, recordSession]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const hide = () => {
      timeout = setTimeout(() => setChromeVisible(false), 3500);
    };
    hide();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black"
      onMouseMove={() => setChromeVisible(true)}
    >
      {/* Top chrome bar */}
      <motion.div
        initial={false}
        animate={{ y: chromeVisible ? 0 : -72, opacity: chromeVisible ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 right-0 top-0 z-10 border-b border-neon/10 bg-black/90 backdrop-blur-2xl"
      >
        <div className="flex h-14 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/lobby"
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-black uppercase tracking-wider text-muted transition-colors hover:bg-neon/10 hover:text-neon"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Lobby
            </Link>
            <div className="hidden h-4 w-px bg-white/10 sm:block" />
            <div className="hidden items-center gap-2 sm:flex">
              <div className="relative h-8 w-8 overflow-hidden rounded-md">
                <Image src={thumbnail} alt="" fill sizes="32px" className="object-cover" />
              </div>
              <div>
                <h1 className="font-display text-sm tracking-wide">{game.title}</h1>
                <div className="flex gap-1">
                  <ProviderBadge provider={game.provider} />
                  <DemoBadge />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LiveBadge />
            <div className="text-right">
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted">Wallet</p>
              <p className="font-display text-base tracking-wide text-neon">
                {formatCredits(balance)}
              </p>
            </div>
            <button
              onClick={() => {
                const iframe = document.getElementById("game-iframe") as HTMLIFrameElement | null;
                iframe?.requestFullscreen?.();
              }}
              className="rounded-md border border-white/10 p-2 text-muted transition-colors hover:border-accent/30 hover:text-accent"
              title="Fullscreen"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Loading */}
      {!loaded && (
        <div className="absolute inset-0 z-[5] flex flex-col items-center justify-center bg-black">
          <div className="relative mb-6 h-20 w-20 overflow-hidden rounded-lg chrome-border">
            <Image src={thumbnail} alt={game.title} fill sizes="80px" className="object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent/20 border-t-accent" />
            </div>
          </div>
          <p className="font-display text-xl tracking-wide text-chrome">
            LOADING {game.title.toUpperCase()}
          </p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
            {game.provider === "pragmatic" ? "Pragmatic Play" : "Hacksaw Gaming"} demo server
          </p>
        </div>
      )}

      <iframe
        id="game-iframe"
        src={embedUrl}
        title={`${game.title} Demo`}
        className="h-full w-full flex-1 border-0"
        allow="autoplay; fullscreen"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
