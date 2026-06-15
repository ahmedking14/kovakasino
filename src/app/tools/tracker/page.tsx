"use client";

import { useMemo, useState } from "react";
import { FeaturePage } from "@/components/pages/FeaturePageLayout";
import { formatOdds } from "@/data/mockSports";
import { useApp } from "@/context/AppContext";
import { pageMeta } from "@/data/pageMeta";
import { routes } from "@/data/navigation";

interface TrackedBet {
  id: string;
  matchup: string;
  odds: number;
  stake: number;
  result: "open" | "win" | "loss";
}

const seedBets: TrackedBet[] = [
  { id: "1", matchup: "LAL @ BOS", odds: -110, stake: 50, result: "win" },
  { id: "2", matchup: "TOR @ MTL", odds: 145, stake: 25, result: "loss" },
  { id: "3", matchup: "NYR @ NJD", odds: -105, stake: 40, result: "open" },
];

export default function TrackerPage() {
  const { oddsFormat } = useApp();
  const [bets, setBets] = useState<TrackedBet[]>(seedBets);
  const [matchup, setMatchup] = useState("");
  const [stake, setStake] = useState("25");

  const stats = useMemo(() => {
    const settled = bets.filter((b) => b.result !== "open");
    const wins = settled.filter((b) => b.result === "win").length;
    const winRate = settled.length ? Math.round((wins / settled.length) * 100) : 0;
    const profit = bets.reduce((sum, bet) => {
      if (bet.result === "win") return sum + bet.stake * 0.91;
      if (bet.result === "loss") return sum - bet.stake;
      return sum;
    }, 0);
    return { winRate, profit, open: bets.filter((b) => b.result === "open").length };
  }, [bets]);

  const addBet = () => {
    if (!matchup.trim()) return;
    setBets((prev) => [
      { id: crypto.randomUUID(), matchup: matchup.trim(), odds: -110, stake: Number(stake) || 25, result: "open" },
      ...prev,
    ]);
    setMatchup("");
  };

  const settle = (id: string, result: "win" | "loss") => {
    setBets((prev) => prev.map((bet) => (bet.id === id ? { ...bet, result } : bet)));
  };

  return (
    <FeaturePage
      {...pageMeta.tracker}
      cta={{ label: "Make Picks", href: routes.picks }}
      cards={[
        { title: "Win Rate", value: `${stats.winRate}%`, desc: "Settled demo bets", image: pageMeta.tracker.image },
        { title: "Profit", value: `${stats.profit >= 0 ? "+" : ""}${stats.profit.toFixed(0)}`, desc: "Virtual units" },
        { title: "Open Bets", value: String(stats.open), desc: "Awaiting result" },
      ]}
    >
      <div className="mx-4 mb-6 rounded-2xl border border-border bg-surface-card p-4 lg:mx-6">
        <h3 className="font-display text-sm font-black uppercase">Add Demo Bet</h3>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input value={matchup} onChange={(e) => setMatchup(e.target.value)} placeholder="Matchup (e.g. LAL @ BOS)" className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm" />
          <input value={stake} onChange={(e) => setStake(e.target.value)} placeholder="Stake" className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm sm:w-24" />
          <button onClick={addBet} className="btn-gold rounded-xl px-4 py-2 text-xs font-black uppercase">Track</button>
        </div>
      </div>
      <div className="space-y-2 px-4 lg:px-6">
        {bets.map((bet) => (
          <div key={bet.id} className="casino-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">{bet.matchup}</p>
                <p className="text-xs text-muted">Stake {bet.stake} · {formatOdds(bet.odds, oddsFormat)}</p>
              </div>
              <div className="flex items-center gap-2">
                {bet.result === "open" ? (
                  <>
                    <button onClick={() => settle(bet.id, "win")} className="rounded-lg bg-brand-green/20 px-3 py-1 text-xs font-bold text-brand-green">Win</button>
                    <button onClick={() => settle(bet.id, "loss")} className="rounded-lg bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400">Loss</button>
                  </>
                ) : (
                  <span className={`rounded-lg px-3 py-1 text-xs font-bold uppercase ${bet.result === "win" ? "bg-brand-green/20 text-brand-green" : "bg-red-500/20 text-red-400"}`}>{bet.result}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </FeaturePage>
  );
}
