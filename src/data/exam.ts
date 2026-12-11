import { grammarModules, type Question } from './grammar'
import { listeningLessons } from './listening'
import { readingLessons } from './reading'
import { speakingScenarios } from './speaking'
import { writingTasks } from './writing'

export const examMinutes = 45
export const examSections = ['Gramática', 'Lectura', 'Escucha', 'Escritura', 'Expresión oral'] as const

export type AutoPart = {
  title: typeof examSections[0 | 1 | 2]
  questions: Question[]
}

export type ReviewSkill = 'writing' | 'speaking'

export type ExamResult = {
  id: string
  completedAt: string
  parts: { title: AutoPart['title']; responses: { prompt: string; answer: string; correctAnswer: string; explanation: string }[] }[]
  readingId: string
  listeningId: string
  writingId: string
  writingText: string
  speakingId: string
  recordingId?: number
  review?: Partial<Record<ReviewSkill, string[]>>
}

export function partScore(part: ExamResult['parts'][number]) {
  const total = part.responses.length
  const correct = part.responses.filter(row => row.answer === row.correctAnswer).length
  return { correct, total, percentage: total ? Math.round(correct / total * 100) : 0 }
}

function shuffled<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const item = result[i]
    result[i] = result[j]
    result[j] = item
  }
  return result
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function createExam() {
  const reading = pick(readingLessons)
  const listening = pick(listeningLessons)
  // Use different grammar topics in the same attempt.
  const grammar = shuffled(grammarModules).slice(0, 10).map(module => pick(module.questions))
  const parts: AutoPart[] = [
    { title: 'Gramática', questions: grammar },
    { title: 'Lectura', questions: reading.questions },
    { title: 'Escucha', questions: listening.questions }
  ]
  return { id: crypto.randomUUID(), parts, reading, listening, writing: pick(writingTasks), speaking: pick(speakingScenarios) }
}

export type ExamPaper = ReturnType<typeof createExam>
