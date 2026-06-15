"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCredits, useWallet } from "@/context/WalletContext";

export function WalletBar() {
  const { balance, addCredits, resetBalance, isLoaded } = useWallet();
  const [open, setOpen] = useState(false);

  if (!isLoaded) {
    return <div className="h-9 w-24 animate-pulse rounded-xl bg-surface-card" />;
  }

  return (
    <div className="relative flex items-center gap-2">
      <span className="hidden text-sm font-black text-foreground sm:block">
        {formatCredits(balance)}
      </span>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-xl border border-brand-green/30 bg-brand-green/10 px-3 py-2 text-xs font-black uppercase tracking-wider text-brand-green"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
        Wallet
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-border bg-surface-card p-4 shadow-2xl"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
                Demo Balance
              </p>
              <p className="mt-1 font-display text-3xl font-black text-brand-green">
                {formatCredits(balance)}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => addCredits(5000)}
                  className="flex-1 rounded-xl bg-brand-green/15 py-2 text-xs font-black uppercase text-brand-green hover:bg-brand-green/25"
                >
                  +5,000
                </button>
                <button
                  onClick={() => resetBalance}
                  className="flex-1 rounded-xl border border-border py-2 text-xs font-bold uppercase text-muted hover:text-foreground"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
