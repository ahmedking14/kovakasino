"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";

export function FloatingSignup() {
  const { floatingSignupDismissed, dismissFloatingSignup, openAuth, user } = useApp();

  if (floatingSignupDismissed || user) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 40 }}
        className="fixed bottom-20 right-20 z-40 hidden w-72 rounded-2xl border border-border bg-surface-card p-4 shadow-2xl lg:block"
      >
        <button
          onClick={dismissFloatingSignup}
          className="absolute right-3 top-3 text-xs text-muted hover:text-foreground"
        >
          ✕
        </button>
        <p className="text-[10px] font-bold uppercase text-brand-orange">New Members</p>
        <p className="mt-1 font-display text-sm font-black uppercase">Win Weekly Prizes</p>
        <p className="mt-1 text-xs text-muted">$100 gift card + 10K demo credits every Friday.</p>
        <button
          onClick={() => openAuth("signup")}
          className="btn-cta mt-3 w-full rounded-xl py-2.5 text-xs uppercase"
        >
          Create Free Account
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
