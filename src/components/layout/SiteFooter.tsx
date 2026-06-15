"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { routes, footerQuickLinks } from "@/data/navigation";

export function SiteFooter() {
  const { openAuth } = useApp();

  return (
    <footer className="mt-8 border-t border-border bg-[#080b12] px-4 py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-3">
        <div>
          <h3 className="font-display text-sm font-black uppercase">Today&apos;s Snapshot</h3>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Compare demo casino games and sports previews. Find hot slots, track picks, and play smarter on BetMetrix.
          </p>
        </div>
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">Quick Links</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
            {footerQuickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-brand-green">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">Stay in the Loop</h3>
          <p className="mt-2 text-xs text-muted">Get promo alerts and feature updates.</p>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              openAuth("signup");
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-lg border border-border bg-surface-card px-3 py-2 text-xs outline-none"
            />
            <button type="submit" className="btn-cta rounded-lg px-4 py-2 text-xs uppercase">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-6">
        <h3 className="text-[10px] font-bold uppercase text-brand-orange">Responsible Gambling</h3>
        <p className="mt-2 text-xs text-muted">Gambling can be addictive. Play responsibly. Demo only — no real money.</p>
        <p className="mt-2 text-xs">
          <a href="https://www.connexontario.ca" className="text-brand-green hover:underline" target="_blank" rel="noopener noreferrer">
            ConnexOntario.ca
          </a>
          {" · "}
          <a href="tel:1-866-531-2600" className="text-brand-green hover:underline">1-866-531-2600</a>
        </p>
        <p className="mt-4 text-[10px] text-muted-dark">
          © {new Date().getFullYear()} BetMetrix Demo. Entertainment purposes only.
        </p>
      </div>
    </footer>
  );
}
