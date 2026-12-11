import { useEffect, useState } from 'react'

export function RecordingPlayer({ audio, label }: { audio: Blob; label: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const objectUrl = URL.createObjectURL(audio)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [audio])
  return url ? <audio controls preload="none" src={url} aria-label={label} /> : null
}
