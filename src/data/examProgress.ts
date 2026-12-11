import { partScore, type AutoPart, type ExamResult, type ReviewSkill } from './exam'
import { speakingScenarios } from './speaking'
import { writingTasks } from './writing'

export const progressSkills = [
  { id: 'grammar', name: 'Gramática' },
  { id: 'reading', name: 'Lectura' },
  { id: 'listening', name: 'Escucha' },
  { id: 'writing', name: 'Escritura' },
  { id: 'speaking', name: 'Expresión oral' }
] as const

export type ProgressSkill = typeof progressSkills[number]['id']
type ObjectiveSkill = Exclude<ProgressSkill, ReviewSkill>
type PracticeTip = { skill: ProgressSkill; reason: string; action: string; target: ProgressSkill | 'history' }

const objectiveParts: Record<ObjectiveSkill, AutoPart['title']> = {
  grammar: 'Gramática', reading: 'Lectura', listening: 'Escucha'
}

const objectiveActions: Record<ObjectiveSkill, string> = {
  grammar: 'Responde un bloque corto de gramática. Después escribe un ejemplo con cada estructura que confundiste.',
  reading: 'Lee un texto B1.2 y localiza la frase que respalda cada respuesta antes de comprobarla.',
  listening: 'Escucha una vez para captar la idea general. En la segunda vuelta anota horas, lugares o cambios de plan.'
}

const reviewActions: Record<ReviewSkill, string> = {
  writing: 'Redacta un texto breve y revisa la consigna antes de compararlo con el ejemplo.',
  speaking: 'Graba una respuesta de 30 a 60 segundos y vuelve a escucharla con la lista de criterios.'
}

export function isReviewSkill(skill: ProgressSkill): skill is ReviewSkill {
  return skill === 'writing' || skill === 'speaking'
}

function hasResponse(result: ExamResult, skill: ReviewSkill) {
  return skill === 'writing' ? Boolean(result.writingText.trim()) : result.recordingId !== undefined
}

function criteriaFor(result: ExamResult, skill: ReviewSkill) {
  return skill === 'writing'
    ? writingTasks.find(task => task.id === result.writingId)?.criteria
    : speakingScenarios.find(scenario => scenario.id === result.speakingId)?.review
}

export function progressPoint(result: ExamResult, skill: ProgressSkill) {
  if (!isReviewSkill(skill)) {
    const part = result.parts.find(item => item.title === objectiveParts[skill])
    if (!part?.responses.length) return { height: 0, label: '—', description: 'Sin datos', missing: true }
    const score = partScore(part)
    return { height: score.percentage, label: `${score.percentage}%`, description: `${score.correct} de ${score.total} aciertos`, missing: false }
  }

  if (!hasResponse(result, skill)) {
    return { height: 0, label: '—', description: skill === 'writing' ? 'Sin texto entregado' : 'Sin audio guardado', missing: true }
  }
  const criteria = criteriaFor(result, skill)
  const marks = result.review?.[skill]
  if (!criteria?.length || marks === undefined) return { height: 0, label: '—', description: 'Sin revisar', missing: true }
  const marked = criteria.filter(([aspect]) => marks.includes(aspect)).length
  return { height: 100 * marked / criteria.length, label: `${marked}/${criteria.length}`,
    description: `${marked} de ${criteria.length} criterios marcados`, missing: false }
}

function objectiveTips(recent: ExamResult[]): PracticeTip[] {
  const skills = (Object.keys(objectiveParts) as ObjectiveSkill[]).map(skill => {
    const responses = recent.flatMap(result => result.parts.find(part => part.title === objectiveParts[skill])?.responses ?? [])
    const correct = responses.filter(row => row.answer === row.correctAnswer).length
    const unanswered = responses.filter(row => !row.answer).length
    const total = responses.length
    return { skill, correct, unanswered, total, accuracy: total ? correct / total : 0 }
  }).filter(item => item.total > 0).sort((a, b) => a.accuracy - b.accuracy || b.unanswered - a.unanswered)

  const needsPractice = skills.filter(item => item.correct < item.total)
  return (needsPractice.length ? needsPractice.slice(0, 2) : skills.slice(0, 1)).map(item => {
    const count = `${item.correct} de ${item.total} aciertos`
    const reason = item.unanswered ? `${count}. Dejaste ${item.unanswered} ${item.unanswered === 1 ? 'pregunta' : 'preguntas'} sin responder.` : `${count}.`
    return { skill: item.skill, reason, action: objectiveActions[item.skill], target: item.skill }
  })
}

function reviewTip(recent: ExamResult[], skill: ReviewSkill): PracticeTip {
  const submissions = recent.filter(result => hasResponse(result, skill))
  const latest = recent[0]
  if (!hasResponse(latest, skill)) return {
    skill,
    reason: skill === 'writing' ? 'El último simulacro quedó sin texto.' : 'El último simulacro quedó sin audio.',
    action: reviewActions[skill], target: skill
  }
  if (latest.review?.[skill] === undefined) return {
    skill,
    reason: 'La respuesta del último simulacro está pendiente de revisar.',
    action: 'Abre ese intento y marca los criterios que cumpliste.', target: 'history'
  }

  const missed = new Map<string, { count: number; criterion: string }>()
  for (const result of submissions) {
    const marks = result.review?.[skill]
    if (!marks) continue
    for (const [aspect, criterion] of criteriaFor(result, skill) ?? []) {
      if (marks.includes(aspect)) continue
      const current = missed.get(aspect)
      missed.set(aspect, { count: (current?.count ?? 0) + 1, criterion: current?.criterion ?? criterion })
    }
  }
  const [aspect, detail] = [...missed.entries()].sort((a, b) => b[1].count - a[1].count)[0] ?? []
  return {
    skill,
    reason: detail ? `${aspect} quedó sin marcar en ${detail.count} ${detail.count === 1 ? 'autoevaluación' : 'autoevaluaciones'}.`
      : 'En tus revisiones recientes marcaste los criterios disponibles.',
    action: detail ? `Usa este criterio como guía: «${detail.criterion}»` : reviewActions[skill],
    target: skill
  }
}

export function buildPracticeTips(newestFirst: ExamResult[]): PracticeTip[] {
  const recent = newestFirst.slice(0, 3)
  if (!recent.length) return []
  return [...objectiveTips(recent), reviewTip(recent, 'writing'), reviewTip(recent, 'speaking')]
}
