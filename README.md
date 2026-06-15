# BetMetrix

Classical cinematic demo casino — 59+ Pragmatic Play & Hacksaw Gaming slots, full sports hub, and 33 interactive pages.

## Features

- **Cinematic classical casino UI** — gold shimmer, wavy motion backgrounds, real hero photography
- **33 unique routes** — every nav button, footer link, and CTA lands on a dedicated page
- **59 demo slots** — official Pragmatic + Hacksaw embeds with real game thumbnails
- **Full interactivity** — auth modals, chat, bet tracker, picks, streaks, crash demo, VIP tiers
- **Production-ready** — passes `npm run build` and `npm run lint`

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production deploy

```bash
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to your production URL for correct Open Graph metadata (e.g. `https://your-domain.com`).

Deploy to [Vercel](https://vercel.com) with zero config — Next.js 16 App Router.

## Routes

| Section | Pages |
|---------|-------|
| Casino | `/lobby`, `/popular`, `/bonuses`, `/lottery`, `/table-games`, `/crash`, `/providers/*`, `/play/[slug]` |
| Sports | `/sports`, `/picks`, `/futures`, `/standings`, `/fantasy` |
| Community | `/forum`, `/chat`, `/leaderboard`, `/predict` |
| Tools | `/tools/calendar`, `/tools/tracker`, `/learn`, `/blog` |
| Account | `/profile`, `/vip`, `/promotions` |
| Legal | `/privacy`, `/terms`, `/accessibility`, `/contact`, `/responsible-gaming`, `/help` |

## Disclaimer

Demo-only. No real money. 18+ only.
