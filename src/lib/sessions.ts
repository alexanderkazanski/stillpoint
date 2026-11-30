import { supabase } from './supabase'

export type BreathSession = {
  id: string
  techniqueId: string
  cycles: number
  targetCycles: number
  seconds: number
  calmBefore?: number
  calmAfter?: number
  completed: boolean
  createdAt: string // ISO
}

const KEY = 'breath-sessions'

export function readLocalSessions(): BreathSession[] {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as BreathSession[]) : []
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

function writeLocalSessions(list: BreathSession[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* storage full/blocked — session still exists in memory */
  }
}

export async function saveSession(s: BreathSession): Promise<void> {
  writeLocalSessions([s, ...readLocalSessions()])
  if (!supabase) return
  const { data: u } = await supabase.auth.getUser()
  if (!u.user) return
  const { error } = await supabase.from('breath_sessions').insert({
    id: s.id,
    technique: s.techniqueId,
    cycles: s.cycles,
    target_cycles: s.targetCycles,
    seconds: s.seconds,
    calm_before: s.calmBefore ?? null,
    calm_after: s.calmAfter ?? null,
    completed: s.completed,
  })
  if (error) console.error('Could not sync session', error.message)
}

type SessionRow = {
  id: string
  technique: string
  cycles: number
  target_cycles: number
  seconds: number
  calm_before: number | null
  calm_after: number | null
  completed: boolean
  created_at: string
}

// Merge local + remote (remote wins on id collision); push any locals the
// server has never seen, e.g. sessions recorded while signed out.
export async function loadSessions(): Promise<BreathSession[]> {
  const local = readLocalSessions()
  if (!supabase) return local
  const { data: u } = await supabase.auth.getUser()
  if (!u.user) return local
  const { data, error } = await supabase
    .from('breath_sessions')
    .select('id,technique,cycles,target_cycles,seconds,calm_before,calm_after,completed,created_at')
    .order('created_at', { ascending: false })
  if (error) {
    console.error('Could not load sessions', error.message)
    return local
  }
  const remote = (data as SessionRow[]).map((r) => ({
    id: r.id,
    techniqueId: r.technique,
    cycles: r.cycles,
    targetCycles: r.target_cycles,
    seconds: r.seconds,
    calmBefore: r.calm_before ?? undefined,
    calmAfter: r.calm_after ?? undefined,
    completed: r.completed,
    createdAt: r.created_at,
  }))
  const seen = new Set(remote.map((r) => r.id))
  const unsynced = local.filter((l) => !seen.has(l.id))
  for (const s of unsynced) {
    void supabase
      .from('breath_sessions')
      .insert({
        id: s.id,
        technique: s.techniqueId,
        cycles: s.cycles,
        target_cycles: s.targetCycles,
        seconds: s.seconds,
        calm_before: s.calmBefore ?? null,
        calm_after: s.calmAfter ?? null,
        completed: s.completed,
      })
      .then(({ error }) => {
        if (error) console.error('Could not backfill session', error.message)
      })
  }
  const merged = [...remote, ...unsynced]
  merged.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  writeLocalSessions(merged)
  return merged
}
