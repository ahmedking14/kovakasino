"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { WavyBackground } from "@/components/cinematic/WavyBackground";

interface CinematicHeroProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  imageAlt: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  onCtaClick?: () => void;
}

export function CinematicHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  cta,
  secondaryCta,
  onCtaClick,
}: CinematicHeroProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="casino-hero relative mx-4 mt-4 overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.2)] lg:mx-6"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="(max-width: 1280px) 100vw, 1280px"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a0510]/95 via-[#2a0a12]/85 to-[#1a0510]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent" />
      <WavyBackground />

      <div className="relative flex min-h-[280px] flex-col justify-end gap-6 p-6 sm:min-h-[320px] sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:min-h-[360px]">
        <div className="max-w-2xl">
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 }}
              className="text-[10px] font-black uppercase tracking-[0.35em] text-[#d4af37]"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-2 font-display text-3xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {title}
            {highlight && (
              <>
                <br />
                <span className="gold-shimmer">{highlight}</span>
              </>
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.32 }}
            className="mt-3 max-w-lg text-sm leading-relaxed text-white/75"
          >
            {description}
          </motion.p>
          {(cta || secondaryCta) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 }}
              className="mt-5 flex flex-wrap gap-3"
            >
              {cta &&
                (onCtaClick ? (
                  <button type="button" onClick={onCtaClick} className="btn-gold rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-wider">
                    {cta.label}
                  </button>
                ) : (
                  <Link href={cta.href} className="btn-gold rounded-xl px-5 py-2.5 text-xs font-black uppercase tracking-wider">
                    {cta.label}
                  </Link>
                ))}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="rounded-xl border border-[rgba(212,175,55,0.35)] bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </motion.div>
          )}
        </div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="hidden h-24 w-24 rounded-full border border-[rgba(212,175,55,0.3)] bg-[rgba(212,175,55,0.08)] backdrop-blur-sm sm:block lg:h-28 lg:w-28"
          aria-hidden
        >
          <div className="flex h-full items-center justify-center text-4xl">♠</div>
        </motion.div>
      </div>
    </motion.section>
  );
}
