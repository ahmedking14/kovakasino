"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { WalletState } from "@/lib/types";

const STORAGE_KEY = "betmetrix-wallet";
const STARTING_BALANCE = 10_000;

interface WalletContextValue extends WalletState {
  addCredits: (amount: number) => void;
  resetBalance: () => void;
  recordSession: (gameSlug: string) => void;
  isLoaded: boolean;
}

const WalletContext = createContext<WalletContextValue | null>(null);

function readStoredWallet(): WalletState {
  if (typeof window === "undefined") {
    return { balance: STARTING_BALANCE, sessionsPlayed: 0 };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { balance: STARTING_BALANCE, sessionsPlayed: 0 };
    }
    const parsed = JSON.parse(raw) as WalletState;
    return {
      balance: typeof parsed.balance === "number" ? parsed.balance : STARTING_BALANCE,
      sessionsPlayed:
        typeof parsed.sessionsPlayed === "number" ? parsed.sessionsPlayed : 0,
      lastPlayed: parsed.lastPlayed,
    };
  } catch {
    return { balance: STARTING_BALANCE, sessionsPlayed: 0 };
  }
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    balance: STARTING_BALANCE,
    sessionsPlayed: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setWallet(readStoredWallet());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet));
  }, [wallet, isLoaded]);

  const addCredits = useCallback((amount: number) => {
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance + amount,
    }));
  }, []);

  const resetBalance = useCallback(() => {
    setWallet((prev) => ({
      ...prev,
      balance: STARTING_BALANCE,
    }));
  }, []);

  const recordSession = useCallback((gameSlug: string) => {
    setWallet((prev) => ({
      ...prev,
      sessionsPlayed: prev.sessionsPlayed + 1,
      lastPlayed: gameSlug,
    }));
  }, []);

  const value = useMemo(
    () => ({
      ...wallet,
      addCredits,
      resetBalance,
      recordSession,
      isLoaded,
    }),
    [wallet, addCredits, resetBalance, recordSession, isLoaded],
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error("useWallet must be used within WalletProvider");
  }
  return ctx;
}

export function formatCredits(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
}
