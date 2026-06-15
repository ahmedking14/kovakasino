export const routes = {
  home: "/",
  lobby: "/lobby",
  popular: "/popular",
  promotions: "/promotions",
  fantasy: "/fantasy",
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
  chat: "/chat",
  privacy: "/privacy",
  terms: "/terms",
  accessibility: "/accessibility",
  contact: "/contact",
  responsible: "/responsible-gaming",
} as const;

export const cousinSiteUrl = "https://betmetrics.ca";

export const youNav = [{ label: "My Profile", href: routes.profile, icon: "👤" }];

export const trendingNav = [
  { label: "Fantasy", href: routes.fantasy, icon: "🏆" },
  { label: "Casino", href: routes.lobby, icon: "🎰" },
  { label: "Popular", href: routes.popular, icon: "🔥" },
  { label: "Picks", href: routes.picks, icon: "🎯" },
  { label: "Streaks", href: routes.streaks, icon: "🔥" },
  { label: "Futures", href: routes.futures, icon: "📊" },
  { label: "Predict", href: routes.predict, icon: "🔮" },
];

export const casinoNav = [
  { label: "Bonuses", href: routes.bonuses, icon: "🎁" },
  { label: "Lottery", href: routes.lottery, icon: "🎟️" },
  { label: "Table Games", href: routes.tableGames, icon: "🃏" },
  { label: "Crash", href: routes.crash, icon: "📈" },
  { label: "Pragmatic", href: routes.pragmatic, icon: "⚡" },
  { label: "Hacksaw", href: routes.hacksaw, icon: "💀" },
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
  { label: "Live Chat", href: routes.chat, icon: "🗨️" },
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

export const categoryTiles = [
  { label: "Casino", href: routes.lobby, emoji: "🎰", gradient: "from-[#2a0a12]/80 to-surface-card" },
  { label: "Sports", href: routes.sports, emoji: "🏈", gradient: "from-[#1a2438]/80 to-surface-card", badge: "Live" },
  { label: "Crash", href: routes.crash, emoji: "📈", gradient: "from-[#7c1d3a]/40 to-surface-card" },
  { label: "Picks", href: routes.picks, emoji: "🎯", gradient: "from-[#2a0a12]/60 to-surface-card" },
  { label: "VIP", href: routes.vip, emoji: "👑", gradient: "from-[#d4af37]/20 to-surface-card" },
];

export const toolCards = [
  { label: "Calendar", href: routes.calendar, emoji: "📅", desc: "Upcoming games & demo draws", color: "from-blue-900/30" },
  { label: "Tracker", href: routes.tracker, emoji: "📈", desc: "Log demo bets & ROI", color: "from-green-900/30" },
  { label: "Learn", href: routes.learn, emoji: "📚", desc: "Betting basics & strategy", color: "from-purple-900/30" },
  { label: "Blog", href: routes.blog, emoji: "✍️", desc: "News, picks & analysis", color: "from-orange-900/30" },
  { label: "Standings", href: routes.standings, emoji: "🏀", desc: "League tables & records", color: "from-red-900/30" },
  { label: "Forum", href: routes.forum, emoji: "💬", desc: "Community threads", color: "from-cyan-900/30" },
];

export const footerQuickLinks = [
  { label: "Sports Odds", href: routes.sports },
  { label: "NBA Standings", href: routes.standings },
  { label: "Popular Slots", href: routes.popular },
  { label: "Bet Tracker", href: routes.tracker },
  { label: "Picks & Predictions", href: routes.picks },
  { label: "Betting Education", href: routes.learn },
  { label: "Responsible Gaming", href: routes.responsible },
  { label: "Privacy Policy", href: routes.privacy },
  { label: "Terms of Use", href: routes.terms },
  { label: "Accessibility", href: routes.accessibility },
  { label: "Contact Support", href: routes.contact },
];
