export const routes = {
  home: "/",
  lobby: "/lobby",
  popular: "/popular",
  promotions: "/promotions",
  vip: "/vip",
  lottery: "/lottery",
  bonuses: "/bonuses",
  leaderboard: "/leaderboard",
  help: "/help",
  sports: "/sports",
  tableGames: "/table-games",
  crash: "/crash",
  pragmatic: "/providers/pragmatic",
  hacksaw: "/providers/hacksaw",
  profile: "/profile",
  picks: "/picks",
  streaks: "/streaks",
  futures: "/futures",
  predict: "/predict",
  forum: "/forum",
  learn: "/learn",
  blog: "/blog",
  standings: "/standings",
  calendar: "/tools/calendar",
  tracker: "/tools/tracker",
} as const;

export const cousinSiteUrl = "https://betmetrics.ca";

export const youNav = [{ label: "My Profile", href: routes.profile, icon: "👤" }];

export const trendingNav = [
  { label: "Fantasy", href: routes.promotions, icon: "🏆" },
  { label: "Casino", href: routes.lobby, icon: "🎰" },
  { label: "Picks", href: routes.picks, icon: "🎯" },
  { label: "Streaks", href: routes.streaks, icon: "🔥" },
  { label: "Futures", href: routes.futures, icon: "📊" },
  { label: "Predict", href: routes.predict, icon: "🔮" },
];

export const toolsNav = [
  { label: "Calendar", href: routes.calendar, icon: "📅" },
  { label: "Tracker", href: routes.tracker, icon: "📈" },
  { label: "Learn", href: routes.learn, icon: "📚" },
  { label: "Blog", href: routes.blog, icon: "✍️" },
  { label: "Standings", href: routes.standings, icon: "🏀" },
];

export const communityNav = [
  { label: "Forum", href: routes.forum, icon: "💬" },
  { label: "Leaderboard", href: routes.leaderboard, icon: "🏆" },
];

export const headerSportPills = [
  { label: "NBA", href: `${routes.sports}?league=nba`, icon: "🏀" },
  { label: "NCAAB", href: `${routes.sports}?league=ncaab`, icon: "🏀" },
  { label: "NFL", href: `${routes.sports}?league=nfl`, icon: "🏈" },
  { label: "NHL", href: `${routes.sports}?league=nhl`, icon: "🏒" },
  { label: "MLB", href: `${routes.sports}?league=mlb`, icon: "⚾" },
  { label: "UFC", href: `${routes.sports}?league=ufc`, icon: "🥊" },
  { label: "MLS", href: `${routes.sports}?league=mls`, icon: "⚽" },
  { label: "WC", href: `${routes.sports}?league=wc`, icon: "🌍" },
];

export const leaguePills = headerSportPills;

export const nbaTeams = [
  "ATL", "BKN", "BOS", "CHA", "CHI", "CLE", "DAL", "DEN", "DET", "GSW",
  "HOU", "IND", "LAC", "LAL", "MEM", "MIA", "MIL", "MIN", "NOP", "NYK",
  "OKC", "ORL", "PHI", "PHX", "POR", "SAC", "SAS", "TOR", "UTA", "WAS",
];

export const myTeamLeagues = [
  { id: "nba", label: "NBA" },
  { id: "nhl", label: "NHL" },
  { id: "mlb", label: "MLB" },
  { id: "nfl", label: "NFL" },
  { id: "mls", label: "MLS" },
];

export const footerQuickLinks = [
  { label: "Sports Odds", href: routes.sports },
  { label: "NBA Standings", href: routes.standings },
  { label: "Best Sportsbooks", href: routes.sports },
  { label: "Bet Tracker", href: routes.tracker },
  { label: "Picks & Predictions", href: routes.picks },
  { label: "Betting Education", href: routes.learn },
  { label: "Responsible Gaming", href: routes.help },
  { label: "Privacy Policy", href: routes.help },
  { label: "Terms of Use", href: routes.help },
  { label: "Accessibility", href: routes.help },
  { label: "Contact Support", href: routes.help },
];
