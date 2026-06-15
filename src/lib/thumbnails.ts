import type { Game } from "@/lib/types";

const PRAGMATIC_CDN = "https://blackstone-hk1.ppgames.net/gs2c/lobby/icons";

/** Portrait promo art — Stake-style square crop source */
export function getPragmaticThumbnail(gameKey: string): string {
  return `${PRAGMATIC_CDN}/${gameKey}/${gameKey}_narrow.jpg`;
}

/** Slug aliases for casinos.com thumbnail keys */
const HACKSAW_SLUG_ALIASES: Record<string, string> = {
  "chaos-crew-2": "chaos-crew-ii",
};

const HACKSAW_THUMBNAILS: Record<string, string> = {
  "wanted-dead-or-a-wild":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/154056/7365765a4e.jpeg",
  "chaos-crew":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/153973/8197057414.jpeg",
  "chaos-crew-ii":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/185956/9069d99541.jpeg",
  "hand-of-anubis":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/160449/73a6799b4f.jpeg",
  "stack-em":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/239843/35211ceab2.webp",
  "le-bandit":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/182437/338d608cb0.jpeg",
  "rip-city":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/158446/27068b0e96.jpeg",
  "gladiator-legends":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/239663/bfd435598f.webp",
  "dork-unit":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/146389/6339e83fb6.jpeg",
  "itero":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/205947/c8d04a537d.webp",
  "stormforged":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/164687/950ca9bf58.jpeg",
  "cubes-2":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/259822/433738b673.png",
  "duel-at-dawn":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/223962/ef79511cf8.jpeg",
  "le-pharaoh":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/219357/84cc2f80ea.jpeg",
  "le-viking":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/228369/17de85c092.jpeg",
  "ze-zeus":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/211623/43ca4f7ecf.jpeg",
  "beam-boys":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/197677/2339c2095a.jpeg",
  "slayers-inc":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/209563/9e36f1d29d.jpeg",
  "xmas-drop":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/192184/2da92e2948.jpeg",
  "dark-summoning":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/193025/201ae307ed.jpeg",
  "rotten":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/161584/8dee454e53.jpeg",
  "pug-life":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/153396/b892f7205c.jpeg",
  "magic-piggy":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/162188/14cab5fc5a.jpeg",
  "benny-the-beer":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/186697/c063241f56.jpeg",
  "fist-of-destruction":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/200425/8100e280ec.jpeg",
  "pickle-bandits":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/213518/23622a341e.jpeg",
  "cloud-princess":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/220801/1305764671.jpeg",
  "octo-attack":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/217583/ed5e3c4c12.jpeg",
  "hounds-of-hell":
    "https://www.casinos.com/cdn-cgi/image/f=webp,q=92,g=auto,w=400,h=400/https://objects.kaxmedia.com/auto/o/230949/8fc0927301.jpeg",
};

export function getGameThumbnail(game: Game): string {
  if (game.provider === "pragmatic") {
    return getPragmaticThumbnail(game.gameKey);
  }
  const thumbSlug = HACKSAW_SLUG_ALIASES[game.slug] ?? game.slug;
  return HACKSAW_THUMBNAILS[thumbSlug] ?? HACKSAW_THUMBNAILS["wanted-dead-or-a-wild"];
}
