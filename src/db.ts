import Dexie, { type EntityTable } from 'dexie'

export type Attempt = { id?: number; exerciseId: string; topic: string; prompt: string; answer: string; correctAnswer: string; correct: boolean; explanation: string; createdAt: string }
export type Mistake = { id?: number; exerciseId: string; topic: string; prompt: string; answer: string; correctAnswer: string; explanation: string; createdAt: string; count: number }
export type Writing = { id?: number; taskId?: string; title: string; text: string; createdAt: string; updatedAt: string }
export type VocabProgress = { id: string; state: 'new' | 'learning' | 'known' | 'difficult'; repetitions: number; interval: number; ease: number; dueAt: string; updatedAt: string }
export type Recording = { id?: number; scenarioId?: string; title: string; mimeType: string; audio: Blob; createdAt: string; duration: number }

class EnglishPathDB extends Dexie {
  attempts!: EntityTable<Attempt, 'id'>
  mistakes!: EntityTable<Mistake, 'id'>
  writings!: EntityTable<Writing, 'id'>
  vocabulary!: EntityTable<VocabProgress, 'id'>
  recordings!: EntityTable<Recording, 'id'>
  constructor() {
    super('englishpath')
    this.version(1).stores({
      attempts: '++id, exerciseId, topic, correct, createdAt',
      mistakes: '++id, exerciseId, topic, createdAt',
      writings: '++id, updatedAt',
      vocabulary: 'id, state, dueAt, updatedAt',
      recordings: '++id, createdAt'
    })
  }
}

export const db = new EnglishPathDB()

export async function recordAttempt(attempt: Omit<Attempt, 'id'>) {
  await db.transaction('rw', db.attempts, db.mistakes, async () => {
    await db.attempts.add(attempt)
    if (!attempt.correct) {
      const previous = await db.mistakes.where('exerciseId').equals(attempt.exerciseId).first()
      if (previous?.id) await db.mistakes.update(previous.id, { count: previous.count + 1, answer: attempt.answer, createdAt: attempt.createdAt })
      else await db.mistakes.add({ exerciseId: attempt.exerciseId, topic: attempt.topic, prompt: attempt.prompt, answer: attempt.answer, correctAnswer: attempt.correctAnswer, explanation: attempt.explanation, createdAt: attempt.createdAt, count: 1 })
    }
  })
}

export type Backup = { format: 'englishpath-backup'; version: 1; exportedAt: string; preferences: { theme: string; dailyGoal: number; passThreshold: number }; attempts: Attempt[]; mistakes: Mistake[]; writings: Writing[]; vocabulary: VocabProgress[]; recordings: Array<Omit<Recording, 'audio'> & { audioBase64: string }> }
function toBase64(blob: Blob) {
  return blob.arrayBuffer().then(buffer => {
    const bytes = new Uint8Array(buffer)
    let binary = ''
    for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
    return btoa(binary)
  })
}
export async function exportBackup(): Promise<Backup> {
  const [attempts, mistakes, writings, vocabulary, recordings] = await Promise.all([db.attempts.toArray(), db.mistakes.toArray(), db.writings.toArray(), db.vocabulary.toArray(), db.recordings.toArray()])
  const audioRecords = await Promise.all(recordings.map(async ({ audio, ...metadata }) => ({ ...metadata, audioBase64: await toBase64(audio) })))
  return { format: 'englishpath-backup', version: 1, exportedAt: new Date().toISOString(), preferences: { theme: localStorage.getItem('englishpath-theme') ?? 'light', dailyGoal: Number(localStorage.getItem('englishpath-goal') ?? 20), passThreshold: Number(localStorage.getItem('englishpath-pass-threshold') ?? 80) }, attempts, mistakes, writings, vocabulary, recordings: audioRecords }
}

export async function importBackup(data: unknown) {
  if (!data || typeof data !== 'object' || !('format' in data) || !('version' in data) || !('attempts' in data)) throw new Error('El archivo no tiene el formato de respaldo de EnglishPath.')
  const backup = data as Partial<Backup>
  if (backup.format !== 'englishpath-backup' || backup.version !== 1 || !backup.preferences || !['light','dark'].includes(backup.preferences.theme) || !Number.isFinite(backup.preferences.dailyGoal) || ![70,75,80,85,90].includes(backup.preferences.passThreshold) || !Array.isArray(backup.attempts) || !Array.isArray(backup.mistakes) || !Array.isArray(backup.writings) || !Array.isArray(backup.vocabulary) || !Array.isArray(backup.recordings)) throw new Error('El respaldo está incompleto o usa una versión incompatible.')
  const recordsAreValid = (rows: unknown[], keys: string[]) => rows.every(row => !!row && typeof row === 'object' && keys.every(key => key in row))
  if (!recordsAreValid(backup.attempts, ['exerciseId','topic','prompt','answer','correctAnswer','correct','explanation','createdAt']) || !recordsAreValid(backup.mistakes, ['exerciseId','topic','prompt','answer','correctAnswer','explanation','createdAt','count']) || !recordsAreValid(backup.writings, ['title','text','createdAt','updatedAt']) || !recordsAreValid(backup.vocabulary, ['id','state','repetitions','interval','ease','dueAt','updatedAt']) || !recordsAreValid(backup.recordings, ['title','mimeType','audioBase64','createdAt','duration'])) throw new Error('El respaldo contiene registros incompletos.')
  const recordings = backup.recordings.map(item => {
    if (!item || typeof item.audioBase64 !== 'string' || typeof item.mimeType !== 'string') throw new Error('El archivo de respaldo incluye una grabación inválida.')
    const binary = atob(item.audioBase64)
    const bytes = Uint8Array.from(binary, character => character.charCodeAt(0))
    const { audioBase64, ...metadata } = item
    return { ...metadata, audio: new Blob([bytes], { type: item.mimeType }) }
  })
  await db.transaction('rw', db.attempts, db.mistakes, db.writings, db.vocabulary, db.recordings, async () => {
    await Promise.all([db.attempts.clear(), db.mistakes.clear(), db.writings.clear(), db.vocabulary.clear(), db.recordings.clear()])
    await Promise.all([db.attempts.bulkAdd(backup.attempts!), db.mistakes.bulkAdd(backup.mistakes!), db.writings.bulkAdd(backup.writings!), db.vocabulary.bulkAdd(backup.vocabulary!), db.recordings.bulkAdd(recordings)])
  })
  localStorage.setItem('englishpath-theme', backup.preferences.theme)
  localStorage.setItem('englishpath-goal', String(backup.preferences.dailyGoal))
  localStorage.setItem('englishpath-pass-threshold', String(backup.preferences.passThreshold))
}
