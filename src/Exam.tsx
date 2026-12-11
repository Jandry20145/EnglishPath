import { useEffect, useRef, useState } from 'react'
import { liveQuery } from 'dexie'
import { createExam, examMinutes, examSections, type ExamPaper, type ExamResult } from './data/exam'
import type { Question } from './data/grammar'
import { db, saveExamResult, type Attempt } from './db'
import { ExamReview } from './ExamReview'
import { ExamHistory } from './ExamHistory'
import { useSpeakingRecorder } from './useSpeakingRecorder'

export function Exam({ refresh, initialHistory = false }: { refresh: () => Promise<void>; initialHistory?: boolean }) {
  const [paper, setPaper] = useState<ExamPaper>()
  const [results, setResults] = useState<ExamResult[]>()
  const [reviewing, setReviewing] = useState<ExamResult>()
  const [showHistory, setShowHistory] = useState(initialHistory)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const subscription = liveQuery(() => db.examResults.orderBy('completedAt').reverse().toArray())
      .subscribe({ next: setResults, error: () => setLoadError(true) })
    return () => subscription.unsubscribe()
  }, [])

  if (paper) return <ExamAttempt paper={paper} onDone={result => {
    setPaper(undefined)
    setReviewing(result)
    void refresh().catch(() => {})
  }} />
  if (reviewing) return <ExamReview key={reviewing.id} result={results?.find(item => item.id === reviewing.id) ?? reviewing}
    onClose={() => setReviewing(undefined)} backLabel={showHistory ? 'Volver al historial' : 'Volver al simulacro'} />
  if (showHistory) return <ExamHistory results={results ?? []} loading={!results && !loadError} error={loadError}
    onOpen={setReviewing} onClose={() => setShowHistory(false)} />
  const latest = results?.[0]

  return <section className="panel simulator-panel" aria-labelledby="simulator-title">
    <h1 id="simulator-title">Simulacro B1.2</h1>
    <p>Tienes {examMinutes} minutos para practicar las cinco destrezas. Puedes volver a una sección mientras quede tiempo.</p>
    <ul className="simulator-overview">
      <li><strong>Gramática.</strong> 10 preguntas de selección.</li>
      <li><strong>Lectura.</strong> Un texto y sus preguntas de comprensión.</li>
      <li><strong>Escucha.</strong> Un audio y tres preguntas.</li>
      <li><strong>Escritura.</strong> Redacta un texto según la consigna.</li>
      <li><strong>Expresión oral.</strong> Graba una respuesta breve con el micrófono.</li>
    </ul>
    <p>Al finalizar verás la nota de las preguntas objetivas. La escritura y el audio se revisan con ejemplos y criterios de autoevaluación. Cada intento queda en el historial de este navegador.</p>
    <div className="simulator-actions">
      <button type="button" className="button primary" onClick={() => setPaper(createExam())}>Empezar simulacro</button>
      <button type="button" className="button subtle" onClick={() => setShowHistory(true)}>Ver historial</button>
      {latest && <button type="button" className="button subtle" onClick={() => setReviewing(latest)}>Ver último resultado</button>}
    </div>
    {loadError && <p role="alert">No se pudo cargar el historial de este navegador.</p>}
  </section>
}

