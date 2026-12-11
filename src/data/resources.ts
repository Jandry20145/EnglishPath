export type StudyGuide = {
  id: string
  category: string
  title: string
  rule: string
  examples: [string, string][]
  tip: string
  practice: string
  model: string
}

export const studyGuides: StudyGuide[] = [
  {
    id: 'present-perfect', category: 'Gramática', title: 'Present perfect y past simple',
    rule: 'Usa have/has + participio para experiencias sin una fecha concreta y acciones que siguen conectadas con el presente. Usa el pasado simple cuando sitúas la acción en un periodo terminado.',
    examples: [['I’ve visited Cuenca twice.', 'He visitado Cuenca dos veces. No digo cuándo.'], ['I visited Cuenca last July.', 'Visité Cuenca en julio pasado. El periodo ya terminó.']],
    tip: 'Usa since con el punto de inicio (since 2022) y for con la duración (for two years).',
    practice: 'Completa: I ___ (know) Marta since 2022. We ___ (meet) at university in 2022.',
    model: 'I have known Marta since 2022. We met at university in 2022.'
  },
  {
    id: 'conditionals', category: 'Gramática', title: 'Primer y segundo condicional',
    rule: 'Para una posibilidad real, usa if + presente, will + verbo base. Para imaginar una situación poco probable o hipotética, usa if + pasado, would + verbo base.',
    examples: [['If I finish early, I’ll call you.', 'Si termino temprano, te llamaré.'], ['If I had more time, I’d take a cooking class.', 'Si tuviera más tiempo, tomaría un curso de cocina.']],
    tip: 'En estas estructuras, will y would suelen ir en la cláusula del resultado.',
    practice: 'Imagina que vives cerca de tu universidad. Escribe cómo cambiaría tu rutina.',
    model: 'If I lived near my university, I would walk to class every morning.'
  },
  {
    id: 'relative-clauses', category: 'Gramática', title: 'Oraciones de relativo',
    rule: 'Usa who para personas, which para cosas y where para lugares. That puede sustituir a who o which en oraciones que identifican a la persona o cosa.',
    examples: [['The woman who teaches us lives nearby.', 'La mujer que nos enseña vive cerca.'], ['This is the café where we first met.', 'Este es el café donde nos conocimos.']],
    tip: 'En “The book that I bought”, puedes omitir that porque es el objeto. En “The book that won”, debes mantenerlo porque es el sujeto.',
    practice: 'Une las frases: I bought a laptop. The laptop has a long battery life.',
    model: 'I bought a laptop that has a long battery life.'
  },
  {
    id: 'collocations', category: 'Vocabulario', title: 'Combinaciones con make, do y take',
    rule: 'Aprende estas expresiones como unidades. La combinación de palabras suele importar tanto como conocer el significado de cada una.',
    examples: [['I made a mistake while doing my homework.', 'Cometí un error mientras hacía los deberes.'], ['Let’s take a break before we make a decision.', 'Tomemos un descanso antes de tomar una decisión.']],
    tip: 'Agrupa y repite expresiones como make progress, do research y take notes.',
    practice: 'Completa con make, do o take: ___ progress, ___ research, ___ notes.',
    model: 'make progress, do research, take notes.'
  },
  {
    id: 'travel', category: 'Vocabulario', title: 'Viajes, reservas y cambios',
    rule: 'Trip suele referirse a un viaje concreto; journey destaca el trayecto. Book a room es reservar una habitación y change a booking es modificar una reserva.',
    examples: [['Could I change my booking to Friday?', '¿Podría cambiar mi reserva al viernes?'], ['The journey took three hours because the train was delayed.', 'El trayecto duró tres horas porque el tren se retrasó.']],
    tip: 'Practica preguntas corteses con Could I…? o Would it be possible to…?',
    practice: 'Pide cambiar una reserva del sábado al domingo y pregunta si hay algún cargo.',
    model: 'Could I change my booking from Saturday to Sunday? Is there an extra charge?'
  },
  {
    id: 'reading', category: 'Comprensión', title: 'Lectura: idea principal y detalles',
    rule: 'Lee el título y la primera frase de cada párrafo para anticipar la idea principal. Después busca el fragmento que responde a cada pregunta y comprueba si expresa la misma idea con otras palabras.',
    examples: [['The shop ran out of bread by noon.', 'La tienda ya no tenía pan al mediodía.'], ['By midday, there was no bread left.', 'Es una paráfrasis con el mismo significado.']],
    tip: 'Si una opción repite una palabra del texto, revisa también quién hizo la acción y cuándo.',
    practice: 'Lee: “Nina planned to drive, but she took the bus after hearing about roadworks.” ¿Cómo viajó Nina y por qué?',
    model: 'She took the bus because she heard about roadworks.'
  },
  {
    id: 'listening', category: 'Comprensión', title: 'Escucha: instrucciones y correcciones',
    rule: 'En una primera escucha identifica quién habla y para qué. En la segunda anota lugares, horas y cambios. Expresiones como actually, instead y rather than pueden anunciar una corrección.',
    examples: [['Meet us at the back entrance, rather than the main gate.', 'Nos vemos en la entrada trasera en vez de la puerta principal.'], ['The tour starts at ten. Actually, make that ten thirty.', 'La hora definitiva es las diez y media.']],
    tip: 'Anota el dato definitivo junto a lo que describe: “tour: 10:30”, por ejemplo.',
    practice: 'Escucha mentalmente esta instrucción: “Bring your ID on Friday. Actually, bring it on Thursday.” ¿Qué debes llevar y cuándo?',
    model: 'Bring your ID on Thursday.'
  },
  {
    id: 'writing', category: 'Expresión', title: 'Escritura: correo informal',
    rule: 'Saluda, explica por qué escribes y dedica un párrafo corto a cada punto importante. Termina con una pregunta o una despedida adecuada para la relación con el destinatario.',
    examples: [['Hi Mia, thanks for inviting me to your party!', 'Abre el correo con un saludo y responde a la invitación.'], ['Could I bring something to eat? See you soon!', 'Cierra con una pregunta útil y una despedida natural.']],
    tip: 'Antes de guardar, comprueba que el lector encontrará fecha, lugar o acción en los párrafos que correspondan.',
    practice: 'Propón un encuentro, explica el motivo y pregunta si la hora le conviene a tu amigo.',
    model: 'Hi Leo, would you like to meet at the library at four? We could review our notes before the exam. Does that time work for you? See you soon!'
  },
  {
    id: 'speaking', category: 'Expresión', title: 'Expresión oral: respuesta, razón y ejemplo',
    rule: 'Empieza con una respuesta directa. Añade una razón y un ejemplo concreto. Si necesitas pensar, usa una pausa breve o una frase como “Let me think for a moment.”',
    examples: [['I prefer studying in the morning because I can concentrate better.', 'Respuesta y razón.'], ['For example, I usually review vocabulary before breakfast.', 'Ejemplo concreto que apoya la razón.']],
    tip: 'Practica una respuesta de 30 a 45 segundos. Escúchate y comprueba que las tres partes se entienden.',
    practice: 'Responde en voz alta: Do you prefer studying alone or with other people?',
    model: 'I prefer studying with a friend because we can explain difficult ideas to each other. For example, last week we helped each other revise for a grammar quiz.'
  }
]
