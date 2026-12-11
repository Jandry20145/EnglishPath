import type { Question } from './grammar'

export type ReadingLesson = {
  id: string
  title: string
  format: string
  situation: string
  paragraphs: string[]
  questions: Question[]
}

function question(id: string, prompt: string, options: [string, string, string], correct: 0 | 1 | 2, explanation: string): Question {
  return { id, prompt, options, answer: options[correct], explanation }
}

export const readingLessons: ReadingLesson[] = [
  {
    id: 'study-habits',
    title: 'Making time for what matters',
    format: 'Relato',
    situation: 'Vida universitaria',
    paragraphs: [
      'When Valeria started university, she wanted to join every club and accept every invitation. She believed that successful students were always busy. After a few months, she felt tired and found it difficult to concentrate in class. Her grades were lower than she expected, so she decided to change the way she used her time.',
      'First, Valeria wrote down her priorities. She chose two important goals for the semester: improving her English and completing a science project. She still wanted to spend time with friends, but she began to plan those activities instead of saying yes immediately. She also started studying in short sessions. After twenty-five minutes, she took a short break and then returned to her work.',
      'The biggest surprise was that she had more free time, not less. Because she knew what she needed to do, she worried less about unfinished tasks. Her project was presented at a student exhibition, and she felt more confident speaking in English. Valeria says that planning does not mean filling every hour. It means choosing what matters and leaving room to rest. Now she shares her method with new students, although she reminds them that everyone needs to find a routine that works for them.'
    ],
    questions: [
      question('r1', 'What was Valeria’s main problem at first?', ['She had too many activities and felt tired.', 'She did not have any friends at university.', 'She could not choose a science course.'], 0, 'En el primer párrafo, Valeria acepta cada invitación. Después se siente cansada y le cuesta concentrarse.'),
      question('r2', 'Which two goals did she choose?', ['Travelling and finding a job.', 'Improving English and finishing a science project.', 'Joining clubs and meeting new people.'], 1, 'El segundo párrafo enumera sus dos prioridades: mejorar su inglés y completar un proyecto de ciencias.'),
      question('r3', 'What did Valeria do after studying for twenty-five minutes?', ['She took a short break.', 'She went to an exhibition.', 'She changed to a different subject.'], 0, 'La frase “she took a short break and then returned to her work” indica que descansaba unos minutos y luego retomaba el estudio.'),
      question('r4', 'What happened after she planned her time?', ['She had less free time.', 'She worried less about unfinished tasks.', 'She stopped seeing her friends.'], 1, 'El último párrafo explica que, al saber qué tenía pendiente, Valeria se preocupaba menos por las tareas sin terminar.'),
      question('r5', 'What is the writer’s main message?', ['All students should follow one exact schedule.', 'Planning helps people choose priorities and protect time to rest.', 'University students should avoid clubs.'], 1, 'El mensaje combina dos ideas del cierre: elegir lo importante y reservar espacio para descansar.')
    ]
  },
  {
    id: 'building-repairs',
    title: 'Water repairs on Tuesday',
    format: 'Aviso',
    situation: 'Convivencia en un edificio',
    paragraphs: [
      'On Tuesday, water will be turned off in the north wing of Maple Court from 9 a.m. until around 1 p.m. A repair team needs to replace a pipe in the basement. Flats in the south wing will still have water, although residents there may hear some noise in the morning.',
      'If you live in the north wing, fill a jug the night before and avoid starting a washing machine just before nine. The small bathroom next to reception will remain open during the work. Please use the main entrance rather than the basement stairs, which the repair team will need to keep clear.',
      'The finishing time is an estimate. If the work takes longer than expected, reception will send a text message by midday. When the water comes back, run the cold tap for about a minute. If the water is still cloudy after that, contact reception rather than trying to adjust the pipes yourself.'
    ],
    questions: [
      question('read-repairs-1', 'Who needs to store water before Tuesday morning?', ['Everyone who lives at Maple Court.', 'Residents of the south wing only.', 'Residents of the north wing.'], 2, 'El primer párrafo indica que el corte afecta al ala norte. El ala sur solo podría oír ruido.'),
      question('read-repairs-2', 'How should residents enter while the team is working?', ['Through the main entrance.', 'Via the basement stairs.', 'Through the bathroom near reception.'], 0, 'Rather than indica que se debe usar la entrada principal en lugar de las escaleras del sótano.'),
      question('read-repairs-3', 'What does “an estimate” mean in this notice?', ['A time that cannot change.', 'An approximate time.', 'A time that has already passed.'], 1, 'Around y el aviso sobre posibles retrasos indican que la hora de finalización es aproximada.'),
      question('read-repairs-4', 'What should you do if the water stays cloudy after running the cold tap?', ['Wait until the following Tuesday.', 'Adjust the pipes in the basement.', 'Contact reception.'], 2, 'El aviso da dos pasos: deja correr el agua fría cerca de un minuto y contacta con recepción si sigue turbia.')
    ]
  },
  {
    id: 'weekend-invitation',
    title: 'A different plan for Sunday',
    format: 'Correo informal',
    situation: 'Planes con amigos',
    paragraphs: [
      'Hi Elena,',
      'I know we planned to go cycling on Sunday, but the riverside path is closed for repairs and the road beside it is too busy. I found an alternative: the local food market is running a free cooking demonstration at eleven. We can watch it and then have lunch in the square if the weather stays dry.',
      'Would you mind meeting me at the market entrance at half past ten? Places for the demonstration are limited, and the organisers give out tickets on the day. I checked whether we could book online, but the website only lists the timetable. If there are no tickets left, we can look around the market and visit the bookshop afterwards.',
      'Let me know by Saturday evening if that works for you. I’ll bring a blanket for lunch, so you only need to bring something to drink. If it rains, we can eat at the café instead.',
      'See you soon,\nSam'
    ],
    questions: [
      question('read-invite-1', 'Why does Sam suggest a different activity?', ['The usual cycling route is closed and the nearby road is busy.', 'Elena has decided to sell her bicycle.', 'The food market is closing for repairs.'], 0, 'El correo da dos motivos para cambiar de plan: el sendero junto al río está cerrado y la carretera alternativa tiene mucho tráfico.'),
      question('read-invite-2', 'Why does Sam want to meet at 10:30?', ['The cooking demonstration starts at 10:30.', 'They need to collect limited tickets in person.', 'The bookshop closes before eleven.'], 1, 'La demostración comienza a las once, pero los cupos son limitados y las entradas se reparten ese mismo día.'),
      question('read-invite-3', 'What is the plan if all the tickets are gone?', ['Try to book the demonstration online.', 'Go cycling beside the river.', 'Explore the market and then visit the bookshop.'], 2, 'Sam propone recorrer el mercado y después ir a la librería si no consiguen entradas.'),
      question('read-invite-4', 'What does Sam ask Elena to bring?', ['A drink.', 'A blanket.', 'Lunch for both of them.'], 0, 'Sam ya llevará la manta y le dice a Elena que solo necesita llevar algo para beber.')
    ]
  },
  {
    id: 'repair-cafe',
    title: 'Before you throw it away',
    format: 'Artículo',
    situation: 'Reparaciones y consumo',
    paragraphs: [
      'When Luis’s desk lamp stopped working, he planned to buy a new one. A neighbour told him about a repair café at the community centre, so he decided to take the lamp there first. The event happens once a month and is run by volunteers. People bring broken objects and sit with someone who can help them discover what went wrong.',
      'The volunteer who helped Luis found a loose connection inside the plug. She showed him how she checked it and told him which replacement part to buy. The café had basic tools, but it did not have the part, so Luis bought it nearby and returned later that morning. His lamp was working again before lunch.',
      'The café cannot fix everything, and visitors may have to wait for a volunteer with the right experience. Luis still recommends it. He enjoyed finding out how the lamp worked and realised that he did not need to replace it just because it had stopped working.'
    ],
    questions: [
      question('read-repair-cafe-1', 'What is the main purpose of the repair café?', ['To sell new household items.', 'To help visitors understand and repair broken items.', 'To collect objects for a recycling company.'], 1, 'El primer párrafo describe a voluntarios que ayudan a descubrir el problema, y el caso de Luis muestra cómo colaboran para repararlo.'),
      question('read-repair-cafe-2', 'Why did Luis leave and then come back?', ['He had to wait until the centre opened.', 'He went home to find a different lamp.', 'He needed to buy a part the café did not have.'], 2, 'El café tenía herramientas, pero no el repuesto. Luis salió a comprarlo y regresó esa misma mañana.'),
      question('read-repair-cafe-3', 'What does the article say about waiting?', ['A suitable volunteer may not be available immediately.', 'All visitors must leave their objects for a month.', 'Only people with an appointment can wait inside.'], 0, 'May have to wait indica que a veces toca esperar hasta que esté libre alguien con la experiencia adecuada.'),
      question('read-repair-cafe-4', 'What did Luis gain besides a working lamp?', ['A job at the community centre.', 'A better understanding of how the lamp worked.', 'A free set of tools to take home.'], 1, 'El último párrafo dice que disfrutó aprendiendo cómo funcionaba su lámpara.')
    ]
  },
  {
    id: 'work-shift',
    title: 'Can we swap shifts?',
    format: 'Mensajes',
    situation: 'Organización en el trabajo',
    paragraphs: [
      'Marta: Hi Ben, could you take my Saturday morning shift? My driving test was moved to that morning, and the next available date is in six weeks. I can cover your Sunday afternoon shift in return.',
      'Ben: I could start at ten on Saturday, but your shift begins at nine. My sister needs a lift to the station first. I’m happy to stay an hour later if the shop needs me.',
      'Marta: Thanks. Priya is already opening the shop and says she can handle the first hour alone. I’ll ask our manager to confirm before we change anything on the rota. Could you send me the exact hours of your Sunday shift?',
      'Ben: It’s from one until five. By the way, I’m supposed to check the new price labels before the shop closes. If the manager approves the swap, I’ll leave the list beside the till.',
      'Marta: Great. I’ll message you as soon as I hear back. Until then, let’s both keep our original shifts.'
    ],
    questions: [
      question('read-shift-1', 'Why does Marta want to swap shifts?', ['She needs to take her sister to the station.', 'She wants to work fewer hours.', 'Her driving test now takes place during her shift.'], 2, 'Marta explica que cambiaron su examen de conducir al sábado por la mañana, cuando debía trabajar.'),
      question('read-shift-2', 'How might the shop cover the first hour on Saturday?', ['Priya can work alone until Ben arrives.', 'Marta can open the shop and leave at ten.', 'The shop will open an hour late.'], 0, 'Ben puede llegar a las diez y Priya dice que puede encargarse sola de la primera hora.'),
      question('read-shift-3', 'What would Marta need to do during the Sunday shift?', ['Give Ben’s sister a lift.', 'Check the new price labels before closing.', 'Prepare the rota for the next six weeks.'], 1, 'Ben menciona esa tarea de su turno y dice que dejará la lista junto a la caja si aprueban el cambio.'),
      question('read-shift-4', 'What can we infer at the end of the conversation?', ['The manager has rejected the request.', 'The new shifts are already on the rota.', 'The swap is still waiting for approval.'], 2, 'As soon as I hear back y until then muestran que la respuesta del manager sigue pendiente y los turnos todavía no cambian.')
    ]
  }
]
