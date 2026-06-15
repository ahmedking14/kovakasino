"use client";

import { useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <FeaturePage
      {...pageMeta.contact}
      cta={{ label: "Help Center", href: routes.help }}
      secondaryCta={{ label: "Live Chat", href: routes.chat }}
      showOddsToggle={false}
    >
      <div className="mx-4 max-w-xl lg:mx-6">
        {sent ? (
          <div className="casino-card p-6 text-center">
            <p className="font-display text-xl font-black uppercase text-[#d4af37]">Message Sent</p>
            <p className="mt-2 text-sm text-muted">Demo support will respond within 24 hours.</p>
          </div>
        ) : (
          <form
            className="casino-card space-y-4 p-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input required placeholder="Your name" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            <input required type="email" placeholder="Email" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            <textarea required rows={5} placeholder="How can we help?" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" />
            <button type="submit" className="btn-gold w-full rounded-xl py-3 text-xs font-black uppercase">
              Send Message
            </button>
          </form>
        )}
      </div>
    </FeaturePage>
  );
}
