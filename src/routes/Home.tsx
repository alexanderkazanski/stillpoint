import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ArrowRight, Flame } from 'lucide-react'
import { techniques, sessionSeconds } from '../lib/techniques'
import { loadSessions, type BreathSession } from '../lib/sessions'
import { streakDays } from '../lib/stats'

export function Home() {
  const [sessions, setSessions] = useState<BreathSession[]>([])
  useEffect(() => {
    void loadSessions().then(setSessions)
  }, [])
  const streak = streakDays(sessions)

  return (
    <div className="pt-4">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="display text-2xl">Your practice</h1>
          <p className="text-mist text-sm mt-1">Pick a technique. Follow the orb.</p>
        </div>
        {streak > 0 && (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-breath">
            <Flame size={16} /> {streak}-day streak
          </span>
        )}
      </div>

      <div className="space-y-4">
        {techniques.map((t) => (
          <Link
            key={t.id}
            to={`/app/session/${t.id}`}
            className="card flex items-center gap-4 p-5 hover:border-breath transition-colors"
          >
            <div
              className="w-14 h-14 rounded-full grid place-items-center text-white font-display font-semibold shrink-0"
              style={{ background: t.color }}
            >
              {t.name
                .split(' ')
                .map((w) => w[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-semibold">{t.name}</h2>
                <span className="text-xs text-mist shrink-0">
                  {t.cycles} breaths · ~{Math.round(sessionSeconds(t) / 60) || 1} min
                </span>
              </div>
              <p className="text-sm text-mist mt-0.5 truncate">{t.tagline}</p>
              <p className="text-xs text-breath font-medium mt-1">{t.bestFor}</p>
            </div>
            <ArrowRight size={18} className="text-mist shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  )
}
