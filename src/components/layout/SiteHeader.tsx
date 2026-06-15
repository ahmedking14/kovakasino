"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { headerSportPills, routes } from "@/data/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const { openAuth, user } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[#0a0e17]/95 backdrop-blur-md">
      <div className="flex h-14 items-center gap-4 px-4 lg:px-5">
        <Link href={routes.home} className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-orange/20 text-sm font-black text-brand-orange">
            B
          </div>
          <span className="hidden font-display text-sm font-black tracking-tight sm:inline">
            <span className="text-brand-orange">BET</span>
            <span className="text-foreground">METRIX</span>
            <span className="text-[10px] text-muted">.demo</span>
          </span>
        </Link>

        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scrollbar-hide">
          {headerSportPills.map((pill) => {
            const active = pathname.startsWith(routes.sports) && pill.label === "NBA";
            return (
              <Link
                key={pill.label}
                href={pill.href}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-brand-orange text-white"
                    : "text-muted hover:bg-surface-card hover:text-foreground"
                }`}
              >
                <span>{pill.icon}</span>
                {pill.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-surface-card sm:flex"
            aria-label="Theme"
          >
            ☀️
          </button>
          {user ? (
            <Link
              href={routes.profile}
              className="hidden text-xs font-bold text-muted hover:text-foreground sm:block"
            >
              {user.displayName}
            </Link>
          ) : null}
          <button
            onClick={() => openAuth("signup")}
            className="btn-cta rounded-lg px-3 py-2 text-[10px] uppercase tracking-wide sm:px-4 sm:text-xs"
          >
            Sign Up Free
          </button>
          <button
            onClick={() => openAuth("signin")}
            className="hidden items-center gap-1.5 text-xs font-bold text-muted hover:text-foreground sm:flex"
          >
            Sign In
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-card">👤</span>
          </button>
        </div>
      </div>
    </header>
  );
}
