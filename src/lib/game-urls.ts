const LOBBY_URL = "https://betmetrix.com/lobby";

/** Standard Pragmatic Play free-play demo embed */
export function buildPragmaticDemoUrl(gameSymbol: string): string {
  const params = new URLSearchParams({
    gameSymbol,
    websiteUrl: "https://demogamesfree.pragmaticplay.net",
    jurisdiction: "99",
    lobby_url: LOBBY_URL,
    lang: "EN",
    cur: "USD",
  });

  return `https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?${params.toString()}`;
}

/** Hacksaw Gaming staging demo launcher (official demo mode) */
export function buildHacksawDemoUrl(gameId: string): string {
  const params = new URLSearchParams({
    gameid: gameId,
    channel: "desktop",
    language: "en",
    partner: "stg",
    mode: "demo",
    token: "123",
  });

  return `https://static-stg.hacksawgaming.com/launcher/static-launcher.html?${params.toString()}`;
}

export function getGameEmbedUrl(
  provider: "pragmatic" | "hacksaw",
  gameKey: string,
): string {
  return provider === "pragmatic"
    ? buildPragmaticDemoUrl(gameKey)
    : buildHacksawDemoUrl(gameKey);
}
