import { useEffect, useState } from 'react'
import type { ExamResult } from './data/exam'
import { buildPracticeTips, progressSkills, type ProgressSkill } from './data/examProgress'

type Destination = ProgressSkill | 'history' | 'exam'
const activities: Record<ProgressSkill, string> = {
  grammar: 'Resuelve un bloque de gramática y repasa las respuestas incorrectas.',
  reading: 'Lee un texto y comprueba tus respuestas con la evidencia del pasaje.',
  listening: 'Escucha un audio dos veces y responde las preguntas.',
  writing: 'Escribe un texto breve y revísalo con los criterios de la tarea.',
  speaking: 'Graba una respuesta breve y vuelve a escucharla con la lista de criterios.'
}

function currentWeek() {
  const monday = new Date()
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const format = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' })
  const key = [monday.getFullYear(), monday.getMonth() + 1, monday.getDate()].join('-')
  return { key: `englishpath-week-${key}`, label: `${format.format(monday)} – ${format.format(sunday)}` }
}

function completedFor(key: string): ProgressSkill[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(stored) ? progressSkills.filter(skill => stored.includes(skill.id)).map(skill => skill.id) : []
  } catch {
    return []
  }
}

export function WeeklyPractice({ results, onNavigate }: { results: ExamResult[]; onNavigate: (target: Destination) => void }) {
  const [week, setWeek] = useState(currentWeek)
  useEffect(() => {
    const update = () => setWeek(previous => {
      const current = currentWeek()
      return current.key === previous.key ? previous : current
    })
    const timer = window.setInterval(update, 30_000)
    window.addEventListener('focus', update)
    return () => { window.clearInterval(timer); window.removeEventListener('focus', update) }
  }, [])
  return <Week key={week.key} week={week} results={results} onNavigate={onNavigate} />
}

function Week({ week, results, onNavigate }: {
  week: ReturnType<typeof currentWeek>; results: ExamResult[]; onNavigate: (target: Destination) => void
}) {
  const [completed, setCompleted] = useState(() => completedFor(week.key))
  const [error, setError] = useState(false)
  const tips = buildPracticeTips(results)
  const order = [...new Set([...tips.map(tip => tip.skill), ...progressSkills.map(skill => skill.id)])]

  function toggle(skill: ProgressSkill, checked: boolean) {
    const marks = new Set(completedFor(week.key))
    if (checked) marks.add(skill)
    else marks.delete(skill)
    try {
      const next = [...marks]
      localStorage.setItem(week.key, JSON.stringify(next))
      setCompleted(next)
      setError(false)
    } catch {
      setError(true)
    }
  }

  return <section className="panel home-exam-panel weekly-practice" aria-labelledby="weekly-practice-title">
    <h2 id="weekly-practice-title">Plan de práctica semanal</h2>
    <p>{week.label} · {results.length ? 'Las primeras actividades responden a tus simulacros recientes.' : 'Completa un simulacro para ajustar las prioridades de tu plan.'}</p>
    <p role="status"><strong>{completed.length} de {order.length} actividades completadas</strong></p>
    <progress max={order.length} value={completed.length} aria-label="Actividades completadas esta semana" />
    <ul>
      {order.map(skill => {
        const title = progressSkills.find(item => item.id === skill)?.name
        const tip = tips.find(item => item.skill === skill)
        return <li key={skill}>
          <label><input type="checkbox" checked={completed.includes(skill)} onChange={event => toggle(skill, event.target.checked)} />
            <strong>{title}</strong></label>
          <p>{activities[skill]}</p>
          {tip && <p className="weekly-reason">{tip.reason}</p>}
          <button type="button" className="button subtle" onClick={() => onNavigate(skill)}>Abrir práctica de {title?.toLowerCase()}</button>
        </li>
      })}
    </ul>
    {error && <p role="alert">No se pudo guardar el cambio en este navegador.</p>}
  </section>
}
