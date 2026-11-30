import { useEffect, useState } from 'react'
import { Flame, Wind, Timer, Layers } from 'lucide-react'
import { loadSessions, type BreathSession } from '../lib/sessions'
import { techniqueById } from '../lib/techniques'
import { streakDays, totalSeconds, totalBreaths, techniqueCounts } from '../lib/stats'

function fmtDay(iso: string) {
  const d = new Date(iso)
  const today = new Date().toDateString()
  const yesterday = new Date(Date.now() - 86400000).toDateString()
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  if (d.toDateString() === today) return `Today · ${time}`
  if (d.toDateString() === yesterday) return `Yesterday · ${time}`
  return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} · ${time}`
}

export function History() {
  const [sessions, setSessions] = useState<BreathSession[]>([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    void loadSessions().then((s) => {
      setSessions(s)
      setLoaded(true)
    })
  }, [])

  const mins = Math.round(totalSeconds(sessions) / 60)
  const cards = [
    { icon: Flame, label: 'day streak', value: streakDays(sessions) },
    { icon: Wind, label: 'breaths taken', value: totalBreaths(sessions) },
    { icon: Timer, label: 'minutes practiced', value: mins },
    { icon: Layers, label: 'sessions', value: sessions.length },
  ]

  return (
    <div className="pt-4">
      <h1 className="display text-2xl mb-6">Your history</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map(({ icon: Icon, label, value }) => (
          <div key={label} className="card p-4">
            <Icon size={18} className="text-breath mb-2" />
            <div className="display text-2xl font-medium">{value}</div>
            <div className="text-xs text-mist">{label}</div>
          </div>
        ))}
      </div>

      {techniqueCounts(sessions).length > 0 && (
        <div className="card p-5 mt-4">
          <h2 className="font-semibold text-sm mb-3">Most practiced</h2>
          {techniqueCounts(sessions).map(({ id, name, n }) => (
            <div key={id} className="flex items-center gap-3 py-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: techniqueById(id)?.color ?? '#999' }}
              />
              <span className="text-sm flex-1">{name}</span>
              <span className="text-sm text-mist">{n}×</span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6">
        <h2 className="font-semibold text-sm mb-3">Sessions</h2>
        {loaded && sessions.length === 0 && (
          <p className="text-mist text-sm">No sessions yet — your first breath is waiting.</p>
        )}
        <div className="space-y-2">
          {sessions.map((s) => (
            <div key={s.id} className="card px-4 py-3 flex items-center gap-3">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: techniqueById(s.techniqueId)?.color ?? '#999' }}
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">
                  {techniqueById(s.techniqueId)?.name ?? s.techniqueId}
                  {!s.completed && <span className="text-mist font-normal"> · partial</span>}
                </div>
                <div className="text-xs text-mist">{fmtDay(s.createdAt)}</div>
              </div>
              <span className="text-sm text-mist shrink-0">
                {s.cycles} br · {s.seconds}s
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
