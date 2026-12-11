import type { Question } from './grammar'

type Exercise = [prompt: string, options: string[], answer: string, explanation: string]

export const listeningTranscript = 'Hi, this is a message for everyone joining the museum tour. We were going to meet at the main entrance at ten, but that entrance is closed for repairs. Please meet at the side entrance on King Street at ten thirty instead. Bring your student ID if you want the reduced ticket price. You can leave your lunch at home because we will eat at the museum café.'

const exercises: Record<string, Exercise[]> = {
  'present-perfect': [
    ['I ___ Ana since we started university.', ['knew', 'have known', 'know'], 'have known', 'Since señala el inicio de una situación que sigue vigente. Know se usa aquí en present perfect simple.'],
    ['We ___ the museum last Friday.', ['visited', 'have visited', 'have visit'], 'visited', 'Last Friday ubica la visita en un momento pasado terminado; por eso corresponde el past simple.']
  ],
  conditionals: [
    ['If the bus arrives on time, we ___ the first class.', ['would catch', 'caught', 'will catch'], 'will catch', 'La llegada puntual es una posibilidad real. El primer condicional combina if + presente con will + verbo base.'],
    ['If I lived closer, I ___ to class every day.', ['will walk', 'would walk', 'walked'], 'would walk', 'La situación es hipotética. El segundo condicional combina if + pasado con would + verbo base.']
  ],
  'relative-clauses': [
    ['This is the library ___ we study on Fridays.', ['who', 'where', 'which'], 'where', 'Where introduce el lugar donde sucede la acción. Aquí equivale a in which.'],
    ['¿En qué frase se puede eliminar that?', ['The book that I borrowed was useful.', 'The book that fell is mine.', 'The book that won was excellent.'], 'The book that I borrowed was useful.', 'I es el sujeto de borrowed y that es su objeto. En las otras frases that es el sujeto de fell o won.']
  ],
  collocations: [
    ['Could you ___ notes during the meeting?', ['make research', 'do', 'take'], 'take', 'Take notes es la combinación habitual para decir «tomar apuntes».'],
    ['Even a short practice session helps you ___ progress.', ['make', 'do', 'take'], 'make', 'En inglés se dice make progress. Do se usa en expresiones como do research.']
  ],
  travel: [
    ['¿Cómo preguntas si puedes cambiar tu reserva al sábado?', ['Could I change my booking to Saturday?', 'Did I book Saturday yesterday?', 'How long did the journey take?'], 'Could I change my booking to Saturday?', 'Could I…? formula una petición cortés y change my booking significa modificar la reserva.'],
    ['The train ___ took nearly four hours.', ['booking', 'journey', 'room'], 'journey', 'Journey se refiere al trayecto. Booking significa reserva y room, habitación.']
  ],
  reading: [
    ['“The shop ran out of bread by noon.” ¿Qué significa?', ['The shop had bread all afternoon.', 'The shop opened at noon.', 'There was no bread left by midday.'], 'There was no bread left by midday.', 'Run out of indica que se agotó algo y midday equivale a noon.'],
    ['Nina planned to drive but took the bus after hearing about roadworks. ¿Qué idea resume la frase?', ['Roadworks changed Nina’s travel plan.', 'Nina drove to see the roadworks.', 'Nina missed the bus.'], 'Roadworks changed Nina’s travel plan.', 'But marca el cambio: Nina pensaba conducir y terminó viajando en autobús al enterarse de las obras.']
  ],
  listening: [
    ['Where and when should the group meet?', ['At the main entrance at ten.', 'At the side entrance at ten thirty.', 'At the café at ten thirty.'], 'At the side entrance at ten thirty.', 'Instead introduce el plan definitivo: entrada lateral en King Street a las 10:30.'],
    ['What should you bring to pay less for the ticket?', ['A student ID.', 'Your lunch.', 'A museum map.'], 'A student ID.', 'Reduced ticket price se refiere al precio rebajado. El mensaje pide la identificación de estudiante para acceder al descuento.']
  ],
  writing: [
    ['¿Qué frase agradece una invitación en un correo informal?', ['To whom it may concern.', 'Thanks for inviting me!', 'I hereby acknowledge receipt.'], 'Thanks for inviting me!', 'Es una forma natural y directa de agradecerle la invitación a un amigo. Las otras dos frases tienen un registro formal.'],
    ['¿Qué cierre comprueba si la hora propuesta le viene bien al lector?', ['I had a great time yesterday.', 'The library has two floors.', 'Does four o’clock work for you?'], 'Does four o’clock work for you?', 'Work for you pregunta si una opción te conviene y menciona la hora concreta que hay que confirmar.']
  ],
  speaking: [
    ['“I prefer studying with a friend.” ¿Qué frase aporta una razón?', ['For example, last week we studied together.', 'Because we can explain difficult ideas to each other.', 'Do you study with friends?'], 'Because we can explain difficult ideas to each other.', 'Because introduce el motivo de tu preferencia. For example introduce un caso que puedes añadir después.'],
    ['¿Qué respuesta da un ejemplo concreto?', ['I usually study at home.', 'Studying at home is convenient.', 'For example, yesterday I revised ten words at my kitchen table.'], 'For example, yesterday I revised ten words at my kitchen table.', 'La frase menciona una ocasión concreta y explica qué hizo la persona y dónde.']
  ]
}

export function getResourceExercises(guideId: string): Question[] {
  return (exercises[guideId] ?? []).map(([prompt, options, answer, explanation], index) => ({
    id: `resource-${guideId}-${index + 1}`, prompt, options, answer, explanation
  }))
}
