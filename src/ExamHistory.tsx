import { useEffect, useRef, useState } from 'react'
import { partScore, type ExamResult, type ReviewSkill } from './data/exam'
import { speakingScenarios } from './data/speaking'
import { writingTasks } from './data/writing'

const dateFormat = new Intl.DateTimeFormat('es', { dateStyle: 'short', timeStyle: 'short' })

type HistoryItem = { result: ExamResult; number: number; date: string }

export function ExamHistory({ results, loading, error, onOpen, onClose }: {
  results: ExamResult[]
  loading: boolean
  error: boolean
  onOpen: (result: ExamResult) => void
  onClose: () => void
}) {
  const [baseId, setBaseId] = useState('')
  const [comparisonId, setComparisonId] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const items: HistoryItem[] = results.map((result, index) => ({
    result, number: results.length - index, date: dateFormat.format(new Date(result.completedAt))
  }))
  const base = items.find(item => item.result.id === baseId) ?? items[1]
  const comparison = items.find(item => item.result.id === comparisonId) ?? items[0]

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [])

  return <section className="simulator-history" aria-labelledby="exam-history-title">
    <header className="panel simulator-panel">
      <h1 id="exam-history-title" ref={heading} tabIndex={-1}>Historial de simulacros</h1>
      <p>Compara tus aciertos por destreza y vuelve a abrir tus respuestas. El historial se guarda en este navegador.</p>
      {loading && <p role="status">Cargando intentos…</p>}
      {error && <p role="alert">No se pudo cargar el historial de este navegador.</p>}
      {!loading && !error && !items.length && <p>Aún no hay intentos. Completa un simulacro para ver su resultado aquí.</p>}
    </header>
    {base && comparison && <section className="panel simulator-panel" aria-labelledby="compare-titles">
      <h2 id="compare-titles">Compara por destreza</h2>
      <div className="simulator-compare-selects">
        <AttemptSelect label="Intento base" items={items} value={base.result.id} onChange={setBaseId} />
        <AttemptSelect label="Comparar con" items={items} value={comparison.result.id} onChange={setComparisonId} />
      </div>
      {base.result.id === comparison.result.id ? <p>Elige dos intentos distintos para comparar.</p> :
        <Comparison base={base} comparison={comparison} />}
    </section>}
    {items.length === 1 && <p className="panel simulator-panel">Completa otro simulacro para comparar tus resultados por destreza.</p>}
    {items.length > 0 && <section className="panel simulator-panel" aria-labelledby="completed-attempts">
      <h2 id="completed-attempts">Intentos completados ({items.length})</h2>
      <ol className="simulator-attempt-list">
        {items.map(({ result, number, date }) => {
          const marks = result.parts.map(partScore)
          const correct = marks.reduce((sum, mark) => sum + mark.correct, 0)
          const total = marks.reduce((sum, mark) => sum + mark.total, 0)
          return <li key={result.id}>
            <div>
              <h3>Intento {number}</h3>
              <time dateTime={result.completedAt}>{date}</time>
              <p>{correct} de {total} aciertos · {total ? Math.round(correct / total * 100) : 0}&nbsp;%</p>
            </div>
            <button type="button" className="button subtle" aria-label={`Revisar intento ${number}`} onClick={() => onOpen(result)}>Revisar intento</button>
          </li>
        })}
      </ol>
    </section>}
    <button type="button" className="button subtle" onClick={onClose}>Volver al simulacro</button>
  </section>
}

function AttemptSelect({ label, items, value, onChange }: {
  label: string
  items: HistoryItem[]
  value: string
  onChange: (id: string) => void
}) {
  return <label>{label}
    <select value={value} onChange={event => onChange(event.target.value)}>
      {items.map(item => <option key={item.result.id} value={item.result.id}>Intento {item.number} · {item.date}</option>)}
    </select>
  </label>
}

function Comparison({ base, comparison }: { base: HistoryItem; comparison: HistoryItem }) {
  return <>
    <p className="simulator-comparison-note">Los cambios se muestran en puntos porcentuales (pp). Escritura y expresión oral muestran tu autoevaluación, sin nota automática.</p>
    <table className="simulator-score-table" aria-label="Comparación de resultados por destreza">
      <thead><tr><th scope="col">Destreza</th><th scope="col">Intento {base.number}</th><th scope="col">Intento {comparison.number}</th></tr></thead>
      <tbody>
        {comparison.result.parts.map(part => {
          const baseline = base.result.parts.find(item => item.title === part.title)
          if (!baseline) return null
          const before = partScore(baseline)
          const after = partScore(part)
          const delta = after.percentage - before.percentage
          return <tr key={part.title}>
            <th scope="row">{part.title}</th>
            <td><strong>{before.percentage}&nbsp;%</strong><small>{before.correct}/{before.total} aciertos</small></td>
            <td><strong>{after.percentage}&nbsp;%</strong><small>{after.correct}/{after.total} aciertos</small>
              <small>{delta === 0 ? 'Sin cambio' : `${delta > 0 ? '+' : '−'}${Math.abs(delta)} pp`}</small>
            </td>
          </tr>
        })}
        <tr><th scope="row">Escritura</th><td><SelfReview attempt={base.result} skill="writing" /></td>
          <td><SelfReview attempt={comparison.result} skill="writing" /></td></tr>
        <tr><th scope="row">Expresión oral</th><td><SelfReview attempt={base.result} skill="speaking" /></td>
          <td><SelfReview attempt={comparison.result} skill="speaking" /></td></tr>
      </tbody>
    </table>
  </>
}

function SelfReview({ attempt, skill }: { attempt: ExamResult; skill: ReviewSkill }) {
  if (skill === 'writing' && !attempt.writingText.trim()) return <>Sin texto</>
  if (skill === 'speaking' && attempt.recordingId === undefined) return <>Sin audio</>
  const marks = attempt.review?.[skill]
  const words = attempt.writingText.trim().split(/\s+/).length
  const criteria = skill === 'writing'
    ? writingTasks.find(task => task.id === attempt.writingId)?.criteria
    : speakingScenarios.find(task => task.id === attempt.speakingId)?.review
  const count = criteria?.filter(([aspect]) => marks?.includes(aspect)).length ?? new Set(marks).size
  return <>
    <strong>{skill === 'writing' ? `${words} palabras` : 'Audio guardado'}</strong>
    <small>{marks ? `${count}${criteria ? `/${criteria.length}` : ''} criterios` : 'Sin revisar'}</small>
  </>
}
