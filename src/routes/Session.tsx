import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Play, Square, Volume2, VolumeX, ArrowLeft, Check } from 'lucide-react'
import { techniqueById, sessionSeconds } from '../lib/techniques'
import { breathAt } from '../lib/breath'
import { BreathGuide } from '../components/BreathGuide'
import { saveSession, loadSessions, type BreathSession } from '../lib/sessions'
import { coachSession, type Coaching } from '../lib/coaching'
import { streakDays } from '../lib/stats'
import { cuePhase, cueDone, cuesEnabled, setCuesEnabled } from '../lib/audio'
import { scenes, sceneById, techniqueScene } from '../lib/scenes'
import { SceneCanvas } from '../components/SceneCanvas'
import { usePro, PRO_SCENES } from '../lib/pro'

type Stage = 'setup' | 'running' | 'done'
const SCENE_KEY = 'stillpoint-scene'

export function Session() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isPro } = usePro()
  const t = techniqueById(id)
  const [stage, setStage] = useState<Stage>('setup')
  const [sceneId, setSceneId] = useState<string>(() => {
    const stored = localStorage.getItem(SCENE_KEY)
    return stored && scenes.some((s) => s.id === stored)
      ? stored
      : (techniqueScene[id ?? ''] ?? scenes[0].id)
  })
  const [calmBefore, setCalmBefore] = useState<number>()
  const [calmAfter, setCalmAfter] = useState<number>()
  const [cues, setCues] = useState(cuesEnabled())
  const [tick, setTick] = useState(0)
  const [coaching, setCoaching] = useState<Coaching>()
  const [saved, setSaved] = useState<BreathSession>()
  const startRef = useRef(0)
  const savedRef = useRef(false)
  const lastPhaseRef = useRef('')

  const totalMs = t ? sessionSeconds(t) * 1000 : 0
  const elapsed = stage === 'running' && t ? Date.now() - startRef.current : 0
  const state = t ? breathAt(t, elapsed, totalMs) : null

  useEffect(() => {
    if (stage !== 'running') return
    const iv = setInterval(() => setTick((n) => n + 1), 100)
    return () => clearInterval(iv)
  }, [stage])
  void tick // interval only re-renders; breathAt derives everything

  useEffect(() => {
    if (!state || stage !== 'running') return
    const key = `${state.cycle}:${state.phaseIndex}`
    if (key !== lastPhaseRef.current) {
      lastPhaseRef.current = key
      if (lastPhaseRef.current) cuePhase(state.phase.name)
      else lastPhaseRef.current = key
    }
    if (state.done) finish(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state?.cycle, state?.phaseIndex, state?.done])

  async function finish(completed: boolean) {
    if (!t || savedRef.current) return
    savedRef.current = true
    const el = Math.min((Date.now() - startRef.current) / 1000, totalMs / 1000)
    const finalState = breathAt(t, el * 1000, totalMs)
    const s: BreathSession = {
      id: crypto.randomUUID(),
      techniqueId: t.id,
      cycles: completed ? t.cycles : Math.max(0, finalState.cycle - 1),
      targetCycles: t.cycles,
      seconds: Math.round(el),
      calmBefore,
      completed,
      createdAt: new Date().toISOString(),
    }
    setSaved(s)
    await saveSession(s)
    cueDone()
    const all = await loadSessions()
    const week = all.filter(
      (x) => Date.now() - new Date(x.createdAt).getTime() < 7 * 86400000,
    ).length
    setCoaching(
      coachSession(t, {
        cycles: s.cycles,
        targetCycles: t.cycles,
        calmBefore,
        recentCount: week,
        streak: streakDays(all),
      }),
    )
    setStage('done')
  }

  if (!t)
    return (
      <p className="pt-16 text-center text-mist">
        Unknown technique. <Link to="/app" className="text-breath underline">Back to practice</Link>
      </p>
    )

  if (stage === 'setup')
    return (
      <div className="pt-6 max-w-md mx-auto">
        <div className="mb-6">
          <Link to="/app" className="inline-flex items-center gap-1 text-sm text-mist">
            <ArrowLeft size={15} /> All techniques
          </Link>
        </div>
        <span className="eyebrow">{t.bestFor}</span>
        <h1 className="display text-3xl mt-1">{t.name}</h1>
        <p className="text-mist mt-3 leading-relaxed">{t.description}</p>

        <div className="card p-5 mt-6">
          <h2 className="font-semibold text-sm mb-3">Before you begin</h2>
          <ul className="space-y-2.5">
            {t.setup.map((tip, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-mist">
                <Check size={15} className="text-breath shrink-0 mt-0.5" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5 mt-4">
          <h2 className="font-semibold text-sm mb-1">Pick your space</h2>
          <p className="text-xs text-mist mb-3">The world you breathe in.</p>
          <div className="flex gap-2.5 flex-wrap">
            {scenes.map((s) => {
              const locked = PRO_SCENES.has(s.id) && !isPro
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    if (locked) return navigate('/pricing')
                    setSceneId(s.id)
                    localStorage.setItem(SCENE_KEY, s.id)
                  }}
                  title={locked ? 'Stillpoint Pro' : s.hint}
                  className={`scene-chip ${sceneId === s.id ? 'on' : ''}`}
                >
                  <span className="swatch" style={{ background: s.swatch }} />
                  {s.name}{locked ? ' 🔒' : ''}
                </button>
              )
            })}
          </div>
        </div>

        <div className="card p-5 mt-4">
          <h2 className="font-semibold text-sm mb-1">How calm are you right now?</h2>
          <p className="text-xs text-mist mb-3">Optional — helps the coaching after.</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                className={`calm-dot ${calmBefore === n ? 'on' : ''}`}
                onClick={() => setCalmBefore(calmBefore === n ? undefined : n)}
                aria-label={`Calm level ${n}`}
              >
                {n}
              </button>
            ))}
            <span className="text-xs text-mist self-center ml-1">1 = tense, 5 = calm</span>
          </div>
        </div>

        <button
          className="btn-primary w-full mt-6 !py-4 text-base"
          onClick={() => {
            startRef.current = Date.now()
            lastPhaseRef.current = ''
            setStage('running')
          }}
        >
          <Play size={18} /> Begin — {t.cycles} breaths · ~{Math.round(sessionSeconds(t) / 60) || 1} min
        </button>
      </div>
    )

  if (stage === 'running' && state)
    return (
      <div className="session-scene relative -mx-5 -mt-2 px-5 pt-14 pb-6 min-h-[calc(100vh-10rem)] flex flex-col items-center overflow-hidden rounded-2xl">
        <SceneCanvas scene={sceneById(sceneId)} />
        <div className="absolute inset-0 bg-paper/15" aria-hidden="true" />
        <div className="phase-hint mb-8 relative z-10">
          Breath {Math.min(state.cycle, t.cycles)} of {t.cycles}
        </div>
        <div className="relative z-10">
          <BreathGuide
            label={state.done ? 'Done' : state.phase.label}
            count={state.done ? '' : `${Math.ceil(state.phaseLeft)}`}
            scale={state.done ? 0.6 : state.phase.scale}
            durationMs={state.phase.seconds * 1000}
            progress={Math.min(state.elapsed / (totalMs / 1000), 1)}
          />
        </div>
        <div className="phase-hint mt-12 relative z-10">{Math.ceil(state.totalLeft)}s remaining</div>

        <div className="flex items-center gap-3 mt-8 relative z-10">
          <button
            className="btn-ghost"
            onClick={() => {
              setCuesEnabled(!cues)
              setCues(!cues)
            }}
          >
            {cues ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {cues ? 'Cues on' : 'Cues off'}
          </button>
          <button className="btn-ghost" onClick={() => finish(false)}>
            <Square size={16} /> End early
          </button>
        </div>
      </div>
    )

  // done
  return (
    <div className="pt-10 max-w-md mx-auto">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-breath-soft text-breath grid place-items-center mx-auto mb-4">
          <Check size={28} />
        </div>
        <h1 className="display text-2xl">{coaching?.headline ?? 'Session saved'}</h1>
        <p className="text-mist mt-2">
          {saved?.cycles} breaths · {saved?.seconds}s · {t.name}
        </p>
      </div>

      <div className="card p-5 mt-6">
        <h2 className="font-semibold text-sm mb-1">How calm do you feel now?</h2>
        <div className="flex gap-2 mt-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              className={`calm-dot ${calmAfter === n ? 'on' : ''}`}
              onClick={() => setCalmAfter(calmAfter === n ? undefined : n)}
              aria-label={`Calm level ${n}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {coaching && (
        <div className="card p-5 mt-4">
          <span className="eyebrow">Coach</span>
          <ul className="space-y-2.5 mt-3">
            {coaching.lines.map((line, i) => (
              <li key={i} className="text-sm text-mist leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <Link to="/app/history" className="btn-ghost flex-1">History</Link>
        <Link to="/app" className="btn-primary flex-1">Breathe again</Link>
      </div>
    </div>
  )
}
