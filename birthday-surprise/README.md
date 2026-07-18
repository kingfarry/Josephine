# A Birthday Surprise, Just for Her 💛

A private, romantic birthday website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Golden-and-rose candlelit aesthetic, animated hearts/petals/sparkles, a typewriter birthday message, a photo gallery, an interactive wax-seal love letter, and a blow-out birthday candle with confetti.

## 1. Before you do anything: personalize it

Almost everything you'll want to change lives in **one file**:

```
src/lib/site-config.ts
```

Open it and search for `EDIT ME` — every editable block is labeled. At minimum, you'll want to set:

| What | Constant | Notes |
|---|---|---|
| Her name | `HER_NAME` | Already set to "Josephine" |
| Your name / sign-off | `YOUR_NAME` | Currently a placeholder ("Me") — set this |
| Photos | `GALLERY_PHOTOS` array + files in `public/images/` | Placeholder SVGs ship by default — see step 2 |
| Love letter text | `LOVE_LETTER` | Fully placeholder copy — personalize this, it's the most important part |
| Background music | `BACKGROUND_MUSIC_SRC` | Already set — plays on first tap/click, no button, see step 3 |

Every piece of on-page copy is placeholder text written to be genuinely usable as-is, but it will mean much more coming from your actual memories together.

## 2. Add real photos

The gallery ships with 6 elegant gold-lit SVG placeholders so the site works immediately. To use real photos:

1. Drop your images into `public/images/` (JPG, PNG, or WebP all work)
2. Update the `src` paths in the `GALLERY_PHOTOS` array in `src/lib/site-config.ts`
3. Photos are responsive automatically (Next.js `<Image>` handles sizing/optimization) — no other changes needed

## 3. Background music

A track is already in place at `public/audio/love-song.mp3`, wired up via `BACKGROUND_MUSIC_SRC` in `site-config.ts`. There's no toggle button — it starts automatically on her **first tap, click, or scroll** anywhere on the page.

This is intentional, not a limitation: browsers block audio-with-sound from autoplaying the instant a page loads, full stop, regardless of framework or code — there's no reliable workaround for that. Listening for her first interaction is the closest thing to "it just plays" that actually works, and in practice it's nearly invisible since she'll interact with the page within a second or two of opening it anyway.

To swap the track, replace `public/audio/love-song.mp3` with a different file of the same name, or point `BACKGROUND_MUSIC_SRC` at a new filename. Make sure you have the rights to use whatever track you choose — a royalty-free/licensed instrumental, or a song you've purchased/licensed for personal use, is the safe choice for something you might share.

## 4. Run it locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 5. Deploy to Vercel

**Option A — Vercel CLI (fastest):**
```bash
npm install -g vercel
vercel
```
Follow the prompts. Running `vercel` again after your first deploy will push updates; `vercel --prod` promotes straight to production.

**Option B — GitHub + Vercel dashboard:**
1. Push this project to a new GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Vercel auto-detects Next.js — no configuration needed, just click Deploy

Either way, you'll get a live URL in about a minute.

### Keep it private

The site ships with `robots: { index: false }` in `src/app/layout.tsx`, so search engines won't index it. That keeps it out of Google, but **the URL itself is still publicly reachable if someone has it** — Vercel doesn't password-protect a page by default. If you want extra privacy:
- Vercel Pro/Team plans support [password-protected deployments](https://vercel.com/docs/deployment-protection) at the platform level
- Or simply don't share the URL anywhere public — send it directly to her

## 6. A few honest notes on the built-in features

- **Background music**: starts on her first tap/click/scroll, not on page load — that's a hard browser rule (autoplaying audio with sound is blocked everywhere), not something this code can override. If you test it yourself and don't hear anything immediately, click or scroll once; it'll start right away and keep looping quietly after that.
- **Microphone candle-blow**: uses the Web Audio API to detect a sustained "blow" sound. This requires the browser's microphone permission and **only works over HTTPS** (which Vercel gives you automatically) — it will not work on `http://localhost` in some browsers unless you're on `localhost` specifically (which is treated as a secure context). If the mic is denied or unsupported, there's always a "click to blow out" fallback button — nothing is ever blocked behind the mic.
- **Cursor trail**: automatically disables itself on touch-only devices (no mouse to trail) and respects `prefers-reduced-motion`.
- **Confetti / animations**: all decorative motion respects `prefers-reduced-motion` at the OS/browser level.

## Project structure

```
src/
  app/
    layout.tsx        — fonts, SEO metadata, global providers
    page.tsx           — assembles all sections in order
    globals.css         — base styles, scrollbar, reduced-motion handling
  components/
    AmbientFloaters.tsx  — floating hearts/sparkles
    RosePetals.tsx        — falling rose petals
    CursorTrail.tsx        — golden glitter cursor trail
    MusicToggle.tsx          — auto-starts background music on first interaction, no UI
    TypewriterHero.tsx        — animated birthday headline + hidden hover message
    PhotoGallery.tsx            — photo grid
    LoveLetter.tsx                — wax-seal interactive letter
    WishCandle.tsx                 — blow-out candle + Make a Wish confetti
  lib/
    site-config.ts       — ALL editable copy, name, photos, letter (start here)
  types/
    index.ts               — shared TypeScript types
```

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- [Framer Motion](https://www.framer.com/motion/) for animations
- [canvas-confetti](https://github.com/catdad/canvas-confetti) for the wish button
- [lucide-react](https://lucide.dev/) for icons
- Self-hosted [Fontsource](https://fontsource.org/) fonts (Cormorant Garamond + Inter) — no external font requests

---

Made with care, for someone worth the effort. 💛
