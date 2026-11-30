# Stillpoint

A guided breathing trainer. Five evidence-backed techniques, paced in real
time, with coaching after every session. A StickAroundLife app.

## Stack

Vite + React 19 + TypeScript + Tailwind v4 + React Router. Optional Supabase
backend for accounts + cross-device session sync (magic-link auth).

## Features

- **5 techniques**: Box (4-4-4-4), 4-7-8, Coherent (5.5-5.5), Physiological
  Sigh (double-inhale + long exhale), Belly/Diaphragmatic (4-6)
- **Guided sessions**: animated orb with per-phase pacing, optional WebAudio
  tone cues, breath counter, progress ring
- **Coaching**: rule-based post-session advice from completion %, calm
  before/after ratings, streak, and weekly volume — no AI dependency
- **Recording**: every session saves locally and syncs to Supabase when signed
  in (guest sessions backfill on first sign-in)
- **History**: streaks, total breaths/minutes, per-technique breakdown

## Develop

```sh
bun install
bun run dev
```

## Verify

`bun run build` (tsc + vite build) · `bun run lint` (oxlint)

## Supabase (optional)

The app is fully functional without it (guest mode, localStorage). To enable
accounts + sync: create a Supabase project, run `supabase/schema.sql` in its
SQL editor, enable email auth, and set `VITE_SUPABASE_URL` +
`VITE_SUPABASE_PUBLISHABLE_KEY` (see `.env.example`).

## Deploy

Static SPA on Vercel — `vite build` output `dist/`, SPA fallback rewrite to
`index.html` (see `vercel.json`).
