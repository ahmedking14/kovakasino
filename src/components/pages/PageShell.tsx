"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";

interface PageShellProps {
  children: React.ReactNode;
  showTicker?: boolean;
}

export function PageShell({ children, showTicker = true }: PageShellProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {showTicker && <BigWinsTicker />}
      {children}
    </motion.div>
  );
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  image: string;
  imageAlt: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero(props: PageHeroProps) {
  return <CinematicHero {...props} />;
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

export function ContentCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`casino-card p-5 ${className}`}>{children}</div>
  );
}

export function ContentLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-xs font-bold uppercase text-brand-orange hover:underline">
      {children}
    </Link>
  );
}
