"use client";

import { useApp } from "@/context/AppContext";
import { useWallet } from "@/context/WalletContext";
import { motion, AnimatePresence } from "framer-motion";

export function AuthModal() {
  const { authModal, closeAuth, signIn, signUp } = useApp();
  const { addCredits } = useWallet();

  if (!authModal) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        onClick={closeAuth}
      >
        <motion.div
          initial={{ scale: 0.95, y: 12 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md rounded-2xl border border-border bg-surface-card p-6 shadow-2xl"
        >
          <h2 className="font-display text-xl font-black uppercase">
            {authModal === "signup" ? "Create Free Account" : "Sign In"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            Demo account — stored locally. Get 10K credits on signup.
          </p>
          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const email = String(fd.get("email") || "");
              const name = String(fd.get("name") || "");
              if (authModal === "signup") {
                signUp(email, name);
                addCredits(10_000);
              } else signIn(email);
            }}
          >
            {authModal === "signup" && (
              <input
                name="name"
                placeholder="Display name"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-brand-orange/50"
              />
            )}
            <input
              name="email"
              type="email"
              required
              placeholder="your@email.com"
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-brand-orange/50"
            />
            <button type="submit" className="btn-cta w-full rounded-xl py-3 text-sm uppercase">
              {authModal === "signup" ? "Create Account" : "Sign In"}
            </button>
          </form>
          <button onClick={closeAuth} className="mt-3 w-full text-xs text-muted hover:text-foreground">
            Cancel
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
