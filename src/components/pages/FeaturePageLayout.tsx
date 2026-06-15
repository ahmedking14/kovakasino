"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { WavyBackground } from "@/components/cinematic/WavyBackground";
import { OddsFormatToggle } from "@/components/shared/OddsFormatToggle";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";
import type { PageMeta } from "@/data/pageMeta";

interface FeaturePageProps extends PageMeta {
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  onCtaClick?: () => void;
  children?: React.ReactNode;
  cards?: { title: string; desc: string; href?: string; value?: string; image?: string }[];
  showTicker?: boolean;
  showOddsToggle?: boolean;
}

export function FeaturePage({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  cta,
  secondaryCta,
  onCtaClick,
  children,
  cards,
  showTicker = true,
  showOddsToggle = true,
}: FeaturePageProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      {showTicker && <BigWinsTicker />}
      <CinematicHero
        eyebrow={eyebrow}
        title={title}
        highlight={highlight}
        description={description}
        image={image}
        imageAlt={imageAlt}
        cta={cta}
        secondaryCta={secondaryCta}
        onCtaClick={onCtaClick}
      />
      {showOddsToggle && (
        <div className="mx-4 mt-4 flex justify-end lg:mx-6">
          <OddsFormatToggle />
        </div>
      )}
      {cards && (
        <>
          <SectionTitle>Overview</SectionTitle>
          <StaggerGrid className="grid gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
            {cards.map((card) => (
              <StaggerItem key={card.title}>
                <motion.div whileHover={{ y: -4 }} className="casino-card group overflow-hidden">
                  {card.image && (
                    <div className="relative h-28 overflow-hidden">
                      <Image src={card.image} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="400px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e] to-transparent" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-display font-black uppercase text-[#d4af37]">{card.title}</h3>
                    {card.value && (
                      <p className="mt-1 font-display text-2xl font-black text-white">{card.value}</p>
                    )}
                    <p className="mt-2 text-sm text-muted">{card.desc}</p>
                    {card.href && (
                      <Link href={card.href} className="mt-3 inline-block text-xs font-bold uppercase text-brand-orange hover:underline">
                        Explore →
                      </Link>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </>
      )}
      {children}
      <div className="relative pb-12 pt-4">
        <WavyBackground className="opacity-40" />
      </div>
    </motion.div>
  );
}

export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-5 mt-8 px-4 lg:px-6">
      <h2 className="font-display text-xl font-black uppercase tracking-tight text-foreground">
        {children}
      </h2>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  );
}

export function StaggerGrid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** @deprecated Use FeaturePage — kept for legacy content wrappers */
export { FeaturePage as FeaturePageLayout };
