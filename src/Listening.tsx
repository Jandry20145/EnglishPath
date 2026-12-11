import { useRef, useState } from 'react'
import { QuestionCard } from './QuestionCard'
import { listeningLessons } from './data/listening'

export function Listening({ refresh }: { refresh: () => Promise<void> }) {
  const [selected, setSelected] = useState(listeningLessons[0].id)
  const lesson = listeningLessons.find(item => item.id === selected) ?? listeningLessons[0]

  return <>
    <header className="page-heading">
      <div>
        <span className="eyebrow">LISTENING LAB · B1.2</span>
        <h1>Escucha en situaciones cotidianas</h1>
        <p>Escucha primero, responde las preguntas y luego abre la transcripción para repasar.</p>
      </div>
    </header>
    <label className="panel listening-picker">
      <strong>Elige una situación</strong>
      <select value={selected} onChange={event => setSelected(event.target.value)}>
        {listeningLessons.map(item => <option key={item.id} value={item.id}>{item.situation}</option>)}
      </select>
    </label>
    <ListeningLesson key={lesson.id} lesson={lesson} refresh={refresh} />
  </>
}

function ListeningLesson({ lesson, refresh }: {
  lesson: typeof listeningLessons[number]
  refresh: () => Promise<void>
}) {
  const audio = useRef<HTMLAudioElement>(null)
  const [speed, setSpeed] = useState(1)
  const [failed, setFailed] = useState(false)
  const source = `/audio/${lesson.id}.mp3`

  return <div className="listening-layout">
    <section className="panel audio-panel listening-lesson">
      <span className="eyebrow">{lesson.situation}</span>
      <h2 lang="en">{lesson.title}</h2>
      <audio ref={audio} controls preload="none" src={source} aria-label={`Audio: ${lesson.title}`}
        onLoadedMetadata={() => { if (audio.current) audio.current.playbackRate = speed }}
        onError={() => setFailed(true)}
      />
      <label className="listening-speed">Velocidad
        <select value={speed} onChange={event => {
          const rate = Number(event.target.value)
          setSpeed(rate)
          if (audio.current) audio.current.playbackRate = rate
        }}>
          <option value={0.75}>0.75×</option>
          <option value={0.9}>0.9×</option>
          <option value={1}>1×</option>
        </select>
      </label>
      {failed && <p role="alert">No se pudo reproducir la pista. <a href={source}>Abre el archivo de audio.</a></p>}
      <details className="transcript">
        <summary>Ver transcripción</summary>
        <p lang="en">{lesson.transcript}</p>
      </details>
    </section>
    <section aria-label="Preguntas de comprensión">
      <div className="section-heading"><h3>Comprueba lo que entendiste</h3></div>
      <div className="question-stack">
        {lesson.questions.map(question => <QuestionCard key={question.id} question={question}
          topic={`Listening: ${lesson.title}`} refresh={refresh} compact />)}
      </div>
    </section>
  </div>
}
