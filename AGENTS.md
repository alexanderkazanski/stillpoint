# Stillpoint

Guided breathing trainer — Vite SPA (not TanStack Start). React 19 + Tailwind
v4 + React Router + optional Supabase.

## Map

- `src/lib/techniques.ts` — the 5 techniques: phase lists, cycle counts,
  setup tips. `Phase.scale` = orb scale at phase end (drives the animation).
- `src/lib/breath.ts` — `breathAt(t, elapsedMs, totalMs)` derives
  phase/cycle/countdown purely from elapsed time (no accumulated state —
  interval drift can't desync the guide).
- `src/lib/sessions.ts` — BreathSession records: localStorage always,
  Supabase `breath_sessions` when signed in; `loadSessions` merges remote +
  backfills unsynced locals.
- `src/lib/coaching.ts` — deterministic post-session coach (completion %,
  calm delta, streak, weekly volume).
- `src/lib/audio.ts` — WebAudio sine cues per phase; lazily created on
  gesture, toggleable.
- `src/lib/scenes.ts` + `components/SceneCanvas.tsx` — procedural canvas
  atmospheres (forest/ocean/night/meadow/ember) rendered behind the guide;
  `seed()` builds particles, `render()` draws each frame. `techniqueScene`
  maps defaults; user override persists in `stillpoint-scene` localStorage.
- `src/lib/auth.tsx` — Supabase email magic link; `supabaseConfigured=false`
  keeps everything in guest mode.
- `src/components/BreathGuide.tsx` — orb + SVG progress ring; orb scale is a
  CSS transition whose duration = phase seconds.
- `src/routes/` — Landing, Auth, Session (setup→running→done state machine),
  Home, History, Account; `components/Shell.tsx` = tab shell.
- `supabase/schema.sql` — paste into a new project's SQL editor to provision.

## Rules

- Keep all timing derived from elapsed wall time — never tick-counted
  counters, they drift.
- Sessions must save with zero backend (guest mode) — Supabase is strictly
  additive.
- New breathing techniques go in `techniques.ts` only; UI picks them up.
