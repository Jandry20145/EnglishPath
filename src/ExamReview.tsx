import { useEffect, useRef, useState } from 'react'
import { RecordingPlayer } from './RecordingPlayer'
import type { ExamResult } from './data/exam'
import { listeningLessons } from './data/listening'
import { readingLessons } from './data/reading'
import { speakingScenarios } from './data/speaking'
import { writingTasks } from './data/writing'
import { db, type Recording } from './db'

const countCorrect = (responses: ExamResult['parts'][number]['responses']) =>
  responses.filter(row => row.answer === row.correctAnswer).length

export function ExamReview({ result, onClose }: { result: ExamResult; onClose: () => void }) {
  const [audio, setAudio] = useState<Recording | null>()
  const heading = useRef<HTMLHeadingElement>(null)
  const total = result.parts.reduce((sum, part) => sum + part.responses.length, 0)
  const correct = result.parts.reduce((sum, part) => sum + countCorrect(part.responses), 0)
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
      <summary>{part.title} · {countCorrect(part.responses)} de {part.responses.length}</summary>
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
        <ReviewCriteria items={writing.criteria} />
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
        <ReviewCriteria items={speaking.review} />
        <details>
          <summary>Ver ejemplo de respuesta</summary>
          <p lang="en">{speaking.model}</p>
        </details>
      </>}
    </details>
    <button type="button" className="button subtle" onClick={onClose}>Volver al simulacro</button>
  </section>
}

function ReviewCriteria({ items }: { items: [aspect: string, criterion: string][] }) {
  return <fieldset className="simulator-review-criteria">
    <legend>Criterios de revisión</legend>
    {items.map(([aspect, criterion]) => <label key={aspect}>
      <input type="checkbox" /><span><strong>{aspect}.</strong> {criterion}</span>
    </label>)}
  </fieldset>
}
