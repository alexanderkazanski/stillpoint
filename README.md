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
- **Atmospheres**: procedural canvas scenes (Rainforest, Deep Water, Night
  Sky, First Light, Campfire) behind the guide — no image assets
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

Accounts + sync run on the shared StickAroundLife Supabase project — the app
owns `breath_sessions` (see `supabase/schema.sql`) and shares `auth.users` with
the journal app, so one login works on both. Without the env vars the app is
fully functional in guest mode (localStorage).

## Deploy

Static SPA on Vercel — `vite build` output `dist/`, SPA fallback rewrite to
`index.html` (see `vercel.json`).
