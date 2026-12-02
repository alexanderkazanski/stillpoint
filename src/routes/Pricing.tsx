import { Link } from 'react-router-dom'
import { Wind, Check, Sparkles, ShieldCheck, AudioLines, LineChart, Layers, SlidersHorizontal } from 'lucide-react'
import { STRIPE_LINKS, paymentsReady } from '../lib/payments'

const PRO_FEATURES = [
  { icon: Layers, t: 'Every technique, every scene', d: 'All five breathing methods plus every procedural atmosphere — forest, ocean, night, meadow, ember — and everything new.' },
  { icon: SlidersHorizontal, t: 'Custom breath patterns', d: 'Build your own inhale–hold–exhale cycles. Box breathing is a starting point, not a ceiling.' },
  { icon: AudioLines, t: 'Full audio cueing', d: 'Phase cues tuned per technique so you can close your eyes and let the tones lead.' },
  { icon: LineChart, t: 'Deeper session insight', d: 'Long-range streaks, weekly volume, calm trends — the picture of a real practice, not one-off stats.' },
]

const FAQ = [
  { q: 'Does the free version stay free?', a: 'Yes — the five core techniques, sessions, history, and coaching stay free forever. Pro adds range and depth.' },
  { q: 'Can I cancel anytime?', a: 'One click in your Stripe receipt. No emails to send, no chat to win.' },
  { q: 'What is the Life Pass?', a: 'One subscription that unlocks Pro in every Stick Around Life app — Stillpoint, Drift, Attention Gate, Still Waters, and future releases.' },
]

export function Pricing() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <header className="relative max-w-5xl mx-auto px-5 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <Wind size={20} className="text-breath" />
            <span className="display text-lg">Stillpoint</span>
          </Link>
          <Link to="/app" className="text-sm font-medium text-mist hover:text-ink">
            Open app →
          </Link>
        </header>
        <div className="relative max-w-5xl mx-auto px-5 pt-14 pb-16 text-center">
          <p className="eyebrow mb-4">Stillpoint Pro</p>
          <h1 className="display text-4xl sm:text-6xl leading-tight mb-5">
            Your breath is free.
            <br />
            Mastery isn't.
          </h1>
          <p className="text-mist max-w-xl mx-auto text-lg">
            The full practice stays free. Pro adds every technique, custom
            patterns, and the long view of your progress.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 py-14">
        <div className="grid sm:grid-cols-3 gap-4 items-stretch">
          <div className="card p-6 flex flex-col">
            <p className="eyebrow mb-2" style={{ color: 'var(--color-mist)' }}>Free</p>
            <p className="display text-4xl mb-4">$0</p>
            <ul className="space-y-2.5 text-sm text-mist flex-1">
              {['5 guided techniques', 'Session history + streaks', 'Post-session coaching', 'Audio cues', 'Works fully as a guest'].map((f) => (
                <li key={f} className="flex gap-2"><Check size={16} className="text-mist shrink-0 mt-0.5" />{f}</li>
              ))}
            </ul>
            <Link to="/app" className="btn-ghost justify-center mt-6">Keep it free</Link>
          </div>

          <div className="card p-6 flex flex-col relative" style={{ borderColor: 'var(--color-breath)' }}>
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[0.65rem] font-bold tracking-widest uppercase px-3 py-1 rounded-full" style={{ background: 'var(--color-breath)', color: '#fff' }}>
              Most popular
            </span>
            <p className="eyebrow mb-2">Stillpoint Pro</p>
            <p className="display text-4xl mb-1">$3.99<span className="text-lg text-mist">/mo</span></p>
            <p className="text-mist text-xs mb-4">or $29/year — two months free</p>
            <ul className="space-y-2.5 text-sm flex-1">
              {['Everything in Free', 'Custom breath patterns', 'Every scene + new releases', 'Long-range calm trends', 'New techniques included'].map((f) => (
                <li key={f} className="flex gap-2"><Check size={16} className="text-breath shrink-0 mt-0.5" />{f}</li>
              ))}
            </ul>
            <a href={STRIPE_LINKS.pro} target="_blank" rel="noreferrer" className="btn-primary justify-center mt-6" style={{ opacity: paymentsReady ? 1 : 0.6 }}>
              Go Pro
            </a>
            <a href={STRIPE_LINKS.proAnnual} target="_blank" rel="noreferrer" className="text-center text-xs text-mist mt-3 hover:text-ink" style={{ opacity: paymentsReady ? 1 : 0.6 }}>
              or get the annual plan →
            </a>
          </div>

          <div className="card p-6 flex flex-col">
            <p className="eyebrow mb-2" style={{ color: 'var(--color-mist)' }}>Life Pass</p>
            <p className="display text-4xl mb-1">$7.99<span className="text-lg text-mist">/mo</span></p>
            <p className="text-mist text-xs mb-4">or $59/year</p>
            <ul className="space-y-2.5 text-sm text-mist flex-1">
              {['Stillpoint Pro, included', 'Drift Pro — sleep soundscapes', 'Attention Gate Pro — pings', 'Still Waters supporter', 'Every future app, Pro on day one'].map((f) => (
                <li key={f} className="flex gap-2"><Sparkles size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--color-breath)' }} />{f}</li>
              ))}
            </ul>
            <a href={STRIPE_LINKS.pass} target="_blank" rel="noreferrer" className="btn-ghost justify-center mt-6" style={{ opacity: paymentsReady ? 1 : 0.6 }}>
              Get the Pass
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-mist mt-6 flex items-center justify-center gap-1.5">
          <ShieldCheck size={14} /> Secure checkout via Stripe · cancel anytime · no card stored here
        </p>
        {!paymentsReady && (
          <p className="text-center text-xs mt-2 text-breath">
            Checkout links go live shortly — check back in a day or keep breathing free.
          </p>
        )}
      </section>

      <section className="max-w-5xl mx-auto px-5 pb-14">
        <p className="eyebrow mb-2">What Pro unlocks</p>
        <h2 className="display text-3xl mb-8">A deeper practice</h2>
        <div className="card p-8 grid sm:grid-cols-2 gap-6">
          {PRO_FEATURES.map(({ icon: FIcon, t, d }) => (
            <div key={t} className="flex gap-4">
              <FIcon size={22} className="text-breath shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold mb-1">{t}</h3>
                <p className="text-sm text-mist leading-relaxed">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 pb-20">
        <p className="eyebrow mb-2">Fair questions</p>
        <h2 className="display text-3xl mb-8">Before you decide</h2>
        <div className="space-y-4">
          {FAQ.map(({ q, a }) => (
            <div key={q} className="card p-5">
              <h3 className="font-semibold mb-1.5">{q}</h3>
              <p className="text-sm text-mist leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-mist text-sm mt-10">
          A quarter of what the big breathwork apps charge — Breathwrk is $9/mo, Othership $12.99–17.99/mo.
        </p>
      </section>
    </div>
  )
}
