export type SpeakingScenario = {
  id: string
  title: string
  role: string
  prompt: string
  steps: string[]
  model: string
  review: [aspect: string, criterion: string][]
}

export const speakingScenarios: SpeakingScenario[] = [
  {
    id: 'learning-a-skill',
    title: 'Aprender una habilidad',
    role: 'Describe un objetivo personal durante una conversación.',
    prompt: 'Tell me about a skill you would like to learn. Why is it useful to you, and how could you practise it?',
    steps: ['Name the skill and say why you chose it.', 'Give a concrete way to practise.', 'Explain how you would know you are improving.'],
    model: 'I’d like to learn how to cook a few simple meals because I often get home late and order food. I could start by making one new dish every Sunday. For example, I could cook a vegetable soup and ask my sister for feedback. After a month, I’d like to be able to make dinner without following a recipe every time.',
    review: [
      ['Contenido', 'Dije qué quiero aprender, por qué me sirve y cómo lo practicaría.'],
      ['Organización', 'Conecté la razón con un ejemplo concreto y una meta.'],
      ['Lengua', 'Usé expresiones como I’d like to o I could para hablar de planes.'],
      ['Claridad', 'Se distinguen la habilidad y el ejemplo aunque hable a un ritmo natural.']
    ]
  },
  {
    id: 'meet-a-friend',
    title: 'Cambiar un plan',
    role: 'Deja un mensaje de voz para un amigo.',
    prompt: 'You agreed to meet a friend this afternoon, but you have to stay at work. Leave a voice message with a new suggestion.',
    steps: ['Apologise and explain what changed.', 'Suggest a new time and place.', 'Ask your friend to confirm.'],
    model: 'Hi Maya, I’m sorry, but I can’t meet you at four today. A colleague is ill, so I need to stay at work until five. Could we meet at six instead? The café near the station is open until eight, and it’s easy to get there from work. Let me know if that suits you. If you’re busy this evening, I’m free tomorrow after lunch.',
    review: [
      ['Contenido', 'Expliqué el cambio y propuse una hora y un lugar concretos.'],
      ['Registro', 'Me disculpé con naturalidad y pedí que me confirmaran el plan.'],
      ['Lengua', 'Usé una propuesta cortés, por ejemplo Could we meet…?'],
      ['Claridad', 'Pronuncié las dos horas con claridad para evitar confusiones.']
    ]
  },
  {
    id: 'wrong-order',
    title: 'Corregir un pedido',
    role: 'Habla con la persona que te atiende en una cafetería.',
    prompt: 'You ordered a hot drink with oat milk, but you received a cold drink with regular milk. Explain the mix-up and politely ask for a solution.',
    steps: ['Describe what you ordered and what arrived.', 'Say what you would like the staff to do.', 'Ask a practical follow-up question.'],
    model: 'Excuse me, I think there’s been a mix-up with my order. I asked for a hot latte with oat milk, but this one is cold and it seems to have regular milk. Could you make a new one with oat milk, please? I’m happy to wait a few minutes. If you’ve run out of oat milk, could I have a black coffee instead? Thanks for checking.',
    review: [
      ['Contenido', 'Distinguí el pedido original de lo que recibí y pedí una solución.'],
      ['Registro', 'Mantuve un tono cortés al explicar el problema.'],
      ['Lengua', 'Usé pasado para el pedido y could para pedir ayuda.'],
      ['Claridad', 'Se entienden bien la temperatura y el tipo de leche.']
    ]
  },
  {
    id: 'find-the-station',
    title: 'Pedir indicaciones',
    role: 'Pide ayuda a una persona en la calle.',
    prompt: 'You cannot find the train station, and your train leaves in twenty minutes. Ask for directions and check whether walking is a good option.',
    steps: ['Say where you need to go and when your train leaves.', 'Ask for a route and the estimated walking time.', 'Check what to do if walking will take too long.'],
    model: 'Excuse me, could you tell me how to get to the train station? I’m looking for the entrance near platform three, and my train leaves in twenty minutes. Is it far from here on foot? If I go straight past the shops, which street should I turn into? If the walk takes more than ten minutes, do you know where I can get a taxi? Thank you for your help.',
    review: [
      ['Contenido', 'Mencioné el destino y el tiempo disponible, y pregunté por una alternativa.'],
      ['Organización', 'Hice primero la pregunta general y luego pedí detalles de la ruta.'],
      ['Lengua', 'Usé expresiones como on foot, go straight o turn into con sentido.'],
      ['Claridad', 'Se distinguen los números y los puntos de referencia.']
    ]
  },
  {
    id: 'shift-request',
    title: 'Cambiar un turno',
    role: 'Habla con tu supervisor sobre tu horario.',
    prompt: 'You need to attend an appointment during your Friday shift. Explain the situation to your supervisor and offer a way to cover your hours.',
    steps: ['Explain which part of the shift is affected.', 'Offer a realistic alternative.', 'Ask how to confirm the change.'],
    model: 'Could I talk to you about my shift on Friday? I have a dentist appointment at two, so I won’t be able to start at one as usual. I can come in at four and stay until closing, or I could cover the first few hours on Saturday instead. I’ve checked that both times are free in my schedule. Which option would be more helpful, and should I confirm it by email?',
    review: [
      ['Contenido', 'Dije qué turno se afecta y ofrecí una forma de compensar las horas.'],
      ['Registro', 'Pedí autorización con un tono profesional y respetuoso.'],
      ['Lengua', 'Usé expresiones como won’t be able to, could o instead.'],
      ['Claridad', 'Pronuncié de forma diferenciada los días y las horas propuestos.']
    ]
  },
  {
    id: 'recommend-a-place',
    title: 'Recomendar un lugar',
    role: 'Aconseja a un visitante que solo tiene una tarde libre.',
    prompt: 'A visitor asks where to spend a free afternoon in your city. Recommend one place, explain what they can do there, and give one practical tip.',
    steps: ['Name and briefly describe the place.', 'Give a reason and an example of what to do there.', 'Offer a tip about transport, timing or weather.'],
    model: 'I’d recommend the park beside the river. It’s a good place to spend an afternoon because you can walk somewhere quiet without leaving the city. For example, you could follow the path to the old bridge and stop for coffee on the way back. I’d take the bus rather than drive, because parking fills up quickly. If it looks like rain, the small museum near the bridge is a good alternative.',
    review: [
      ['Contenido', 'Recomendé un lugar, di una razón y añadí un consejo práctico.'],
      ['Organización', 'Presenté el lugar antes de explicar cómo aprovechar la visita.'],
      ['Lengua', 'Usé una recomendación y conectores para relacionar mis ideas.'],
      ['Claridad', 'El visitante puede identificar el lugar y entender el consejo al escucharme.']
    ]
  }
]
