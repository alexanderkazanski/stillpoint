import type { BreathSession } from './sessions'
import { techniqueById } from './techniques'

export function totalSeconds(list: BreathSession[]): number {
  return list.reduce((s, x) => s + x.seconds, 0)
}

export function totalBreaths(list: BreathSession[]): number {
  return list.reduce((s, x) => s + x.cycles, 0)
}

export function streakDays(list: BreathSession[], today = new Date()): number {
  const days = new Set(list.map((s) => s.createdAt.slice(0, 10)))
  const d = new Date(today)
  const key = (x: Date) => x.toISOString().slice(0, 10)
  let streak = 0
  if (!days.has(key(d))) d.setDate(d.getDate() - 1) // today not done yet — count from yesterday
  while (days.has(key(d))) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

export function techniqueCounts(list: BreathSession[]): { id: string; name: string; n: number }[] {
  const map = new Map<string, number>()
  for (const s of list) map.set(s.techniqueId, (map.get(s.techniqueId) ?? 0) + 1)
  return [...map.entries()]
    .map(([id, n]) => ({ id, name: techniqueById(id)?.name ?? id, n }))
    .sort((a, b) => b.n - a.n)
}