function ExamAttempt({ paper, onDone }: { paper: ExamPaper; onDone: (result: ExamResult) => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [writing, setWriting] = useState('')
  const [deadline] = useState(() => Date.now() + examMinutes * 60_000)
  const [seconds, setSeconds] = useState(examMinutes * 60)
  const [submitting, setSubmitting] = useState(false)
  const [saveError, setSaveError] = useState('')
  const submission = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const recorder = useSpeakingRecorder()
  const finishedTime = seconds === 0
  const recording = recorder.savedRecording
  const wordCount = writing.trim().split(/\s+/).filter(Boolean).length
  const blocked = recorder.phase !== 'idle' || submitting
  const readOnly = finishedTime || submitting
  const marks = paper.parts.reduce((sum, part) => sum + part.questions.length, 0)

  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)))
    const timer = window.setInterval(update, 500)
    return () => window.clearInterval(timer)
  }, [deadline])

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [step])

  async function finish() {
    if (submission.current || recorder.phase !== 'idle') return
    submission.current = true
    setSubmitting(true)
    setSaveError('')
    const completedAt = new Date().toISOString()
    const attempts: Omit<Attempt, 'id'>[] = []
    const parts = paper.parts.map(part => ({
      title: part.title,
      responses: part.questions.map(question => {
        const answer = answers[question.id] ?? ''
        if (answer) attempts.push({
          exerciseId: `exam-${question.id}`, topic: `Simulacro B1.2 · ${part.title}`, prompt: question.prompt,
          answer, correctAnswer: question.answer, correct: answer === question.answer, explanation: question.explanation,
          createdAt: completedAt
        })
        return { prompt: question.prompt, answer, correctAnswer: question.answer, explanation: question.explanation }
      })
    }))
    const result: ExamResult = {
      id: paper.id, completedAt, parts, readingId: paper.reading.id, listeningId: paper.listening.id,
      writingId: paper.writing.id, writingText: writing, speakingId: paper.speaking.id, recordingId: recording?.id
    }
    try {
      await saveExamResult(result, attempts)
      onDone(result)
    } catch {
      submission.current = false
      setSubmitting(false)
      setSaveError('No se pudo guardar el resultado. Tus respuestas siguen aquí. Intenta finalizar de nuevo.')
    }
  }

  useEffect(() => {
    if (!finishedTime || submitting || saveError) return
    if (recorder.phase === 'recording') recorder.stop()
    if (recorder.phase === 'idle') void finish()
  }, [finishedTime, recorder.phase, submitting, saveError])

  function submit() {
    const hasOmissions = Object.keys(answers).length < marks || !writing.trim() || !recording || recorder.unsaved
    if (!hasOmissions || window.confirm('Hay respuestas sin completar o sin guardar. ¿Quieres finalizar el simulacro?')) void finish()
  }

  const part = paper.parts[step]
  return <section className="simulator" aria-labelledby="simulator-step-title">
    <div className="panel simulator-progress">
      <b>Simulacro B1.2</b>
      <span className="simulator-clock" aria-label={`Tiempo restante: ${Math.floor(seconds / 60)} minutos y ${seconds % 60} segundos`}>
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
      </span>
      <ol aria-label="Secciones del simulacro">
        {examSections.map((name, index) => <li key={name} aria-current={index === step ? 'step' : undefined}>{name}</li>)}
      </ol>
    </div>
    <section className="panel simulator-panel">
      <h2 id="simulator-step-title" ref={heading} tabIndex={-1}>{step + 1} de {examSections.length} · {examSections[step]}</h2>
      {step === 1 && <article className="simulator-passage" lang="en">
        <h3>{paper.reading.title}</h3>
        {paper.reading.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>}
      {step === 2 && <div className="simulator-audio">
        <h3 lang="en">{paper.listening.title}</h3>
        <audio controls preload="none" src={`/audio/${paper.listening.id}.mp3`} aria-label="Audio del simulacro" />
      </div>}
      {part && <div className="simulator-questions">
        {part.questions.map((question, index) => <ExamQuestion key={question.id} question={question} number={index + 1}
          answer={answers[question.id]} disabled={readOnly}
          onSelect={answer => setAnswers(previous => ({ ...previous, [question.id]: answer }))} />)}
      </div>}
      {step === 3 && <>
        <h3>{paper.writing.title} · {paper.writing.format}</h3>
        <div lang="en"><p>{paper.writing.scenario}</p><ul>{paper.writing.points.map(point => <li key={point}>{point}</li>)}</ul></div>
        <label className="simulator-editor">Tu texto en inglés
          <textarea lang="en" value={writing} disabled={readOnly} onChange={event => setWriting(event.target.value)} />
        </label>
        <p>{wordCount} palabras · objetivo de {paper.writing.minWords} a {paper.writing.maxWords}</p>
      </>}
      {step === 4 && <>
        <h3>{paper.speaking.title}</h3>
        <p>{paper.speaking.role} Intenta responder en 30 a 60 segundos.</p>
        <div lang="en"><p>{paper.speaking.prompt}</p><ul>{paper.speaking.steps.map(point => <li key={point}>{point}</li>)}</ul></div>
        <div className="simulator-actions">
          {recorder.phase === 'recording'
            ? <button type="button" className="button primary" onClick={recorder.stop}>Terminar y guardar</button>
            : <button type="button" className="button subtle" disabled={blocked || readOnly || !!recorder.unsaved}
              onClick={() => void recorder.start({ id: paper.speaking.id, title: `Simulacro · ${paper.speaking.title}` })}>
              {recorder.phase === 'requesting' ? 'Abriendo el micrófono…' : recorder.phase === 'saving' ? 'Guardando…' : 'Empezar a grabar'}
            </button>}
          {recorder.seconds > 0 && <span>{Math.floor(recorder.seconds)} s</span>}
          {recorder.unsaved && <button type="button" className="button subtle" disabled={blocked || readOnly} onClick={recorder.retry}>Reintentar guardado</button>}
        </div>
        {recorder.message && <p role="status">{recorder.message}</p>}
        {recorder.error && <p role="alert">{recorder.error}</p>}
      </>}
      {finishedTime && !saveError && <p role="status">Se acabó el tiempo. Se está preparando el resultado.</p>}
      {saveError && <p role="alert">{saveError}</p>}
      <div className="simulator-actions">
        {step > 0 && <button type="button" className="button subtle" disabled={blocked || finishedTime} onClick={() => setStep(step - 1)}>Anterior</button>}
        {!saveError && step < 4 && <button type="button" className="button primary" disabled={blocked || finishedTime} onClick={() => setStep(step + 1)}>Siguiente sección</button>}
        {(step === 4 || saveError) && <button type="button" className="button primary" disabled={blocked || (finishedTime && !saveError)}
          onClick={() => finishedTime ? void finish() : submit()}>{submitting ? 'Guardando…' : 'Finalizar y ver resultado'}</button>}
      </div>
      <p className="simulator-completion">{Object.keys(answers).length}/{marks} preguntas respondidas · {writing.trim() ? 'Texto escrito' : 'Texto pendiente'} · {recording ? 'Audio guardado' : 'Audio pendiente'}</p>
    </section>
  </section>
}

function ExamQuestion({ question, number, answer, disabled, onSelect }: {
  question: Question
  number: number
  answer?: string
  disabled: boolean
  onSelect: (option: string) => void
}) {
  return <fieldset className="simulator-question" disabled={disabled} lang="en">
    <legend>{number}. {question.prompt}</legend>
    {question.options.map(option => <label key={option}>
      <input type="radio" name={question.id} checked={answer === option} onChange={() => onSelect(option)} />
      <span>{option}</span>
    </label>)}
  </fieldset>
}
