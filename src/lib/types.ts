export type Provider = "pragmatic" | "hacksaw";

export type Volatility = "low" | "medium" | "high" | "extreme";

export interface Game {
  slug: string;
  title: string;
  provider: Provider;
  rtp: number;
  volatility: Volatility;
  tags: string[];
  featured?: boolean;
  description: string;
  /** Pragmatic gameSymbol or Hacksaw numeric gameId */
  gameKey: string;
}

export interface WalletState {
  balance: number;
  sessionsPlayed: number;
  lastPlayed?: string;
}

export type GameFilter = {
  query: string;
  provider: Provider | "all";
  volatility: Volatility | "all";
  tag: string | "all";
};
