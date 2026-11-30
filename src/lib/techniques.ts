export type PhaseName = 'inhale' | 'hold' | 'exhale' | 'hold-empty'

export type Phase = {
  name: PhaseName
  label: string
  seconds: number
  scale: number // circle scale at the END of the phase (1 = fully expanded)
}

export type Technique = {
  id: string
  name: string
  tagline: string
  bestFor: string
  description: string
  cycles: number // recommended breaths per session
  phases: Phase[]
  color: string
  setup: string[] // coaching tips shown before the session
}

// A "cycle" = full pass through phases[].
export const techniques: Technique[] = [
  {
    id: 'box',
    name: 'Box Breathing',
    tagline: 'Four equal sides. Total control.',
    bestFor: 'Focus under pressure',
    description:
      'Used by Navy SEALs and athletes to steady the nervous system before high-stakes moments. Equal parts inhale, hold, exhale, hold — the rhythm gives a racing mind something solid to hold onto.',
    cycles: 8,
    color: '#3b7a72',
    phases: [
      { name: 'inhale', label: 'Breathe in', seconds: 4, scale: 1 },
      { name: 'hold', label: 'Hold', seconds: 4, scale: 1 },
      { name: 'exhale', label: 'Breathe out', seconds: 4, scale: 0.45 },
      { name: 'hold-empty', label: 'Hold', seconds: 4, scale: 0.45 },
    ],
    setup: [
      'Sit tall but relaxed — shoulders down, jaw soft.',
      'Breathe through your nose if you can; mouth is fine if not.',
      'If 4 counts feels strained, do the same pattern at 3 counts.',
    ],
  },
  {
    id: '478',
    name: '4-7-8',
    tagline: 'The natural tranquilizer.',
    bestFor: 'Falling asleep & winding down',
    description:
      'Popularized by Dr. Andrew Weil, the long hold and slow exhale push the body toward parasympathetic rest. It is the classic pre-sleep sequence — many people do not make it past a few rounds before yawning.',
    cycles: 4,
    color: '#4a6fa5',
    phases: [
      { name: 'inhale', label: 'Breathe in', seconds: 4, scale: 1 },
      { name: 'hold', label: 'Hold', seconds: 7, scale: 1 },
      { name: 'exhale', label: 'Breathe out', seconds: 8, scale: 0.45 },
    ],
    setup: [
      'Best done lying down or reclined — especially before bed.',
      'Rest your tongue lightly behind your upper front teeth.',
      'Lightheaded on the first try? Pause, breathe normally, restart shorter.',
    ],
  },
  {
    id: 'coherent',
    name: 'Coherent Breathing',
    tagline: 'The rhythm your heart loves.',
    bestFor: 'Stress resilience & recovery',
    description:
      'About 5.5 seconds in, 5.5 seconds out — roughly six breaths a minute. This is the "resonance" rate shown to maximize heart-rate variability, the marker most tied to calm, adaptable physiology.',
    cycles: 10,
    color: '#8a6fa8',
    phases: [
      { name: 'inhale', label: 'Breathe in', seconds: 5.5, scale: 1 },
      { name: 'exhale', label: 'Breathe out', seconds: 5.5, scale: 0.45 },
    ],
    setup: [
      'Smooth and quiet beats deep — imagine fogging a mirror gently.',
      'Let the belly move, not the chest. Hand on stomach helps.',
      'Two to five minutes is the sweet spot; longer is fine too.',
    ],
  },
  {
    id: 'sigh',
    name: 'Physiological Sigh',
    tagline: 'The fastest brake pedal you own.',
    bestFor: 'Acute stress — right now',
    description:
      'A double inhale followed by a long exhale — the pattern your body uses naturally when sobbing or sighing with relief. Stanford research found cyclic sighing reduces anxiety faster than mindfulness meditation of equal length.',
    cycles: 5,
    color: '#c2703e',
    phases: [
      { name: 'inhale', label: 'Inhale', seconds: 2, scale: 0.72 },
      { name: 'inhale', label: 'Sip more air', seconds: 1.2, scale: 1 },
      { name: 'exhale', label: 'Long slow release', seconds: 7, scale: 0.45 },
    ],
    setup: [
      'Two inhales through the nose — big, then a top-up sip.',
      'The exhale is the magic: long, slow, through the mouth.',
      'Great before a hard conversation, presentation, or tough moment.',
    ],
  },
  {
    id: 'belly',
    name: 'Belly Breathing',
    tagline: 'Where every practice starts.',
    bestFor: 'Beginners & everyday calm',
    description:
      'Diaphragmatic breathing — the foundation under every other technique. A long exhale (here, 6 vs 4) tells the vagus nerve to stand down. If you only ever learn one way to breathe, this is it.',
    cycles: 10,
    color: '#5d8a4f',
    phases: [
      { name: 'inhale', label: 'Breathe in', seconds: 4, scale: 1 },
      { name: 'exhale', label: 'Breathe out', seconds: 6, scale: 0.45 },
    ],
    setup: [
      'Hand on your belly — it should rise on the inhale, not your chest.',
      'Exhale like a slow leak, not a sigh of effort.',
      'Notice your shoulders. They should not move at all.',
    ],
  },
]

export function techniqueById(id: string | undefined): Technique | undefined {
  return techniques.find((t) => t.id === id)
}

export function cycleSeconds(t: Technique): number {
  return t.phases.reduce((s, p) => s + p.seconds, 0)
}

export function sessionSeconds(t: Technique): number {
  return Math.round(cycleSeconds(t) * t.cycles)
}
