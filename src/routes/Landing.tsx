import { Link } from 'react-router-dom'
import { Wind, ArrowRight, Timer, TrendingUp, Lock, Volume2 } from 'lucide-react'
import { techniques } from '../lib/techniques'

export function Landing() {
  return (
    <div className="min-h-screen">
      {/* nav */}
      <header className="flex items-center justify-between px-5 sm:px-8 py-5 max-w-5xl mx-auto">
        <div className="flex items-center gap-2 font-semibold">
          <Wind size={20} className="text-breath" />
          <span className="display text-lg">Stillpoint</span>
        </div>
        <Link to="/app" className="btn-ghost !py-2 !px-4 text-sm">
          Open the app
        </Link>
      </header>

      {/* hero */}
      <section className="px-5 sm:px-8 pt-10 pb-16 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="eyebrow">A breathing trainer, not a meditation app</span>
          <h1 className="display text-4xl sm:text-5xl leading-tight mt-3">
            Calm is a skill.
            <br />
            Train it in two minutes.
          </h1>
          <p className="text-mist text-lg mt-5 leading-relaxed max-w-md">
            Five techniques with real evidence behind them — guided breath by breath, with coaching
            after every session. No courses, no fluff.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/app" className="btn-primary !py-4 !px-7 text-base">
              Start breathing — free <ArrowRight size={18} />
            </Link>
            <a href="#techniques" className="btn-ghost !py-4 !px-6 text-base">
              See the techniques
            </a>
          </div>
          <p className="text-xs text-mist mt-4">
            No account needed · works on any device · your sessions stay private
          </p>
        </div>

        {/* live orb preview — pure CSS breathing */}
        <div className="grid place-items-center">
          <div className="breath-stage">
            <div
              className="breath-orb"
              style={{ animation: 'breathe 11s ease-in-out infinite' }}
            />
            <div className="breath-orb-label">
              <div>
                <div className="phase">Follow along</div>
                <div className="count">in for 4 · hold · out for 4</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* techniques */}
      <section id="techniques" className="px-5 sm:px-8 py-16 bg-white border-y border-line">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow">The toolkit</span>
          <h2 className="display text-3xl mt-2">Five techniques. Every situation covered.</h2>
          <p className="text-mist mt-3 max-w-xl">
            Not fifty meditations you'll never open — the handful of patterns with actual research
            behind them, each built for a different moment.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {techniques.map((t) => (
              <Link to={`/app/session/${t.id}`} key={t.id} className="tech-tile">
                <div className="motif" style={{ background: t.color }}>
                  {t.name
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <h3 className="font-semibold text-center">{t.name}</h3>
                <p className="text-sm text-breath font-medium text-center mt-0.5">{t.bestFor}</p>
                <p className="text-sm text-mist text-center mt-2">{t.tagline}</p>
              </Link>
            ))}
            <div className="tech-tile grid place-items-center text-center">
              <div>
                <h3 className="font-semibold">Not sure where to start?</h3>
                <p className="text-sm text-mist mt-2">
                  Belly Breathing is the foundation everything else builds on.
                </p>
                <Link to="/app/session/belly" className="btn-primary mt-4 !py-2.5 !px-5 text-sm">
                  Try it now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="px-5 sm:px-8 py-16 max-w-5xl mx-auto">
        <span className="eyebrow">How it works</span>
        <h2 className="display text-3xl mt-2">Three steps. No instructions needed.</h2>
        <div className="grid sm:grid-cols-3 gap-6 mt-10">
          {[
            {
              n: '01',
              title: 'Pick your moment',
              body: 'Stressed right now? Physiological Sigh. Can\u2019t sleep? 4-7-8. Need focus? Box Breathing. Each tile says what it\u2019s for.',
            },
            {
              n: '02',
              title: 'Follow the orb',
              body: 'Watch the circle grow and shrink, breathe with it. Optional soft tones mark each phase — eyes-closed friendly.',
            },
            {
              n: '03',
              title: 'Get coached',
              body: 'After every session: how you shifted, what to try next, and a nudge that keeps the streak alive.',
            },
          ].map((s) => (
            <div key={s.n} className="card p-6">
              <span className="display text-3xl text-breath-soft" style={{ color: 'var(--color-breath)' }}>
                {s.n}
              </span>
              <h3 className="font-semibold mt-3">{s.title}</h3>
              <p className="text-sm text-mist mt-2 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* features */}
      <section className="px-5 sm:px-8 pb-16 max-w-5xl mx-auto">
        <div className="card p-8 sm:p-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Timer, title: 'Real-time pacing', body: 'Second-accurate phase timing — not a video you half-follow.' },
            { icon: TrendingUp, title: 'Session history', body: 'Streaks, totals, per-technique stats. Watch calm become a habit.' },
            { icon: Volume2, title: 'Audio cues', body: 'Soft phase tones so you can close your eyes and still stay on rhythm.' },
            { icon: Lock, title: 'Private by default', body: 'Works without an account. Your sessions are yours.' },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon size={20} className="text-breath" />
              <h3 className="font-semibold mt-3">{title}</h3>
              <p className="text-sm text-mist mt-1.5 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* final CTA */}
      <section className="px-5 sm:px-8 py-20 text-center bg-white border-t border-line">
        <h2 className="display text-3xl sm:text-4xl">Your next calm moment is two breaths away.</h2>
        <p className="text-mist mt-4 max-w-md mx-auto">
          No signup. No setup. Pick a technique and the orb does the rest.
        </p>
        <Link to="/app" className="btn-primary !py-4 !px-8 text-base mt-8 inline-flex">
          Open Stillpoint <ArrowRight size={18} />
        </Link>
        <p className="text-xs text-mist mt-6">
          Stillpoint is a StickAroundLife app · <Link to="/pricing" className="underline underline-offset-2">Pro optional</Link> · breathing exercises are generally safe — stop if you
          feel dizzy and breathe normally.
        </p>
      </section>
    </div>
  )
}
