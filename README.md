# Neat & Tidy — Cleaning Business Website

A single-page marketing site for a local cleaning business, built with Next.js, Tailwind CSS, and Formspree for booking requests.

## Features

- Landing page with hero, services, how-it-works, and trust sections
- Before/after comparison sliders (drag to reveal)
- Booking form with email notifications via Formspree
- Responsive layout with mobile navigation
- Design tokens from Stitch: Montserrat + Inter, blue/navy/yellow palette

## Getting started

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Formspree form ID
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Formspree setup

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form and copy the form ID (the part after `/f/` in the endpoint URL)
3. Add to `.env.local`:

```
NEXT_PUBLIC_FORMSPREE_FORM_ID=xxxxxxxx
```

4. Restart the dev server. Submissions will email the address linked to your Formspree account.

## Customize content

Edit [`src/lib/site.ts`](src/lib/site.ts) for business name, phone, email, service area, copy, and navigation links.

## Replace photos

| Path | Purpose |
|------|---------|
| `public/hero.jpg` | Hero background |
| `public/services/*.jpg` | Service cards |
| `public/before-after/*-before.jpg` | Before slider image |
| `public/before-after/*-after.jpg` | After slider image |

Use matching dimensions for before/after pairs (e.g. 800×600) for the best slider experience.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variable: `NEXT_PUBLIC_FORMSPREE_FORM_ID`
4. Deploy

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production build locally
