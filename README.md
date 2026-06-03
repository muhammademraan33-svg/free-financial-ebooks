# Conversion-Focused Email Signup Page

A single-page Next.js subscription landing page built for high conversion and Vercel deployment.

## Features

- Form above the fold on mobile and desktop
- Distraction-free layout (no nav clutter)
- Ebook showcase with your PNG cover mock-ups (transparent background)
- Native form or ESP iframe embed via environment variables
- Centralized copy in `src/content/site.ts`
- Style handoff in [`docs/STYLE-NOTES.md`](docs/STYLE-NOTES.md)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize content & brand

1. Edit **`src/content/site.ts`** — headlines, bullets, ebook titles, URLs
2. Match colors in **`src/app/globals.css`** (`@theme`) to your live site
3. Change fonts in **`src/app/layout.tsx`** if needed (Google Fonts)

## Ebook cover images

Images are configured in `src/content/site.ts` and live in `public/ebooks/`:

```
public/ebooks/superannuation-made-simple.png
public/ebooks/grow-your-wealth.png
public/ebooks/tax-saving-strategies.png
public/ebooks/estate-planning-essentials.png
```

Recommended size: **~480×660px** PNG with transparent background.

## Email form integration

Copy `.env.example` to `.env.local`:

**Option A — Embed (Mailchimp, ConvertKit, etc.)**

```env
NEXT_PUBLIC_FORM_EMBED_URL=https://your-esp-embed-url
```

**Option B — Native POST**

```env
NEXT_PUBLIC_FORM_ACTION_URL=https://formspree.io/f/xxxxx
```

Leave both empty for a demo success state during design review.

## Deploy on Vercel

1. Push this folder to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Project Settings → Environment Variables
4. Deploy (default Next.js settings work)

Or use the CLI:

```bash
npx vercel
```

## Missing attachment?

The contest brief references written content and your existing site URL in an attachment. Those were not in the workspace when this was generated. Paste your real copy into `src/content/site.ts` and share your site link so colors/fonts can be matched exactly.

## Project structure

```
src/
  app/           # Layout, page, global styles
  components/    # Header, hero, form, ebooks, footer
  content/       # All marketing copy & brand tokens
docs/
  STYLE-NOTES.md # Design spec for developers
  form-snippet.html
public/ebooks/   # Cover images
```
