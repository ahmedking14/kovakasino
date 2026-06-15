"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BigWinsTicker } from "@/components/home/BigWinsTicker";

interface PageShellProps {
  children: React.ReactNode;
  showTicker?: boolean;
}

export function PageShell({ children, showTicker = true }: PageShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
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
  emoji?: string;
  gradient?: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  emoji,
  gradient = "from-emerald-700/50 via-green-800/35 to-slate-900/40",
  cta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-4 mt-4 overflow-hidden rounded-2xl border border-border lg:mx-6"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(191,255,0,0.08),transparent_50%)]" />

      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -12, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7 }}
          className="absolute rounded-full bg-white/5"
          style={{
            width: 60 + i * 40,
            height: 60 + i * 40,
            right: `${10 + i * 15}%`,
            top: `${10 + i * 10}%`,
          }}
        />
      ))}

      <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-xl">
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="text-[10px] font-black uppercase tracking-[0.3em] text-neon"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-2 font-display text-3xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {title}
            {highlight && (
              <>
                <br />
                <span className="neon-text">{highlight}</span>
              </>
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-3 text-sm leading-relaxed text-white/70"
          >
            {description}
          </motion.p>
          {(cta || secondaryCta) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-5 flex flex-wrap gap-3"
            >
              {cta && (
                <Link
                  href={cta.href}
                  className="rounded-xl bg-brand-green px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#052e16] transition-transform hover:scale-105 brand-glow"
                >
                  {cta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:bg-white/20"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </motion.div>
          )}
        </div>
        {emoji && (
          <motion.span
            animate={{ y: [0, -14, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="hidden text-7xl sm:block lg:text-8xl"
          >
            {emoji}
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}

export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-5 px-4 lg:px-6">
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
      variants={{
        visible: { transition: { staggerChildren: 0.07 } },
      }}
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
