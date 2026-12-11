import { useEffect, useRef, useState } from 'react'
import { Clock3, Save } from 'lucide-react'
import { db, type Writing } from './db'
import { writingTasks } from './data/writing'

type DraftFields = Pick<Writing, 'title' | 'text'>

const firstTask = writingTasks[0]
const newDraft = (title: string): DraftFields => ({ title, text: '' })
const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length
const checks: Array<[RegExp, string]> = [
  [/\b(he|she|it) have\b/i, 'Revisa si corresponde has con he, she o it.'],
  [/\bdid\s+(?:you|he|she|they|we|it)\s+(?:went|saw|ate|took|had|made)\b/i, 'Después de did en una pregunta, usa el verbo en su forma base.'],
  [/\b(people|children|men|women) is\b/i, 'Comprueba la concordancia del verbo con el sujeto plural.']
]

export function WritingStudio({ refresh }: { refresh: () => Promise<void> }) {
  const [taskId, setTaskId] = useState(firstTask.id)
  const [fields, setFields] = useState(() => newDraft(firstTask.title))
  const [activeDraft, setActiveDraft] = useState<Writing>()
  const [history, setHistory] = useState<Writing[]>([])
  const [criteria, setCriteria] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const busy = useRef(false)

  const task = writingTasks.find(item => item.id === taskId) ?? firstTask
  const words = countWords(fields.text)
  const dirty = activeDraft
    ? fields.title !== activeDraft.title || fields.text !== activeDraft.text
    : fields.title !== task.title || fields.text !== ''
  const rangeMessage = words < task.minWords
    ? `Faltan ${task.minWords - words} palabras para el mínimo.`
    : words > task.maxWords
      ? `Superas el máximo por ${words - task.maxWords} palabras.`
      : 'Dentro del rango de práctica.'
  const suggestions = checks.filter(([pattern]) => pattern.test(fields.text)).map(([, tip]) => tip)

  useEffect(() => {
    let mounted = true
    db.writings.orderBy('updatedAt').reverse().toArray()
      .then(rows => { if (mounted) setHistory(rows) })
      .catch(() => { if (mounted) setError('No se pudo abrir la lista de borradores de este navegador.') })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setSeconds(value => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [running])

  function openDraft(nextTaskId: string, savedDraft?: Writing) {
    if (busy.current || (dirty && !window.confirm('Hay cambios sin guardar. ¿Quieres descartarlos para continuar?'))) return
    const nextTask = writingTasks.find(item => item.id === nextTaskId) ?? firstTask
    setTaskId(nextTask.id)
    setActiveDraft(savedDraft)
    setFields(savedDraft ? { title: savedDraft.title, text: savedDraft.text } : newDraft(nextTask.title))
    setCriteria([])
    setSeconds(0)
    setRunning(false)
    setError('')
    setStatus(savedDraft ? 'Borrador recuperado.' : '')
  }

  function edit(change: Partial<DraftFields>) {
    setFields(previous => ({ ...previous, ...change }))
    setStatus('')
    setError('')
  }

  async function save() {
    if (busy.current || !words || !fields.title.trim() || !dirty) return
    busy.current = true
    setSaving(true)
    setStatus('')
    setError('')
    try {
      const now = new Date().toISOString()
      const draft: Writing = { ...fields, taskId: task.id, createdAt: activeDraft?.createdAt ?? now, updatedAt: now }
      const id = activeDraft?.id
      if (id === undefined) {
        draft.id = await db.writings.add(draft)
      } else {
        const updated = await db.writings.update(id, draft)
        if (!updated) throw new Error('Draft no longer exists')
        draft.id = id
      }
      setActiveDraft(draft)
      setHistory(previous => [draft, ...previous.filter(item => item.id !== draft.id)])
      setStatus('Borrador guardado en este dispositivo.')
      void refresh().catch(() => {})
    } catch {
      setError('No se pudo guardar el borrador. Tu texto sigue en el editor para que puedas volver a intentarlo.')
    } finally {
      busy.current = false
      setSaving(false)
    }
  }

  return <section className="writing-studio" aria-labelledby="writing-title">
    <header className="page-heading">
      <div>
        <span className="eyebrow">WRITING STUDIO · B1.2</span>
        <h1 id="writing-title">Escribe para situaciones cotidianas</h1>
        <p>Elige una tarea, escribe en inglés y guarda tu borrador en este dispositivo.</p>
      </div>
    </header>
    <div className="panel writing-pickers">
      <label>Tarea de escritura
        <select value={task.id} disabled={saving} onChange={event => openDraft(event.target.value)}>
          {writingTasks.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
      </label>
      <label>Recuperar borrador
        <select value={activeDraft?.id ?? ''} disabled={saving || !history.length} onChange={event => {
          const draft = history.find(item => item.id === Number(event.target.value))
          if (draft) openDraft(draft.taskId ?? firstTask.id, draft)
        }}>
          <option value="" disabled>{history.length ? 'Elige un borrador guardado' : 'Aún no hay borradores'}</option>
          {history.map(draft => <option key={draft.id} value={draft.id}>{draft.title}</option>)}
        </select>
      </label>
      <button type="button" className="button subtle" disabled={saving || (!dirty && !activeDraft)} onClick={() => openDraft(task.id)}>Nuevo borrador</button>
    </div>
    <div className="writing-grid">
      <section className="panel writing-editor" aria-labelledby="writing-task-heading">
        <div className="writing-task">
          <span className="task-type">{task.format} · {task.minWords}–{task.maxWords} palabras</span>
          <h2 id="writing-task-heading">{task.title}</h2>
          <div className="writing-instructions" lang="en">
            <p>{task.scenario}</p>
            <ul>{task.points.map(point => <li key={point}>{point}</li>)}</ul>
          </div>
        </div>
        <div className="editor-toolbar">
          <label>Título del borrador <input value={fields.title} disabled={saving} onChange={event => edit({ title: event.target.value })} /></label>
          <button type="button" className={`timer-button ${running ? 'running' : ''}`} onClick={() => setRunning(value => !value)}>
            <Clock3 size={15} /> {running ? 'Pausar' : 'Iniciar'} {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
          </button>
        </div>
        <label className="writing-text-label">Tu texto en inglés
          <textarea className="writing-input" lang="en" value={fields.text} disabled={saving}
            onChange={event => edit({ text: event.target.value })} />
        </label>
        <div className="editor-footer">
          <span>{words} palabras · {rangeMessage}</span>
          <button type="button" className="button primary" disabled={saving || !words || !fields.title.trim() || !dirty} onClick={() => void save()}>
            <Save size={15} /> {saving ? 'Guardando…' : 'Guardar borrador'}
          </button>
        </div>
        {dirty && !status && <p className="writing-dirty">Cambios sin guardar.</p>}
        {status && <p className="success-inline" role="status">{status}</p>}
        {error && <p className="error-inline" role="alert">{error}</p>}
      </section>
      <aside className="writing-aside writing-review">
        <section className="panel checklist-panel">
          <h3>Criterios de revisión</h3>
          {task.criteria.map(([aspect, criterion]) => <label key={aspect} className="checkline">
            <input type="checkbox" checked={criteria.includes(aspect)} onChange={() => setCriteria(previous =>
              previous.includes(aspect) ? previous.filter(item => item !== aspect) : [...previous, aspect]
            )} />
            <span><strong>{aspect}.</strong> {criterion}</span>
          </label>)}
          {suggestions.length > 0 && <div className="rubric">
            <strong>Sugerencias para revisar</strong>
            <ul>{suggestions.map(tip => <li key={tip}>{tip}</li>)}</ul>
          </div>}
        </section>
        <section className="panel feedback-panel writing-example">
          <details key={task.id}>
            <summary>Ver ejemplo de respuesta · {countWords(task.model.join(' '))} palabras</summary>
            <div lang="en">{task.model.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          </details>
        </section>
      </aside>
    </div>
  </section>
}
