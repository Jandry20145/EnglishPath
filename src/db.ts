import Dexie, { type EntityTable } from 'dexie'
import type { ExamResult, ReviewSkill } from './data/exam'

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
  examResults!: EntityTable<ExamResult, 'id'>
  constructor() {
    super('englishpath')
    this.version(1).stores({
      attempts: '++id, exerciseId, topic, correct, createdAt',
      mistakes: '++id, exerciseId, topic, createdAt',
      writings: '++id, updatedAt',
      vocabulary: 'id, state, dueAt, updatedAt',
      recordings: '++id, createdAt'
    })
    this.version(2).stores({ examResults: 'id' })
    this.version(3).stores({ examResults: 'id, completedAt' })
  }
}

export const db = new EnglishPathDB()

export async function recordAttempt(attempt: Omit<Attempt, 'id'>) {
  await recordAttempts([attempt])
}

async function recordAttempts(attempts: Omit<Attempt, 'id'>[]) {
  await db.transaction('rw', db.attempts, db.mistakes, async () => {
    await db.attempts.bulkAdd(attempts)
    for (const attempt of attempts) {
      if (attempt.correct) continue
      const previous = await db.mistakes.where('exerciseId').equals(attempt.exerciseId).first()
      if (previous?.id) await db.mistakes.update(previous.id, { count: previous.count + 1, answer: attempt.answer, createdAt: attempt.createdAt })
      else await db.mistakes.add({ exerciseId: attempt.exerciseId, topic: attempt.topic, prompt: attempt.prompt, answer: attempt.answer, correctAnswer: attempt.correctAnswer, explanation: attempt.explanation, createdAt: attempt.createdAt, count: 1 })
    }
  })
}

export async function saveExamResult(result: ExamResult, attempts: Omit<Attempt, 'id'>[]) {
  await db.transaction('rw', db.examResults, db.attempts, db.mistakes, async () => {
    if (await db.examResults.get(result.id)) return
    if (attempts.length) await recordAttempts(attempts)
    await db.examResults.add(result)
  })
}

export async function saveExamCriterion(id: string, skill: ReviewSkill, criterion: string, checked: boolean) {
  await db.transaction('rw', db.examResults, async () => {
    const result = await db.examResults.get(id)
    if (!result) throw new Error('Attempt missing')
    const marks = new Set(result.review?.[skill])
    if (checked) marks.add(criterion)
    else marks.delete(criterion)
    await db.examResults.update(id, { review: { ...result.review, [skill]: [...marks] } })
  })
}

export type Backup = { format: 'englishpath-backup'; version: 1; exportedAt: string; preferences: { theme: string; dailyGoal: number; passThreshold: number }; attempts: Attempt[]; mistakes: Mistake[]; writings: Writing[]; vocabulary: VocabProgress[]; recordings: Array<Omit<Recording, 'audio'> & { audioBase64: string }>; examResult?: ExamResult; examResults?: ExamResult[] }
function toBase64(blob: Blob) {
  return blob.arrayBuffer().then(buffer => {
    const bytes = new Uint8Array(buffer)
    let binary = ''
    for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
    return btoa(binary)
  })
}
export async function exportBackup(): Promise<Backup> {
  const [attempts, mistakes, writings, vocabulary, recordings, examResults] = await Promise.all([db.attempts.toArray(), db.mistakes.toArray(), db.writings.toArray(), db.vocabulary.toArray(), db.recordings.toArray(), db.examResults.toArray()])
  const audioRecords = await Promise.all(recordings.map(async ({ audio, ...metadata }) => ({ ...metadata, audioBase64: await toBase64(audio) })))
  return { format: 'englishpath-backup', version: 1, exportedAt: new Date().toISOString(), preferences: { theme: localStorage.getItem('englishpath-theme') ?? 'light', dailyGoal: Number(localStorage.getItem('englishpath-goal') ?? 20), passThreshold: Number(localStorage.getItem('englishpath-pass-threshold') ?? 80) }, attempts, mistakes, writings, vocabulary, recordings: audioRecords, examResults }
}

function validExamResult(result: ExamResult) {
  if (!result || typeof result.id !== 'string' || !result.id.trim() || !Array.isArray(result.parts)) return false
  if (![result.completedAt, result.readingId, result.listeningId, result.writingId, result.writingText, result.speakingId].every(value => typeof value === 'string')) return false
  if (!Number.isFinite(Date.parse(result.completedAt))) return false
  if (result.recordingId !== undefined && !Number.isInteger(result.recordingId)) return false
  if (result.review !== undefined && (
    !result.review || typeof result.review !== 'object' || Array.isArray(result.review)
    || !Object.entries(result.review).every(([skill, marks]) =>
      ['writing', 'speaking'].includes(skill) && Array.isArray(marks) && marks.every(mark => typeof mark === 'string'))
  )) return false
  return result.parts.length === 3 && result.parts.every((part, index) =>
    part?.title === ['Gramática', 'Lectura', 'Escucha'][index] && Array.isArray(part.responses)
    && part.responses.every(row => row && [row.prompt, row.answer, row.correctAnswer, row.explanation].every(value => typeof value === 'string')))
}

export async function importBackup(data: unknown) {
  if (!data || typeof data !== 'object' || !('format' in data) || !('version' in data) || !('attempts' in data)) throw new Error('El archivo no tiene el formato de respaldo de EnglishPath.')
  const backup = data as Partial<Backup>
  const examResults = backup.examResults === undefined
    ? (backup.examResult === undefined ? [] : [backup.examResult])
    : backup.examResults
  if (!Array.isArray(examResults) || !examResults.every(validExamResult)
    || new Set(examResults.map(result => result.id)).size !== examResults.length) throw new Error('El historial de simulacros del respaldo no es válido.')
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
  await db.transaction('rw', [db.attempts, db.mistakes, db.writings, db.vocabulary, db.recordings, db.examResults], async () => {
    await Promise.all([db.attempts.clear(), db.mistakes.clear(), db.writings.clear(), db.vocabulary.clear(), db.recordings.clear(), db.examResults.clear()])
    await Promise.all([db.attempts.bulkAdd(backup.attempts!), db.mistakes.bulkAdd(backup.mistakes!), db.writings.bulkAdd(backup.writings!), db.vocabulary.bulkAdd(backup.vocabulary!), db.recordings.bulkAdd(recordings)])
    if (examResults.length) await db.examResults.bulkAdd(examResults)
  })
  localStorage.setItem('englishpath-theme', backup.preferences.theme)
  localStorage.setItem('englishpath-goal', String(backup.preferences.dailyGoal))
  localStorage.setItem('englishpath-pass-threshold', String(backup.preferences.passThreshold))
}
