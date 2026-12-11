export type WritingTask = {
  id: string
  title: string
  format: string
  scenario: string
  points: string[]
  minWords: number
  maxWords: number
  criteria: [aspect: string, criterion: string][]
  model: string[]
}

export const writingTasks: WritingTask[] = [
  {
    id: 'weekend-plan',
    title: 'Un fin de semana con un amigo',
    format: 'Correo informal',
    scenario: 'Your English-speaking friend Sam is visiting your city next month. Write an email to help Sam plan the visit.',
    points: [
      'Suggest two things you could do together.',
      'Explain why you recommend them.',
      'Tell Sam what to bring and ask a question about the visit.'
    ],
    minWords: 100,
    maxWords: 130,
    criteria: [
      ['Contenido', 'Propuse dos actividades, expliqué por qué y dije qué debe traer Sam.'],
      ['Registro', 'Usé un saludo cercano y cerré con una pregunta útil para organizar la visita.'],
      ['Organización', 'Separé las propuestas de los consejos prácticos en párrafos.'],
      ['Lengua', 'Usé expresiones de sugerencia como we could y un conector para explicar mis motivos.']
    ],
    model: [
      'Hi Sam,',
      'I’m really looking forward to your visit! On Saturday morning, we could go to the food market near my house. It’s a good place to try local dishes, and the stalls are usually quieter before noon.',
      'In the afternoon, we could walk to the viewpoint in the park. I recommend it because you can see the whole city from there. If it rains, we can visit the small history museum instead.',
      'Bring comfortable shoes and a light jacket because it gets cooler in the evening. What time does your bus arrive on Friday? I can meet you at the station.',
      'See you soon,\nAlex'
    ]
  },
  {
    id: 'damaged-order',
    title: 'Pedir ayuda con un pedido',
    format: 'Correo a atención al cliente',
    scenario: 'A lamp you ordered online arrived damaged. Write to customer service and explain what you need.',
    points: [
      'Identify the order and describe the damage.',
      'Explain how the problem affects you.',
      'Ask for a replacement or refund and ask what to do next.'
    ],
    minWords: 100,
    maxWords: 130,
    criteria: [
      ['Contenido', 'Incluí un dato del pedido, el daño, su consecuencia y la solución que prefiero.'],
      ['Registro', 'Pedí ayuda con un tono respetuoso y una pregunta cortés.'],
      ['Organización', 'Expliqué primero el problema y después solicité una solución.'],
      ['Lengua', 'Usé pasado para la entrega y una estructura como could you para la petición.']
    ],
    model: [
      'Dear Customer Service Team,',
      'I am writing about order 2846, a desk lamp that arrived on Tuesday. The box looked fine, but the base of the lamp was cracked. I have attached a photo so you can see the damage.',
      'I bought the lamp for my study desk, and I cannot use it because it does not stand securely. I would prefer a replacement if you have the same model in stock. Otherwise, I would like a refund.',
      'Could you please tell me whether I need to return the damaged lamp? If so, please let me know how to get a return label.',
      'Kind regards,\nAlex Rivera'
    ]
  },
  {
    id: 'cafe-review',
    title: 'Reseñar un lugar del barrio',
    format: 'Reseña',
    scenario: 'Write a review of a café, library or community centre you visited for a local website.',
    points: [
      'Say why you went and describe one good feature.',
      'Mention one drawback and give a specific example.',
      'Explain who might enjoy the place and why.'
    ],
    minWords: 90,
    maxWords: 120,
    criteria: [
      ['Contenido', 'Describí una ventaja, un inconveniente concreto y a quién le conviene el lugar.'],
      ['Registro', 'Escribí para alguien que está decidiendo si visitar el lugar.'],
      ['Organización', 'Terminé con una recomendación que se entiende por sí sola.'],
      ['Lengua', 'Usé un contraste como however o although y adjetivos que aportan detalles.']
    ],
    model: [
      'I went to Corner Café on Sunday because I needed somewhere quiet to read. The staff were friendly, and they helped me find a table near the window. I also liked that the menu included several inexpensive snacks.',
      'However, the café got busy around eleven. A group arrived at the next table, and it became hard to concentrate. The tables are close together, so I would not choose it for an online meeting.',
      'I would recommend Corner Café to anyone looking for a relaxed breakfast with a friend. If you want to work or read, try going before ten.'
    ]
  },
  {
    id: 'neighbourhood-forum',
    title: 'Proponer una mejora para el barrio',
    format: 'Publicación de foro',
    scenario: 'A neighbourhood forum is collecting ideas for improving a small public park. Write a post proposing one change.',
    points: [
      'Describe a problem you have noticed.',
      'Suggest a change and explain who would benefit.',
      'Invite neighbours to respond or help.'
    ],
    minWords: 100,
    maxWords: 130,
    criteria: [
      ['Contenido', 'Expliqué el problema, una propuesta viable y a quién beneficiaría.'],
      ['Registro', 'Invité a los vecinos a participar con una pregunta concreta.'],
      ['Organización', 'Presenté el problema, la propuesta y la invitación en ese orden.'],
      ['Lengua', 'Usé un modal como could o would y justifiqué la propuesta con una razón.']
    ],
    model: [
      'Has anyone else noticed how dark the path through Oak Park gets in the evening? I use it to walk home from the bus stop, but after sunset I often take a longer route because I cannot see the steps clearly.',
      'I think the council could add two lights near the steps and the main gate. That would help people who finish work late, and it could make the park easier to use in winter. We could ask the council to check those two spots before suggesting any bigger changes.',
      'Would anyone like to help me write a short proposal? If you use the path regularly, please share your experience.'
    ]
  },
  {
    id: 'missed-bus',
    title: 'Contar un imprevisto de camino',
    format: 'Relato breve',
    scenario: 'Write a short story that begins with “By the time I reached the bus stop, the bus had already left.”',
    points: [
      'Explain where you were going and why it mattered.',
      'Describe what you did after missing the bus.',
      'Finish by explaining the result or what you learned.'
    ],
    minWords: 100,
    maxWords: 130,
    criteria: [
      ['Contenido', 'Incluí la primera frase, el destino, la reacción al problema y el desenlace.'],
      ['Registro', 'Conté la experiencia desde el punto de vista de quien la vivió.'],
      ['Organización', 'Ordené los acontecimientos con conectores como at first, then o finally.'],
      ['Lengua', 'Mantuve los tiempos del pasado y usé un detalle concreto para situar la historia.']
    ],
    model: [
      'By the time I reached the bus stop, the bus had already left. I was on my way to my first day at a new job, and the next bus was not due for forty minutes.',
      'At first, I thought about calling a taxi, but my phone battery was almost dead. Then I noticed a bike hire station across the road. I still had enough battery to unlock a bike, so I rode along the river to the office.',
      'I arrived five minutes early, although my shirt was a little wet from the rain. Now I check the bus times before leaving home, and I always carry a charger.'
    ]
  }
]
