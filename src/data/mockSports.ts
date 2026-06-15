export type OddsFormat = "american" | "decimal" | "fractional";

export const mockScores = [
  { league: "NBA", away: "LAL", home: "BOS", awayScore: 102, homeScore: 98, status: "LIVE", time: "Q4 2:14" },
  { league: "NHL", away: "TOR", home: "MTL", awayScore: 3, homeScore: 2, status: "LIVE", time: "P3 8:02" },
  { league: "MLB", away: "NYY", home: "BOS", awayScore: 4, homeScore: 6, status: "FINAL", time: "Final" },
  { league: "NFL", away: "KC", home: "BUF", awayScore: 21, homeScore: 17, status: "FINAL", time: "Final" },
  { league: "MLS", away: "TOR", home: "VAN", awayScore: 1, homeScore: 1, status: "LIVE", time: "72'" },
  { league: "NBA", away: "GSW", home: "PHX", awayScore: 88, homeScore: 91, status: "LIVE", time: "Q3 5:40" },
];

export function formatOdds(value: number, format: OddsFormat): string {
  if (format === "decimal") return value.toFixed(2);
  if (format === "fractional") {
    const dec = value - 1;
    if (dec >= 1) return `${Math.round(dec)}/1`;
    return `1/${Math.round(1 / dec)}`;
  }
  if (value >= 2) return `+${Math.round((value - 1) * 100)}`;
  return `${Math.round(-100 / (value - 1))}`;
}

export const mockMatches = [
  { id: "1", league: "NBA", away: "Lakers", home: "Celtics", awayAbbr: "LAL", homeAbbr: "BOS", ml: [1.85, 2.05] },
  { id: "2", league: "NHL", away: "Maple Leafs", home: "Canadiens", awayAbbr: "TOR", homeAbbr: "MTL", ml: [2.1, 1.75] },
  { id: "3", league: "MLB", away: "Yankees", home: "Red Sox", awayAbbr: "NYY", homeAbbr: "BOS", ml: [1.95, 1.9] },
];
