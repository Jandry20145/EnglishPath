import { useEffect, useRef, useState } from 'react'
import { db, type Recording } from './db'

type Phase = 'idle' | 'requesting' | 'recording' | 'saving'

const supportedMimeType = () => ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm']
  .find(type => MediaRecorder.isTypeSupported?.(type))

export function useSpeakingRecorder() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [seconds, setSeconds] = useState(0)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [unsaved, setUnsaved] = useState<Recording>()
  const [savedRecording, setSavedRecording] = useState<Recording>()
  const generation = useRef(0)
  const busy = useRef(false)
  const capture = useRef<{ stream: MediaStream; recorder: MediaRecorder; startedAt: number } | undefined>(undefined)

  useEffect(() => () => {
    generation.current++
    const active = capture.current
    if (!active) return
    if (active.recorder.state !== 'inactive') active.recorder.stop()
    active.stream.getTracks().forEach(track => track.stop())
    capture.current = undefined
  }, [])

  useEffect(() => {
    if (phase !== 'recording') return
    const timer = window.setInterval(() => {
      if (capture.current) setSeconds((performance.now() - capture.current.startedAt) / 1000)
    }, 250)
    return () => window.clearInterval(timer)
  }, [phase])

  async function save(recording: Recording, operation: number) {
    setPhase('saving')
    setError('')
    try {
      const id = await db.recordings.add(recording)
      if (operation !== generation.current) return
      setSavedRecording({ ...recording, id })
      setUnsaved(undefined)
      setMessage('Grabación guardada en este dispositivo.')
    } catch {
      if (operation !== generation.current) return
      setUnsaved(recording)
      setError('No se pudo guardar el audio. Puedes reintentar antes de salir de esta práctica.')
    } finally {
      if (operation === generation.current) {
        busy.current = false
        setPhase('idle')
      }
    }
  }

  async function start(scenario: { id: string; title: string }) {
    if (busy.current || unsaved) return
    setError('')
    setMessage('')
    setSeconds(0)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Este navegador no permite grabar audio aquí. Prueba un navegador compatible en la página de Vercel.')
      return
    }

    busy.current = true
    const operation = ++generation.current
    setPhase('requesting')
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      if (operation !== generation.current) return
      busy.current = false
      setPhase('idle')
      setError('No se pudo acceder al micrófono. Comprueba los permisos del sitio y vuelve a intentarlo.')
      return
    }
    if (operation !== generation.current) {
      stream.getTracks().forEach(track => track.stop())
      return
    }

    const release = () => {
      stream.getTracks().forEach(track => track.stop())
      if (capture.current?.stream === stream) capture.current = undefined
    }
    try {
      const mimeType = supportedMimeType()
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
      const chunks: Blob[] = []
      const startedAt = performance.now()
      capture.current = { stream, recorder, startedAt }
      let failed = false

      recorder.ondataavailable = ({ data }) => { if (data.size) chunks.push(data) }
      recorder.onerror = () => {
        failed = true
        release()
        if (operation !== generation.current) return
        busy.current = false
        setPhase('idle')
        setError('Se interrumpió la grabación. Comprueba el micrófono y vuelve a intentarlo.')
      }
      recorder.onstop = () => {
        release()
        if (failed || operation !== generation.current) return
        const duration = (performance.now() - startedAt) / 1000
        setSeconds(duration)
        const audio = new Blob(chunks, { type: chunks[0]?.type || recorder.mimeType })
        if (!audio.size) {
          busy.current = false
          setPhase('idle')
          setError('No se recibió audio. Vuelve a grabar e inténtalo de nuevo.')
          return
        }
        void save({ scenarioId: scenario.id, title: scenario.title, audio, mimeType: audio.type,
          createdAt: new Date().toISOString(), duration }, operation)
      }

      recorder.start()
      setPhase('recording')
    } catch {
      release()
      busy.current = false
      setPhase('idle')
      setError('El micrófono se abrió, pero no se pudo iniciar la grabación en este navegador.')
    }
  }

  function stop() {
    const recorder = capture.current?.recorder
    if (recorder?.state !== 'recording') return
    setPhase('saving')
    recorder.stop()
  }

  function retry() {
    if (!unsaved || busy.current) return
    busy.current = true
    void save(unsaved, generation.current)
  }

  return { phase, seconds, error, message, unsaved, savedRecording, start, stop, retry }
}
