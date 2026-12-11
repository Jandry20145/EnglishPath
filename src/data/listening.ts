import type { Question } from './grammar'

type ListeningLesson = {
  id: string
  title: string
  situation: string
  transcript: string
  questions: Question[]
}

function question(id: string, prompt: string, options: string[], answerIndex: number, explanation: string): Question {
  return { id, prompt, options, answer: options[answerIndex], explanation }
}

export const listeningLessons: ListeningLesson[] = [
  {
    id: 'study-group', title: 'A change of plans', situation: 'Mensaje de un grupo de estudio',
    transcript: 'Hi, this is a message for Daniel. The study group will meet on Thursday, not Wednesday, because the library is closing early for maintenance. Please bring your notes about the environment project. We will meet in Room 204 at half past four. If you cannot come, send me a message before lunchtime. I have already printed the article, so you do not need to bring a copy. See you there!',
    questions: [
      question('l1', 'When will the study group meet?', ['Wednesday', 'Thursday', 'Friday'], 1, 'El mensaje corrige la fecha: Thursday, not Wednesday.'),
      question('l2', 'Why was the meeting changed?', ['The library is closing early.', 'The room is being painted.', 'The group leader is ill.'], 0, 'La biblioteca cierra antes de lo habitual por mantenimiento.'),
      question('l3', 'What should Daniel bring?', ['A printed article', 'Notes about the environment project', 'A laptop for the group'], 1, 'Daniel debe llevar sus apuntes del proyecto. La persona que llama ya imprimió el artículo.')
    ]
  },
  {
    id: 'train-delay', title: 'The next train', situation: 'Aviso de transporte',
    transcript: 'Attention, passengers travelling to Brookfield. The eleven fifteen train has been cancelled because of a signal problem. Your ticket is valid on the eleven forty service, which will leave from platform six rather than platform two. If you are travelling to Milton, stay on the train until Brookfield and change there. The replacement train does not stop at Milton directly. If you decide not to travel today, you can ask for a refund at the ticket office next to the main entrance. Please keep your original ticket.',
    questions: [
      question('listen-train-1', 'Which train can passengers take with the same ticket?', ['The 11:15 service', 'The 11:40 service', 'The 12:40 service'], 1, 'Your ticket is valid on the eleven forty service indica que no hace falta comprar otro billete para ese tren.'),
      question('listen-train-2', 'Where will the replacement train leave from?', ['Platform two', 'Platform four', 'Platform six'], 2, 'Rather than contrasta el andén correcto, el seis, con el andén anterior, el dos.'),
      question('listen-train-3', 'What do passengers going to Milton need to do?', ['Change trains at Brookfield.', 'Get off before Brookfield.', 'Buy a second ticket at the entrance.'], 0, 'El tren de reemplazo no para directamente en Milton. Deben cambiar de tren en Brookfield.')
    ]
  },
  {
    id: 'appointment', title: 'Moving an appointment', situation: 'Mensaje de un centro de salud',
    transcript: 'Hello, this is Green Street Dental Clinic calling about your appointment on Tuesday. Your dentist will be attending a training course in the morning, so we can offer you two alternatives. You can come at four fifteen on Tuesday with the same dentist, or at nine on Wednesday with another member of our team. If you choose Tuesday, please arrive ten minutes early to update your contact details. Call us by Monday at noon to confirm. After that, we may offer the appointments to someone else.',
    questions: [
      question('listen-appointment-1', 'Why is the original appointment unavailable?', ['The clinic is moving.', 'The dentist has a training course.', 'The patient cancelled it.'], 1, 'Will be attending a training course explica por qué el dentista no está disponible esa mañana.'),
      question('listen-appointment-2', 'Which option keeps the same dentist?', ['Wednesday at nine', 'Tuesday at nine', 'Tuesday at four fifteen'], 2, 'El mensaje dice with the same dentist justo después de la opción del martes a las 4:15.'),
      question('listen-appointment-3', 'When should the patient call to confirm?', ['By Monday at noon', 'Ten minutes before the appointment', 'On Wednesday morning'], 0, 'By Monday at noon es el plazo para llamar. Los diez minutos de antelación se refieren a llegar a la cita del martes.')
    ]
  },
  {
    id: 'parcel-delivery', title: 'A missed delivery', situation: 'Mensaje de una empresa de reparto',
    transcript: 'Hi, this is North Road Deliveries. We tried to deliver your parcel this morning, but nobody was available to sign for it. We can try again on Friday between two and five. If that is inconvenient, you can collect it from our service counter inside the supermarket from tomorrow afternoon. Bring the email with your collection code and a photo ID. The counter stays open until seven, except on Sundays, when it closes at four. We will keep the parcel there for five working days.',
    questions: [
      question('listen-parcel-1', 'Why was the parcel not delivered?', ['The address was incomplete.', 'Nobody could sign for it.', 'The parcel was damaged.'], 1, 'Nobody was available to sign for it significa que no había nadie que pudiera firmar la recepción.'),
      question('listen-parcel-2', 'What do you need to collect the parcel?', ['A receipt and a bank card', 'A neighbour and the original box', 'A collection code and a photo ID'], 2, 'El mensaje pide el correo con el código de recogida y una identificación con foto.'),
      question('listen-parcel-3', 'What is different about the counter on Sundays?', ['It closes at four.', 'It opens at seven.', 'It does not open.'], 0, 'Except on Sundays señala la excepción: el domingo cierra a las cuatro en vez de a las siete.')
    ]
  },
  {
    id: 'community-class', title: 'A cooking workshop', situation: 'Información de un centro comunitario',
    transcript: 'Welcome to the Riverside community centre. If you are here for the Saturday cooking workshop, please check in at reception before going upstairs. The lesson starts at ten, but we ask everyone to arrive at quarter to ten so we can divide you into groups. All ingredients are included in the price. You only need to bring a container for the food you make. If you have a food allergy, tell the instructor before the lesson begins. The café downstairs sells drinks, but there is free drinking water in the kitchen.',
    questions: [
      question('listen-workshop-1', 'When should participants arrive?', ['At ten', 'At ten fifteen', 'At nine forty-five'], 2, 'Quarter to ten son las 9:45. La clase empieza a las diez, pero se pide llegar antes para formar grupos.'),
      question('listen-workshop-2', 'What should participants bring?', ['Their own ingredients', 'A container for the food', 'A bottle of drinking water'], 1, 'Los ingredientes van incluidos. Solo se pide un recipiente para llevarse la comida preparada.'),
      question('listen-workshop-3', 'Who should participants tell about a food allergy?', ['The instructor', 'The café assistant', 'The other members of their group'], 0, 'El aviso dice tell the instructor before the lesson begins. Hay que avisar al instructor antes de empezar.')
    ]
  }
]
