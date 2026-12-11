import { useEffect, useRef, useState } from 'react'
import { RecordingPlayer } from './RecordingPlayer'
import { partScore, type ExamResult } from './data/exam'
import { listeningLessons } from './data/listening'
import { readingLessons } from './data/reading'
import { speakingScenarios } from './data/speaking'
import { writingTasks } from './data/writing'
import { db, saveExamCriterion, type Recording } from './db'

export function ExamReview({ result, onClose, backLabel }: { result: ExamResult; onClose: () => void; backLabel: string }) {
  const [audio, setAudio] = useState<Recording | null>()
  const heading = useRef<HTMLHeadingElement>(null)
  const total = result.parts.reduce((sum, part) => sum + part.responses.length, 0)
  const correct = result.parts.reduce((sum, part) => sum + partScore(part).correct, 0)
  const reading = readingLessons.find(item => item.id === result.readingId)
  const listening = listeningLessons.find(item => item.id === result.listeningId)
  const writing = writingTasks.find(item => item.id === result.writingId)
  const speaking = speakingScenarios.find(item => item.id === result.speakingId)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (result.recordingId === undefined) return
    let active = true
    db.recordings.get(result.recordingId).then(item => {
      if (active) setAudio(item ?? null)
    }).catch(() => { if (active) setAudio(null) })
    return () => { active = false }
  }, [result.recordingId])

  return <section className="simulator-review" aria-labelledby="simulator-result-title">
    <header className="panel simulator-panel">
      <h1 id="simulator-result-title" ref={heading} tabIndex={-1}>Resultado del simulacro</h1>
      <p className="simulator-score"><strong>{correct} de {total}</strong> correctas ({total ? Math.round(correct / total * 100) : 0}&nbsp;%)</p>
      <p>La nota incluye gramática, lectura y escucha. Revisa escritura y expresión oral con sus criterios.</p>
    </header>
    {result.parts.map(part => <details className="panel simulator-panel" key={part.title}>
      <summary>{part.title} · {partScore(part).correct} de {part.responses.length}</summary>
      {part.title === 'Lectura' && reading && <details>
        <summary>Volver al texto</summary>
        <article className="simulator-passage" lang="en">
          <h3>{reading.title}</h3>
          {reading.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </article>
      </details>}
      {part.title === 'Escucha' && listening && <details>
        <summary>Ver transcripción</summary>
        <p lang="en">{listening.transcript}</p>
      </details>}
      <ol className="simulator-corrections">
        {part.responses.map((row, index) => <li key={index}>
          <h3 lang="en">{row.prompt}</h3>
          <small>{!row.answer ? 'Sin responder' : row.answer === row.correctAnswer ? 'Correcta' : 'Incorrecta'}</small>
          <p><strong>Tu respuesta.</strong> {row.answer ? <span lang="en">{row.answer}</span> : 'Sin responder'}</p>
          <p><strong>Respuesta correcta.</strong> <span lang="en">{row.correctAnswer}</span></p>
          <p>{row.explanation}</p>
        </li>)}
      </ol>
    </details>)}
    <details className="panel simulator-panel">
      <summary>Escritura · Autoevaluación</summary>
      {writing && <><h3>{writing.title}</h3><p lang="en">{writing.scenario}</p></>}
      <h3>Tu texto</h3>
      {result.writingText.trim() ? <p className="simulator-written-answer" lang="en">{result.writingText}</p> : <p>No dejaste un texto.</p>}
      {writing && <>
        {result.writingText.trim() && <ReviewCriteria items={writing.criteria} marks={result.review?.writing}
          onChange={(criterion, checked) => saveExamCriterion(result.id, 'writing', criterion, checked)} />}
        <details>
          <summary>Ver ejemplo de respuesta</summary>
          {writing.model.map((paragraph, index) => <p className="simulator-written-answer" lang="en" key={index}>{paragraph}</p>)}
        </details>
      </>}
    </details>
    <details className="panel simulator-panel">
      <summary>Expresión oral · Autoevaluación</summary>
      {speaking && <><h3>{speaking.title}</h3><p lang="en">{speaking.prompt}</p></>}
      {audio ? <RecordingPlayer audio={audio.audio} label="Reproducir respuesta oral del simulacro" /> :
        <p>{result.recordingId === undefined ? 'No guardaste una respuesta oral.' :
          audio === null ? 'La grabación ya no está disponible en este navegador.' : 'Cargando grabación…'}</p>}
      {speaking && <>
        {audio && <ReviewCriteria items={speaking.review} marks={result.review?.speaking}
          onChange={(criterion, checked) => saveExamCriterion(result.id, 'speaking', criterion, checked)} />}
        <details>
          <summary>Ver ejemplo de respuesta</summary>
          <p lang="en">{speaking.model}</p>
        </details>
      </>}
    </details>
    <button type="button" className="button subtle" onClick={onClose}>{backLabel}</button>
  </section>
}

function ReviewCriteria({ items, marks, onChange }: {
  items: [aspect: string, criterion: string][]
  marks?: string[]
  onChange: (criterion: string, checked: boolean) => Promise<void>
}) {
  const [selected, setSelected] = useState(() => new Set(marks))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(false)

  async function toggle(aspect: string, checked: boolean) {
    const previous = selected
    const next = new Set(previous)
    if (checked) next.add(aspect)
    else next.delete(aspect)
    setSelected(next)
    setSaving(true)
    setError(false)
    try {
      await onChange(aspect, checked)
    } catch {
      setSelected(previous)
      setError(true)
    } finally {
      setSaving(false)
    }
  }

  return <>
    <fieldset className="simulator-review-criteria" disabled={saving}>
      <legend>Criterios de revisión</legend>
      {items.map(([aspect, criterion]) => <label key={aspect}>
        <input type="checkbox" checked={selected.has(aspect)} onChange={event => void toggle(aspect, event.target.checked)} />
        <span><strong>{aspect}.</strong> {criterion}</span>
      </label>)}
    </fieldset>
    {error && <p role="alert">No se pudo guardar el criterio. Intenta marcarlo de nuevo.</p>}
  </>
}
