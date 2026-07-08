# Kroger Promo Pulse

A polished Next.js dashboard for exploring public-web themes around Kroger pricing, promotions, coupons, fuel rewards, and shopper trust.

## What It Shows

- Executive TL;DR for leadership
- Major customer problem themes
- Pricing and promotion recommendations
- Sentiment overview and sentiment over time
- Top sources
- Theme detail cards with source-linked evidence
- Evidence explorer with filters
- References section

## Data Note

This project uses curated public-web and Reddit/forum-informed evidence only. It does not use internal Kroger data, private customer data, live scraping, or production APIs.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Vercel

Import this repository into Vercel as a Next.js project.

Default settings are sufficient:

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: default

No environment variables are required.
