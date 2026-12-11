import { useEffect, useState } from 'react'
import { liveQuery } from 'dexie'
import { Mic } from 'lucide-react'
import { db, type Recording } from './db'
import { speakingScenarios } from './data/speaking'
import { useSpeakingRecorder } from './useSpeakingRecorder'

const timeLabel = (seconds: number) => {
  const whole = Math.floor(seconds)
  return [Math.floor(whole / 60), whole % 60].map(value => String(value).padStart(2, '0')).join(':')
}

function RecordingPlayer({ audio, label }: { audio: Blob; label: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const objectUrl = URL.createObjectURL(audio)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [audio])
  return url ? <audio controls preload="none" src={url} aria-label={label} /> : null
}

export function SpeakingRoom() {
  const [selected, setSelected] = useState(speakingScenarios[0].id)
  const [recordings, setRecordings] = useState<Recording[]>([])
  const [historyError, setHistoryError] = useState('')
  const { phase, seconds, message, error, unsaved, start, stop, retry } = useSpeakingRecorder()
  const scenario = speakingScenarios.find(item => item.id === selected) ?? speakingScenarios[0]

  useEffect(() => {
    const subscription = liveQuery(() => db.recordings.orderBy('createdAt').reverse().toArray()).subscribe({
      next: setRecordings,
      error: () => setHistoryError('No se pudieron cargar las grabaciones de este navegador.')
    })
    return () => subscription.unsubscribe()
  }, [])

  async function remove(id: number) {
    if (!window.confirm('¿Eliminar esta grabación de este dispositivo?')) return
    setHistoryError('')
    try {
      await db.recordings.delete(id)
    } catch {
      setHistoryError('No se pudo eliminar la grabación. Vuelve a intentarlo.')
    }
  }

  return <section className="speaking-room" aria-labelledby="speaking-title">
    <header className="page-heading">
      <div>
        <span className="eyebrow">SPEAKING ROOM · B1.2</span>
        <h1 id="speaking-title">Habla en situaciones cotidianas</h1>
        <p>Responde en inglés durante 30 a 60 segundos. Graba tu respuesta, escúchala y revisa qué puedes mejorar.</p>
      </div>
    </header>
    <label className="panel speaking-picker">
      <strong>Elige una situación</strong>
      <select value={scenario.id} disabled={phase !== 'idle'} onChange={event => setSelected(event.target.value)}>
        {speakingScenarios.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
    </label>
    <div className="speaking-grid">
      <section className="panel speaking-prompt" aria-labelledby="speaking-scenario-title">
        <h2 id="speaking-scenario-title">{scenario.title}</h2>
        <p>{scenario.role}</p>
        <div className="speaking-instructions" lang="en">
          <p>{scenario.prompt}</p>
          <ul>{scenario.steps.map(step => <li key={step}>{step}</li>)}</ul>
        </div>
        <details className="speaking-example" key={scenario.id}>
          <summary>Ver ejemplo de respuesta</summary>
          <p lang="en">{scenario.model}</p>
        </details>
        <div className="record-controls">
          {phase === 'recording'
            ? <button type="button" className="record-button recording" onClick={stop}>
              <span className="record-dot" /> Terminar y guardar
            </button>
            : <button type="button" className="record-button" disabled={phase !== 'idle' || !!unsaved}
              onClick={() => void start(scenario)}>
              <Mic size={17} /> {phase === 'requesting' ? 'Abriendo el micrófono…' : phase === 'saving' ? 'Guardando…' : 'Empezar a grabar'}
            </button>}
          <span aria-label="Tiempo de grabación">{timeLabel(seconds)}</span>
        </div>
        {message && <p className="success-inline" role="status">{message}</p>}
        {error && <p className="error-inline" role="alert">{error}</p>}
        {unsaved && <div className="speaking-pending">
          <RecordingPlayer audio={unsaved.audio} label="Grabación pendiente de guardar" />
          <button type="button" className="button subtle" disabled={phase !== 'idle'} onClick={retry}>Reintentar guardado</button>
        </div>}
      </section>
      <aside className="speaking-aside speaking-review">
        <section className="panel speaking-tips">
          <h3>Criterios de revisión</h3>
          <p>Escucha tu respuesta y marca lo que lograste.</p>
          <div key={scenario.id}>
            {scenario.review.map(([aspect, criterion]) => <label className="checkline" key={aspect}>
              <input type="checkbox" /><span><strong>{aspect}.</strong> {criterion}</span>
            </label>)}
          </div>
        </section>
        <section className="panel recordings-panel" aria-labelledby="recordings-heading">
          <h3 id="recordings-heading">Mis respuestas</h3>
          <p>Las grabaciones se guardan en este navegador.</p>
          {historyError && <p className="error-inline" role="alert">{historyError}</p>}
          {recordings.map(item => <article className="recording-item" key={item.id}>
            <div className="recording-label">
              <b>{item.title}</b>
              <span>{timeLabel(item.duration)} · {new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
            <RecordingPlayer audio={item.audio} label={`Reproducir: ${item.title}`} />
            {item.id !== undefined && <button type="button" className="button subtle" onClick={() => {
              if (item.id !== undefined) void remove(item.id)
            }} aria-label={`Eliminar grabación: ${item.title}`}>Eliminar</button>}
          </article>)}
          {!recordings.length && <p>Aún no tienes respuestas grabadas.</p>}
        </section>
      </aside>
    </div>
  </section>
}
