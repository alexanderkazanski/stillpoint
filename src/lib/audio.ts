// Soft phase-transition cues with the Web Audio API — no audio files needed.
// Created lazily on the first user gesture (autoplay policy).

let ctx: AudioContext | null = null
let enabled = true

function audio(): AudioContext | null {
  if (!enabled) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

export function setCuesEnabled(on: boolean) {
  enabled = on
}

export function cuesEnabled() {
  return enabled
}

export function cuePhase(name: 'inhale' | 'hold' | 'exhale' | 'hold-empty') {
  const c = audio()
  if (!c) return
  const osc = c.createOscillator()
  const gain = c.createGain()
  const freq = name === 'inhale' ? 520 : name === 'exhale' ? 340 : 440
  osc.type = 'sine'
  osc.frequency.value = freq
  const t = c.currentTime
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(0.06, t + 0.04)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
  osc.connect(gain).connect(c.destination)
  osc.start(t)
  osc.stop(t + 0.65)
}

export function cueDone() {
  const c = audio()
  if (!c) return
  ;[440, 550, 660].forEach((freq, i) => {
    const osc = c.createOscillator()
    const gain = c.createGain()
    const t = c.currentTime + i * 0.18
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.05, t + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7)
    osc.connect(gain).connect(c.destination)
    osc.start(t)
    osc.stop(t + 0.75)
  })
}
