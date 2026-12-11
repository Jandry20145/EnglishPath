import { useEffect, useState, type CSSProperties } from 'react'
import { liveQuery } from 'dexie'
import { db } from './db'
import type { ExamResult } from './data/exam'
import { buildPracticeTips, isReviewSkill, progressPoint, progressSkills, type ProgressSkill } from './data/examProgress'
import { WeeklyPractice } from './WeeklyPractice'

type RecentExams = { results: ExamResult[]; total: number }
type Destination = ProgressSkill | 'history' | 'exam'
const dateFormat = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' })
const chartLimit = 6

export function ExamProgress({ onNavigate }: { onNavigate: (target: Destination) => void }) {
  const [data, setData] = useState<RecentExams>()
  const [loadError, setLoadError] = useState(false)
  const [skill, setSkill] = useState<ProgressSkill>('grammar')
  const [attemptId, setAttemptId] = useState('')

  useEffect(() => {
    const query = () => db.transaction('r', db.examResults, async () => {
      const [results, total] = await Promise.all([
        db.examResults.orderBy('completedAt').reverse().limit(chartLimit).toArray(),
        db.examResults.count()
      ])
      return { results, total }
    })
    const subscription = liveQuery(query).subscribe({ next: setData, error: () => setLoadError(true) })
    return () => subscription.unsubscribe()
  }, [])

  const weekly = <WeeklyPractice results={data?.results ?? []} onNavigate={onNavigate} />
  if (!data?.results.length) return <>{weekly}<section className="panel home-exam-panel" aria-labelledby="home-progress-title">
    <h2 id="home-progress-title">Evolución por destreza</h2>
    {loadError ? <p role="alert">No se pudo cargar el historial de simulacros.</p> :
      data ? <><p>Completa un simulacro para ver tus resultados y recibir recomendaciones de práctica.</p>
        <button type="button" className="button subtle" onClick={() => onNavigate('exam')}>Ir al simulacro</button></> :
        <p role="status">Cargando resultados…</p>}
  </section></>

  const points = data.results.map((result, index) => ({
    id: result.id,
    number: data.total - index,
    date: dateFormat.format(new Date(result.completedAt)),
    ...progressPoint(result, skill)
  })).reverse()
  const selected = points.find(point => point.id === attemptId) ?? points[points.length - 1]
  const tips = buildPracticeTips(data.results)
  const sampleCount = Math.min(data.results.length, 3)

  return <>{weekly}<div className="home-exam-insights">
    <section className="panel home-exam-panel" aria-labelledby="home-progress-title">
      <h2 id="home-progress-title">Evolución por destreza</h2>
      <p>{points.length === 1 ? 'Tu primer resultado. Completa otro simulacro para ver cómo cambia.' :
        `Tus ${points.length} intentos más recientes, del más antiguo al más nuevo.`}</p>
      <div className="home-progress-skills" role="group" aria-label="Destreza del gráfico">
        {progressSkills.map(item => <button type="button" key={item.id} className="button subtle"
          aria-pressed={item.id === skill} onClick={() => setSkill(item.id)}>{item.name}</button>)}
      </div>
      <p className="home-progress-unit">{isReviewSkill(skill) ? 'Criterios marcados en tu autoevaluación' : 'Porcentaje de aciertos'}</p>
      <ol className="home-progress-chart" aria-label="Evolución por intento" style={{ '--bars': points.length } as CSSProperties}>
        {points.map(point => <li key={point.id}>
          <button type="button" className="home-progress-point" aria-pressed={point.id === selected.id}
            aria-label={`Intento ${point.number}: ${point.description}`} onClick={() => setAttemptId(point.id)}>
            <span className="home-progress-value">{point.label}</span>
            <span className="home-progress-track" aria-hidden="true">
              <span className={point.missing ? 'home-progress-missing' : 'home-progress-fill'} style={{ height: `${point.height}%` }} />
            </span>
            <span className="home-progress-attempt">#{point.number}</span>
          </button>
        </li>)}
      </ol>
      <p className="home-progress-detail" role="status"><strong>Intento {selected.number}.</strong> {selected.description} · {selected.date}</p>
      {isReviewSkill(skill) && <p className="home-progress-unit">Un guion indica que falta la respuesta o su revisión.</p>}
      <button type="button" className="button subtle" onClick={() => onNavigate('history')}>Ver historial de simulacros</button>
    </section>
    <section className="panel home-exam-panel" aria-labelledby="home-practice-title">
      <h2 id="home-practice-title">Qué practicar ahora</h2>
      <p>{sampleCount === 1 ? 'Según tu último simulacro.' : `Según tus últimos ${sampleCount} simulacros.`}</p>
      <ul className="home-practice-list">
        {tips.map(tip => {
          const title = progressSkills.find(item => item.id === tip.skill)?.name
          return <li key={tip.skill}>
            <h3>{title}</h3>
            <p>{tip.reason}</p>
            <p>{tip.action}</p>
            <button type="button" className="button subtle" onClick={() => onNavigate(tip.target)}>
              {tip.target === 'history' ? 'Revisar en el historial' : `Practicar ${title?.toLowerCase()}`}
            </button>
          </li>
        })}
      </ul>
    </section>
  </div></>
}
