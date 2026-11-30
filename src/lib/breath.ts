import type { Technique, Phase } from './techniques'

// Deterministic phase lookup from elapsed ms — robust to interval drift
// because state is derived, not accumulated.

export type BreathState = {
  cycle: number // 1-based
  phase: Phase
  phaseIndex: number
  phaseLeft: number // seconds left in this phase
  totalLeft: number // seconds left in session
  elapsed: number // seconds in session
  done: boolean
}

export function breathAt(t: Technique, elapsedMs: number, totalMs: number): BreathState {
  const cycleMs = t.phases.reduce((s, p) => s + p.seconds, 0) * 1000
  const done = elapsedMs >= totalMs
  const clamped = Math.min(elapsedMs, totalMs - 1)
  const cycle = Math.floor(clamped / cycleMs) + 1
  let inCycle = clamped % cycleMs
  let phaseIndex = 0
  while (inCycle >= t.phases[phaseIndex].seconds * 1000) {
    inCycle -= t.phases[phaseIndex].seconds * 1000
    phaseIndex++
  }
  const phase = t.phases[phaseIndex]
  return {
    cycle,
    phase,
    phaseIndex,
    phaseLeft: Math.max(0, phase.seconds - inCycle / 1000),
    totalLeft: Math.max(0, (totalMs - elapsedMs) / 1000),
    elapsed: elapsedMs / 1000,
    done,
  }
}
