export type Question = { id: string; prompt: string; options: string[]; answer: string; explanation: string }
export type GrammarModule = { id: number; phase: string; title: string; summary: string; formula: string; error: string; questions: Question[] }

const q = (id: string, prompt: string, options: string[], answer: string, explanation: string): Question => ({ id, prompt, options, answer, explanation })

export const grammarModules: GrammarModule[] = [
  { id: 1, phase: 'A1 / A2', title: 'Present Simple vs Present Continuous', summary: 'Rutinas, hechos y situaciones que están ocurriendo ahora.', formula: 'Simple: subject + base verb (he/she/it + -s). Continuous: subject + am/is/are + verb-ing.', error: 'Añadir -s al verbo principal después de does: Does she likes… ✗', questions: [
    q('g1a','My brother ___ to university every day.',['goes','is going','go'],'goes','Every day señala una rutina: presente simple; con he, el verbo lleva -s.'), q('g1b','Be quiet! The baby ___.',['sleeps','is sleeping','sleep'],'is sleeping','La acción ocurre ahora: be + verbo en -ing.'), q('g1c','___ you usually ___ coffee in the morning?',['Do / drink','Are / drinking','Does / drink'],'Do / drink','Las preguntas de rutina usan do + sujeto + verbo base.') ] },
  { id: 2, phase: 'A1 / A2', title: 'Past Simple vs Past Continuous', summary: 'Acciones terminadas y acciones en progreso en un momento pasado.', formula: 'Past simple: verb-ed / irregular. Past continuous: was/were + verb-ing.', error: 'Usar did y el pasado a la vez: Did you went? ✗ → Did you go?', questions: [
    q('g2a','I ___ dinner when the phone rang.',['cooked','was cooking','am cooking'],'was cooking','La acción larga en progreso usa past continuous; la interrupción va en past simple.'), q('g2b','They ___ the museum last Saturday.',['visited','were visiting','have visited'],'visited','Last Saturday es un tiempo pasado terminado.'), q('g2c','While we ___, it started to rain.',['walked','were walking','walk'],'were walking','While suele introducir la acción que estaba en progreso.') ] },
  { id: 3, phase: 'A1 / A2', title: 'Articles and Quantifiers', summary: 'Cuándo usar a/an, the o ningún artículo; expresar cantidades.', formula: 'a/an + singular contable; some/any + plural o incontable; much (incontable), many (plural).', error: 'No usar much con sustantivos contables en plural: much books ✗', questions: [
    q('g3a','There aren’t ___ apples left.',['much','many','a little'],'many','Apples es un plural contable; usamos many.'), q('g3b','I need ___ information before I decide.',['an','some','many'],'some','Information es incontable y empieza por sonido vocálico, pero no lleva a/an.'), q('g3c','Could you close ___ window, please?',['a','the','—'],'the','Se refiere a una ventana concreta que las personas pueden identificar.') ] },
  { id: 4, phase: 'A1 / A2', title: 'Future Forms', summary: 'Planes, predicciones, decisiones espontáneas y compromisos.', formula: 'will + base (decisión/predicción); be going to (plan); present continuous (arreglo confirmado).', error: 'Usar will para todo futuro, aunque ya exista un plan organizado.', questions: [
    q('g4a','Look at those clouds! It ___ rain.',['will','is going to','is'],'is going to','La evidencia visible favorece be going to.'), q('g4b','I think our team ___ win the match.',['is going to','will','is winning'],'will','Una opinión o predicción general suele usar will.'), q('g4c','We ___ Ana at the café at six; the table is booked.',['meet','are meeting','will meet'],'are meeting','Un arreglo confirmado usa presente continuo.') ] },
  { id: 5, phase: 'A1 / A2', title: 'Comparatives and Superlatives', summary: 'Comparar dos elementos y destacar uno dentro de un grupo.', formula: 'Short adj + -er / the + -est; more / the most + long adjective; as … as.', error: 'No combinar more con -er: more easier ✗ → easier.', questions: [
    q('g5a','This route is ___ than the old one.',['shorter','the shortest','more short'],'shorter','Se comparan dos rutas; short forma el comparativo con -er.'), q('g5b','It was ___ film I have seen this year.',['more exciting','the most exciting','most exciting'],'the most exciting','Un superlativo normalmente lleva the.'), q('g5c','My room is not ___ yours.',['as large as','larger as','as large than'],'as large as','La igualdad se construye as + adjetivo + as.') ] },
  { id: 6, phase: 'B1.1', title: 'Present Perfect Simple', summary: 'Experiencias y resultados conectados con el presente.', formula: 'have/has + past participle; ever/never, already/yet, just, for/since.', error: 'No usar el present perfect con un momento terminado como yesterday.', questions: [
    q('g6a','Have you ever ___ sushi?',['ate','eaten','eat'],'eaten','Después de have usamos el participio: eaten.'), q('g6b','She has lived here ___ 2022.',['for','since','during'],'since','Since introduce el punto de inicio.'), q('g6c','I haven’t finished the report ___.',['already','yet','just'],'yet','Yet es común en negativas para indicar que algo todavía no ha ocurrido.') ] },
  { id: 7, phase: 'B1.1', title: 'Past Simple vs Present Perfect', summary: 'Distinguir una fecha pasada terminada de una experiencia o resultado actual.', formula: 'Past simple + finished time. Present perfect + no finished time / present connection.', error: 'I have seen her yesterday ✗ → I saw her yesterday.', questions: [
    q('g7a','We ___ to Cuenca in 2023.',['have gone','went','go'],'went','In 2023 es un tiempo pasado terminado.'), q('g7b','He ___ three emails so far today.',['wrote','has written','writes'],'has written','So far today conecta el resultado con un periodo que sigue abierto.'), q('g7c','___ you ever ___ a famous person?',['Did / meet','Have / met','Have / meet'],'Have / met','Ever pregunta por una experiencia vital sin fecha específica.') ] },
  { id: 8, phase: 'B1.1', title: 'Modal Verbs', summary: 'Habilidad, permiso, obligación, consejo y posibilidad.', formula: 'modal + base verb (sin to ni -s); have to + base verb.', error: 'He can to swim ✗ → He can swim.', questions: [
    q('g8a','You ___ wear a helmet; it is the law.',['must','might','could'],'must','Must expresa una obligación fuerte.'), q('g8b','You ___ see a doctor if the pain continues.',['should','can','mustn’t'],'should','Should sirve para dar consejo.'), q('g8c','It ___ rain later, so take an umbrella.',['might','has to','mustn’t'],'might','Might expresa posibilidad, no certeza.') ] },
  { id: 9, phase: 'B1.1', title: 'Gerunds vs Infinitives', summary: 'Verbos que van seguidos de -ing o to + verbo.', formula: 'enjoy/avoid/finish + -ing; want/decide/hope + to + base verb.', error: 'Olvidar que algunos verbos cambian el significado: stop doing / stop to do.', questions: [
    q('g9a','Marta enjoys ___ new recipes.',['to try','trying','try'],'trying','Enjoy va seguido de gerundio.'), q('g9b','We decided ___ by train.',['travelling','travel','to travel'],'to travel','Decide va seguido de infinitivo con to.'), q('g9c','He stopped ___ because he was tired.',['to work','working','work'],'working','Stop working significa dejar de trabajar.') ] },
  { id: 10, phase: 'B1.2', title: 'Zero, First and Second Conditionals', summary: 'Reglas, posibilidades reales y situaciones hipotéticas.', formula: 'Zero: if + present, present. First: if + present, will + base. Second: if + past, would + base.', error: 'En la if-clause de first conditional no se usa will.', questions: [
    q('g10a','If water reaches 100°C, it ___.',['boils','will boil','would boil'],'boils','Una verdad general usa zero conditional.'), q('g10b','If I finish early, I ___ you.',['call','will call','would call'],'will call','Una posibilidad real futura usa first conditional.'), q('g10c','If I ___ more free time, I would learn Italian.',['have','had','will have'],'had','Una situación hipotética usa pasado simple en la if-clause.') ] },
  { id: 11, phase: 'B1.2', title: 'Passive Voice', summary: 'Enfocar la acción o el resultado cuando el agente no es importante.', formula: 'be (en el tiempo adecuado) + past participle; by + agent cuando importa.', error: 'Olvidar cambiar be para mantener el tiempo: The bridge built in 1990 ✗.', questions: [
    q('g11a','The bridge ___ in 1990.',['built','was built','is building'],'was built','Pasiva en pasado simple: was/were + participio.'), q('g11b','These phones ___ in Ecuador.',['make','are made','made'],'are made','El presente simple pasivo usa am/is/are + participio.'), q('g11c','The novel was written ___ Isabel Allende.',['with','by','from'],'by','By introduce al agente de la acción.') ] },
  { id: 12, phase: 'B1.2', title: 'Relative Clauses', summary: 'Añadir información para identificar personas, cosas y lugares.', formula: 'who (personas); which/that (cosas); where (lugares).', error: 'Usar what en vez de that/which para referirse a un sustantivo.', questions: [
    q('g12a','A nurse is a person ___ looks after patients.',['which','who','where'],'who','Who se refiere a personas.'), q('g12b','That is the café ___ we first met.',['where','who','which'],'where','Where puede introducir información sobre un lugar.'), q('g12c','I bought a phone ___ takes great photos.',['who','where','that'],'that','That puede referirse a una cosa.') ] },
  { id: 13, phase: 'B1.2', title: 'Past Perfect and Used to', summary: 'Ordenar dos acontecimientos pasados y hablar de hábitos anteriores.', formula: 'Past perfect: had + participle. Used to + base verb for past habits/states.', error: 'Después de did, usar use to: Did you use to…?', questions: [
    q('g13a','By the time we arrived, the film ___.',['started','had started','has started'],'had started','La película comenzó antes de que llegáramos: past perfect.'), q('g13b','I ___ walk to school when I was ten.',['used to','was use to','use to'],'used to','Used to describe un hábito pasado que ya no continúa.'), q('g13c','She had ___ her keys before she left.',['find','found','finding'],'found','Had requiere el participio pasado.') ] },
  { id: 14, phase: 'B1.2', title: 'Connectors, Phrasal Verbs and -ed/-ing', summary: 'Conectar ideas y elegir expresiones y adjetivos con precisión.', formula: 'because + clause; although + contrast; interested (feeling) / interesting (cause).', error: 'The film was bored ✗ → The film was boring; I was bored.', questions: [
    q('g14a','___ it was raining, we went for a walk.',['Although','Because','So'],'Although','Although presenta un contraste.'), q('g14b','The documentary was so ___. I learned a lot.',['interested','interesting','interest'],'interesting','Interesting describe algo que causa interés.'), q('g14c','Please ___ your homework before Friday.',['hand in','put off','look after'],'hand in','Hand in significa entregar.') ] }
]

