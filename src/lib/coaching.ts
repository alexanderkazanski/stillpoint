import type { Technique } from './techniques'

// Rule-based coaching. Deterministic, honest, no AI dependency — the advice
// keys off what actually happened in the session.

export type Coaching = {
  headline: string
  lines: string[]
}

export function coachSession(
  t: Technique,
  opts: {
    cycles: number
    targetCycles: number
    calmBefore?: number
    calmAfter?: number
    recentCount: number // sessions in the last 7 days
    streak: number
  },
): Coaching {
  const { cycles, targetCycles, calmBefore, calmAfter, recentCount, streak } = opts
  const pct = cycles / Math.max(targetCycles, 1)
  const lines: string[] = []

  if (calmBefore !== undefined && calmAfter !== undefined) {
    const delta = calmAfter - calmBefore
    if (delta >= 2) lines.push('A big shift for one session — that is the technique doing its job.')
    else if (delta === 1) lines.push('Measurable calm from one session. That compounds fast.')
    else if (delta === 0)
      lines.push(
        'No big shift this time — completely normal. The benefit is cumulative, not per-session.',
      )
    else
      lines.push(
        'Feeling worse after breathing work usually means trying too hard. Next time, breathe smaller and slower than feels useful.',
      )
  }

  if (pct < 1)
    lines.push(
      `You stopped ${targetCycles - cycles} cycle${targetCycles - cycles === 1 ? '' : 's'} early. A shorter target counts too — finishing beats forcing.`,
    )
  else if (t.id === '478' && streak >= 3)
    lines.push('You have the rhythm down. Try it lying in bed — that is where 4-7-8 really shines.')
  else if (t.id === 'coherent' && streak >= 3)
    lines.push('Ready to stretch to 5 minutes? Resonance benefits scale with time.')
  else if (t.id === 'sigh')
    lines.push('Remember this one mid-day — 30 seconds before a hard moment is its best habitat.')

  if (streak >= 3)
    lines.push(`${streak} days in a row. Consistency is the whole game — the nervous system learns by repetition, not intensity.`)
  else if (recentCount >= 3)
    lines.push('Several sessions this week — you are building a real practice.')

  if (lines.length === 0)
    lines.push('Logged. The best breathing practice is the one you will actually do tomorrow.')

  const headline =
    pct < 1
      ? 'Partial session — still counts'
      : calmBefore !== undefined && calmAfter !== undefined && calmAfter > calmBefore
        ? 'Real shift in one session'
        : 'Session complete'

  return { headline, lines }
}
