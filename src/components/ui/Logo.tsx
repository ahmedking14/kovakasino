"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const LOGO = {
  src: "/logo-text.png",
  width: 891,
  height: 134,
  alt: "BetMetrix",
} as const;

type LogoSize = "sm" | "md" | "sidebar" | "lg";

const sizeClasses: Record<LogoSize, string> = {
  sm: "h-8 w-auto max-w-[130px]",
  md: "h-10 w-auto max-w-[160px] sm:h-11 sm:max-w-[180px]",
  sidebar: "h-auto w-full max-w-[184px]",
  lg: "h-14 w-auto max-w-[280px] sm:h-16 sm:max-w-[320px]",
};

interface LogoProps {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}

function WordmarkFallback({ size }: { size: LogoSize }) {
  const textSize = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-xl";
  return (
    <span className={`font-display font-black uppercase tracking-tight ${textSize}`}>
      <span className="text-brand-orange">BET</span>
      <span className="text-foreground">METRIX</span>
    </span>
  );
}

export function Logo({ size = "md", className = "", priority = false }: LogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href="/"
      className={`group inline-flex items-center justify-center ${className}`}
      aria-label="BetMetrix home"
    >
      {imgError ? (
        <WordmarkFallback size={size} />
      ) : (
        <Image
          src={LOGO.src}
          alt={LOGO.alt}
          width={LOGO.width}
          height={LOGO.height}
          priority={priority}
          onError={() => setImgError(true)}
          className={`logo-brand object-contain object-left overflow-visible ${sizeClasses[size]}`}
        />
      )}
    </Link>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href="/" className={`group flex w-full flex-col items-center ${className}`} aria-label="BetMetrix home">
      {imgError ? (
        <WordmarkFallback size="sidebar" />
      ) : (
        <Image
          src={LOGO.src}
          alt={LOGO.alt}
          width={LOGO.width}
          height={LOGO.height}
          priority
          onError={() => setImgError(true)}
          className="logo-brand h-auto w-full max-w-[184px] overflow-visible object-contain"
        />
      )}
      <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.25em] text-muted">
        Cousin of <span className="text-brand-green">BetMetrics.ca</span>
      </p>
    </Link>
  );
}