const additionalQuestions: Record<number, Question[]> = {
  1: [
    q('g1d','Water ___ at 100°C.',['is boiling','boils','boil'],'boils','Un hecho científico general usa el presente simple.'),
    q('g1e','Why ___ you ___ my coat?',['do / wear','are / wearing','does / wear'],'are / wearing','La pregunta se refiere a lo que ocurre ahora: are + sujeto + -ing.'),
    q('g1f','My parents ___ TV in the evening.',['watch','are watching','watches'],'watch','Una rutina habitual usa watch en presente simple.'),
    q('g1g','This week, I ___ with my aunt while my flat is repaired.',['stay','am staying','stays'],'am staying','This week describe una situación temporal.'),
    q('g1h','Leo ___ spicy food, so he never orders curry.',['isn’t liking','doesn’t like','don’t like'],'doesn’t like','Like suele ser un verbo de estado; se usa en presente simple.'),
    q('g1i','What time ___ the lesson usually ___?',['is / starting','does / start','do / starts'],'does / start','Con does, el verbo principal permanece en forma base.'),
    q('g1j','Please wait. I ___ to the receptionist.',['talk','am talking','talks'],'am talking','La acción está ocurriendo en este momento.')
  ],
  2: [
    q('g2d','The lights went out while we ___ a film.',['watched','were watching','watch'],'were watching','La acción en progreso se expresa con were + watching.'),
    q('g2e','She ___ her phone on the bus yesterday.',['forgot','was forgetting','has forgotten'],'forgot','Yesterday marca una acción pasada terminada.'),
    q('g2f','What ___ you ___ at nine last night?',['did / do','were / doing','are / doing'],'were / doing','At nine last night pregunta por una acción en progreso.'),
    q('g2g','I ___ my ankle when I was playing basketball.',['hurt','was hurting','have hurt'],'hurt','La lesión puntual que interrumpe la actividad va en past simple.'),
    q('g2h','While Dad ___ the car, Mum prepared lunch.',['washed','was washing','washes'],'was washing','La acción de fondo con while usa past continuous.'),
    q('g2i','We ___ the train because we left home late.',['missed','were missing','miss'],'missed','Missed es un evento terminado en el pasado.'),
    q('g2j','The students ___ when the teacher came in.',['talked','were talking','are talking'],'were talking','La conversación ya estaba en curso cuando llegó el profesor.')
  ],
  3: [
    q('g3d','Would you like ___ orange or an apple?',['a','an','the'],'an','Orange comienza con sonido vocálico; usamos an.'),
    q('g3e','There is ___ milk in the fridge, but not much.',['a few','a little','many'],'a little','Milk es incontable; a little expresa una cantidad pequeña.'),
    q('g3f','We saw ___ interesting exhibition at the museum.',['a','an','the'],'an','Interesting comienza con sonido vocálico.'),
    q('g3g','How ___ people are coming to dinner?',['much','many','little'],'many','People es contable plural.'),
    q('g3h','I don’t have ___ free time this week.',['many','some','much'],'much','Free time se trata como incontable en esta frase negativa.'),
    q('g3i','___ sun rises in the east.',['A','An','The'],'The','The se usa con elementos únicos como the sun.'),
    q('g3j','There are ___ chairs for everyone.',['enough','too','much'],'enough','Enough indica que la cantidad es suficiente.')
  ],
  4: [
    q('g4d','I ___ my grandparents this Saturday; we arranged it yesterday.',['visit','am visiting','will visit'],'am visiting','Un plan organizado para una hora futura usa presente continuo.'),
    q('g4e','I’m thirsty. I ___ a glass of water.',['am going to get','will get','get'],'will get','Una decisión espontánea puede expresarse con will.'),
    q('g4f','She ___ study medicine after she graduates; she has applied already.',['will','is going to','is'],'is going to','La solicitud muestra un plan previo: be going to.'),
    q('g4g','The train ___ at 7:15 tomorrow morning.',['leaves','is leaving','will leave'],'leaves','Los horarios fijos suelen expresarse con presente simple.'),
    q('g4h','I promise I ___ anyone your secret.',['am not telling','won’t tell','don’t tell'],'won’t tell','Will se usa para promesas.'),
    q('g4i','They ___ a new sports centre next year; construction has begun.',['open','are opening','opened'],'are opening','Un arreglo confirmado puede usar presente continuo.'),
    q('g4j','Maybe our teacher ___ us extra time.',['gives','is going to giving','will give'],'will give','Will expresa una posibilidad o predicción sobre el futuro.')
  ],
  5: [
    q('g5d','Today is ___ than yesterday.',['hotter','more hot','the hottest'],'hotter','Hot duplica la consonante final antes de -er.'),
    q('g5e','This is ___ restaurant in our neighbourhood.',['better','the best','the better'],'the best','Best es el superlativo irregular de good.'),
    q('g5f','A train is usually ___ than a bus for long journeys.',['fast','faster','the fastest'],'faster','Se comparan dos medios de transporte.'),
    q('g5g','My new timetable is ___ stressful than the old one.',['less','least','few'],'less','Less + adjetivo expresa un grado menor.'),
    q('g5h','February is ___ month of the year.',['shorter','the shortest','the most short'],'the shortest','Short forma su superlativo con the + -est.'),
    q('g5i','This exercise is ___ difficult as the last one.',['as','more','most'],'as','La estructura de igualdad es as + adjetivo + as.'),
    q('g5j','Of the two designs, the blue one is ___.',['the most original','more original','the more original'],'more original','Para una comparación entre dos opciones usamos more + adjetivo.')
  ],
  6: [
    q('g6d','They have ___ arrived, so the meeting can begin.',['yet','just','ever'],'just','Just indica que algo ocurrió hace muy poco.'),
    q('g6e','Have you ___ booked the tickets?',['yet','since','for'],'yet','Yet es habitual al final de preguntas sobre algo esperado.'),
    q('g6f','I have known my best friend ___ ten years.',['since','for','from'],'for','For introduce una duración.'),
    q('g6g','She ___ never ___ abroad.',['has / travelled','did / travelled','have / travel'],'has / travelled','Present perfect con she: has + participio.'),
    q('g6h','We ___ that new restaurant twice this month.',['visited','have visited','are visiting'],'have visited','This month todavía puede estar abierto; se destaca la experiencia hasta ahora.'),
    q('g6i','Tom has ___ his homework, so he can go out.',['finish','finished','finishing'],'finished','Después de has usamos el participio finished.'),
    q('g6j','How long ___ you ___ in this city?',['did / live','have / lived','are / living'],'have / lived','How long pregunta por una situación que continúa hasta el presente.')
  ],
  7: [
    q('g7d','I ___ my keys, so I can’t open the door now.',['lost','have lost','was losing'],'have lost','El resultado (no poder abrir) importa ahora.'),
    q('g7e','We ___ our cousins two days ago.',['have seen','saw','see'],'saw','Two days ago es un momento pasado terminado.'),
    q('g7f','My parents ___ in Quito since 2018.',['lived','have lived','are living'],'have lived','Since 2018 conecta el inicio pasado con el presente.'),
    q('g7g','When ___ you ___ this laptop?',['have / bought','did / buy','do / buy'],'did / buy','When pide el momento; did + verbo base.'),
    q('g7h','She ___ her project last night and sent it to the teacher.',['has completed','completed','completes'],'completed','Last night es un tiempo terminado.'),
    q('g7i','I ___ never ___ snow before.',['did / see','have / seen','was / seeing'],'have / seen','Una experiencia sin fecha específica usa present perfect.'),
    q('g7j','We ___ here for an hour; the bus still hasn’t arrived.',['waited','have waited','wait'],'have waited','La espera comenzó antes y sigue conectada con el presente.')
  ],
  8: [
    q('g8d','You ___ park here; this space is for emergency vehicles.',['don’t have to','mustn’t','should'],'mustn’t','Mustn’t expresa prohibición.'),
    q('g8e','___ I borrow your dictionary for a moment?',['Must','Could','Should'],'Could','Could es una forma cortés de pedir permiso.'),
    q('g8f','When I was six, I ___ already swim.',['could','must','should'],'could','Could expresa habilidad en el pasado.'),
    q('g8g','We ___ wear a uniform at work; it is optional.',['mustn’t','don’t have to','couldn’t'],'don’t have to','Don’t have to indica que no es obligatorio.'),
    q('g8h','You look exhausted. You ___ take a short break.',['should','mightn’t','mustn’t'],'should','Should da un consejo.'),
    q('g8i','The museum ___ be closed today; let’s check its website.',['might','has to','mustn’t'],'might','Might expresa incertidumbre o posibilidad.'),
    q('g8j','Visitors ___ show their tickets before entering.',['have to','can to','should to'],'have to','Have to expresa una obligación o requisito externo.')
  ],
  9: [
    q('g9d','Please remember ___ the door before you leave.',['locking','to lock','lock'],'to lock','Remember to do significa no olvidar una acción futura.'),
    q('g9e','She finished ___ the report before lunch.',['write','to write','writing'],'writing','Finish va seguido de gerundio.'),
    q('g9f','They hope ___ a flat near the university.',['finding','find','to find'],'to find','Hope suele ir seguido de infinitivo con to.'),
    q('g9g','He avoided ___ about the difficult topic.',['talk','to talk','talking'],'talking','Avoid va seguido de gerundio.'),
    q('g9h','We stopped ___ some water on the way home.',['to buy','buying','buy'],'to buy','Stop to do significa detenerse para hacer otra acción.'),
    q('g9i','Would you mind ___ the window?',['to open','opening','open'],'opening','Mind va seguido de gerundio.'),
    q('g9j','I agreed ___ my neighbour move the table.',['helping','help','to help'],'to help','Agree suele ir seguido de infinitivo con to.')
  ],
  10: [
    q('g10d','If you heat ice, it ___.',['melts','will melt','would melt'],'melts','Una regla general usa zero conditional.'),
    q('g10e','If she studies tonight, she ___ the quiz tomorrow.',['passes','will pass','would pass'],'will pass','Una posibilidad real usa present simple + will.'),
    q('g10f','If we ___ earlier, we would catch the first bus.',['leave','left','will leave'],'left','Second conditional usa pasado simple en la if-clause.'),
    q('g10g','If people don’t sleep enough, they often ___ tired.',['feel','will feel','would feel'],'feel','Un resultado habitual general usa zero conditional.'),
    q('g10h','I would travel more if I ___ more money.',['have','had','will have'],'had','La situación hipotética lleva past simple después de if.'),
    q('g10i','If it rains this afternoon, we ___ the match indoors.',['play','will play','would play'],'will play','Un plan posible en el futuro usa first conditional.'),
    q('g10j','If I were you, I ___ the offer carefully.',['consider','will consider','would consider'],'would consider','If I were you suele ir con would para dar consejo hipotético.')
  ],
  11: [
    q('g11d','The invitations ___ yesterday.',['sent','were sent','are sent'],'were sent','Pasiva en pasado simple: were + participio.'),
    q('g11e','Rice ___ in many countries.',['grows','is grown','grew'],'is grown','Presente simple pasivo: is + participio.'),
    q('g11f','The new hospital ___ next year.',['will open','will be opened','opened'],'will be opened','Futuro pasivo: will be + participio.'),
    q('g11g','Spanish ___ in many parts of South America.',['speaks','is spoken','spoke'],'is spoken','Se enfoca el idioma; presente pasivo con is spoken.'),
    q('g11h','The road ___ at the moment, so use the other street.',['repairs','is being repaired','repaired'],'is being repaired','La acción está en progreso: is being + participio.'),
    q('g11i','The photographs were taken ___ my brother.',['by','from','with'],'by','By introduce a la persona que realiza la acción.'),
    q('g11j','The package ___ this morning.',['has delivered','was delivered','is delivering'],'was delivered','This morning aquí marca la entrega pasada; was + participio.')
  ],
  12: [
    q('g12d','That’s the teacher ___ helped me with my application.',['which','who','where'],'who','Who introduce información sobre una persona.'),
    q('g12e','This is the book ___ I told you about.',['where','who','that'],'that','That puede introducir una cláusula sobre una cosa.'),
    q('g12f','We visited the village ___ my grandmother was born.',['where','which','who'],'where','Where se refiere al lugar.'),
    q('g12g','A mechanic is someone ___ repairs cars.',['where','who','which'],'who','Someone representa a una persona.'),
    q('g12h','The app ___ we downloaded is free.',['who','where','which'],'which','Which puede referirse a una cosa.'),
    q('g12i','Is that the restaurant ___ serves vegan food?',['that','who','where'],'that','That puede especificar cuál restaurante.'),
    q('g12j','A library is a place ___ people can borrow books.',['which','where','who'],'where','Where introduce información sobre un lugar.')
  ],
  13: [
    q('g13d','After she ___ lunch, she went back to work.',['had eaten','ate','has eaten'],'had eaten','El almuerzo ocurrió primero; past perfect marca la acción anterior.'),
    q('g13e','I ___ have long hair when I was a child.',['used to','was used to','use'],'used to','Used to describe una situación o costumbre pasada.'),
    q('g13f','They had ___ the tickets before the price increased.',['buy','bought','buying'],'bought','Had va seguido del participio bought.'),
    q('g13g','He ___ play chess every weekend, but now he prefers football.',['used to','use to','was use to'],'used to','Used to contrasta el hábito pasado con el presente.'),
    q('g13h','The guests had left before we ___ at the party.',['arrive','arrived','had arrived'],'arrived','El evento posterior se expresa en past simple.'),
    q('g13i','Did your family ___ live near the beach?',['used to','use to','using to'],'use to','En una pregunta con did, la forma es use to.'),
    q('g13j','By 2019, the company ___ three new offices.',['opened','had opened','has opened'],'had opened','By 2019 sitúa el resultado antes de otro momento pasado.')
  ],
  14: [
    q('g14d','The instructions were confusing, so I felt ___.',['confusing','confused','confuse'],'confused','Confused describe cómo se siente una persona.'),
    q('g14e','We missed the bus. ___, we arrived late.',['However','As a result','Although'],'As a result','As a result introduce una consecuencia.'),
    q('g14f','She ___ her little brother while their parents were away.',['looked after','gave up','turned on'],'looked after','Look after significa cuidar de alguien.'),
    q('g14g','I was tired, ___ I went to bed early.',['although','so','because'],'so','So conecta una causa con su resultado.'),
    q('g14h','The news was ___. Everyone wanted to know more.',['excited','exciting','excite'],'exciting','Exciting describe algo que provoca emoción.'),
    q('g14i','We had to ___ the meeting until Monday.',['put off','find out','take after'],'put off','Put off significa aplazar.'),
    q('g14j','I stayed at home ___ I wasn’t feeling well.',['because','although','however'],'because','Because introduce la razón.')
  ]
}

for (const module of grammarModules) module.questions.push(...(additionalQuestions[module.id] ?? []))
