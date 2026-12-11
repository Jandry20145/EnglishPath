import { Exam } from './Exam'
import { ExamProgress } from './ExamProgress'
import { SpeakingRoom } from './SpeakingRoom'
import { WritingStudio } from './WritingStudio'
import { Reading } from './Reading'
import { readingLessons } from './data/reading'
import { Listening } from './Listening'
import { QuestionCard } from './QuestionCard'
import { Resources } from './Resources'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, ArrowDownToLine, ArrowLeft, ArrowRight, BookOpen, Bookmark, Brain, CheckCircle2, ChevronDown, Clock3, FileText, Headphones, Home, Lightbulb, Menu, Mic, Moon, Play, Save, Search, Settings, ShieldCheck, Sun, Target, Trash2, Volume2, X } from 'lucide-react'
import { db, exportBackup, importBackup } from './db'
import { grammarModules } from './data/grammar'
import glossaries from '../public/content/glossaries.json'

type Page = 'dashboard' | 'grammar' | 'vocabulary' | 'reading' | 'listening' | 'writing' | 'speaking' | 'exam' | 'mistakes' | 'settings' | 'resources'
type Glossary = { unit: number; title: string; source: string; pageCount: number; rawText: string }
type Card = { id: string; term: string; meaning: string; category: string; lesson: string }
const menu: { id: Page; label: string; icon: typeof Home; group?: string }[] = [
  { id: 'dashboard', label: 'Inicio', icon: Home }, { id: 'grammar', label: 'Grammar Academy', icon: BookOpen, group: 'Aprender' },
  { id: 'resources', label: 'Recursos', icon: Lightbulb },
  { id: 'vocabulary', label: 'Vocabulary Lab', icon: Bookmark }, { id: 'reading', label: 'Reading Lab', icon: FileText }, { id: 'listening', label: 'Listening Lab', icon: Headphones },
  { id: 'writing', label: 'Writing Studio', icon: Save }, { id: 'speaking', label: 'Speaking Room', icon: Mic },
  { id: 'exam', label: 'Simulacro', icon: Target, group: 'Preparación' }, { id: 'mistakes', label: 'Cuaderno de errores', icon: Brain },
  { id: 'settings', label: 'Ajustes y respaldo', icon: Settings }
]

function extractCards(documents: Glossary[]): Card[] {
  const cards: Card[] = []
  for (const doc of documents) {
    let pending: { term: string; meaning: string; category: string } | undefined
    let category = 'Vocabulario general'; let lesson = 'Lesson A'
    const flush = () => { if (pending?.term) cards.push({ id: `u${doc.unit}-${cards.length}`, ...pending, lesson }); pending = undefined }
    for (const raw of doc.rawText.split(/\r?\n/)) {
      const line = raw.trim()
      if (!line) continue
      if (/^[•▪◦]\s*/.test(line)) {
        flush()
        const body = line.replace(/^[•▪◦]\s*/, '')
        const split = body.match(/^(.+?)\s(?:–|—|→|\s-\s)\s*(.+)$/)
        pending = { term: split?.[1]?.trim() ?? body, meaning: split?.[2]?.trim() ?? '', category }
      } else if (pending && !/^(Unit\s+\d+|GLOSSARY|Glossary|LESSON|Lesson)/i.test(line)) {
        pending.meaning = `${pending.meaning} ${line}`.trim()
      } else {
        flush()
        const lessonHeading=line.match(/(?:lesson\s+([ABC])|glossary\s+\d+([ABC])|unit\s+\d+\s+lesson\s+([ABC]))/i)
        if(lessonHeading) lesson=`Lesson ${(lessonHeading[1]??lessonHeading[2]??lessonHeading[3]).toUpperCase()}`
        if (!/^(Unit\s+\d+|GLOSSARY|Glossary|LESSON|Lesson|B1\.2|B1 Vocabulary)/i.test(line)) category = line.replace(/[:(].*$/, '').trim() || category
      }
    }
    flush()
  }
  return cards.filter(card => card.term.length < 90 && card.meaning.length < 400)
}

const glossaryDocs = glossaries as Glossary[]
const cards = extractCards(glossaryDocs)
function useLocalData() {
  const [attempts, setAttempts] = useState(0); const [correct, setCorrect] = useState(0); const [mistakes, setMistakes] = useState(0); const [writingCount, setWritingCount] = useState(0); const [todayAttempts,setTodayAttempts]=useState(0); const [topicsCovered,setTopicsCovered]=useState(0); const [practiceDays,setPracticeDays]=useState(0); const [nextTopic,setNextTopic]=useState(grammarModules[0].title); const [weaknesses,setWeaknesses]=useState<{topic:string;count:number}[]>([])
  const refresh = async () => { const start=new Date();start.setHours(0,0,0,0); const [all,m,w,t] = await Promise.all([db.attempts.toArray(), db.mistakes.toArray(), db.writings.count(),db.attempts.where('createdAt').aboveOrEqual(start.toISOString()).count()]); const grouped=new Map<string,number>();for(const item of m)grouped.set(item.topic,(grouped.get(item.topic)??0)+item.count);setAttempts(all.length); setCorrect(all.filter(item=>item.correct).length); setMistakes(m.length); setWritingCount(w);setTodayAttempts(t);setTopicsCovered(grammarModules.filter(module=>all.some(attempt=>attempt.topic===module.title)).length);setPracticeDays(new Set(all.map(item=>new Date(item.createdAt).toLocaleDateString())).size);setNextTopic(grammarModules.find(module=>!all.some(attempt=>attempt.topic===module.title))?.title??grammarModules[0].title);setWeaknesses([...grouped].map(([topic,count])=>({topic,count})).sort((a,b)=>b.count-a.count)) }
  useEffect(() => { void refresh() }, [])
  return { attempts, correct, mistakes, writingCount, todayAttempts, topicsCovered, practiceDays, nextTopic, weaknesses, refresh }
}

export default function App() {
  const [page, setActivePage] = useState<Page>('dashboard'); const [mobileOpen, setMobileOpen] = useState(false)
  const [examHistory, setExamHistory] = useState(false)
  const [dark, setDark] = useState(localStorage.getItem('englishpath-theme') === 'dark')
  const [dailyGoal, setDailyGoal] = useState(Number(localStorage.getItem('englishpath-goal') ?? 20))
  const [passThreshold, setPassThreshold] = useState(Number(localStorage.getItem('englishpath-pass-threshold') ?? 80))
  const local = useLocalData()
  function setPage(next: Page) {
    setExamHistory(false)
    setActivePage(next)
  }
  function openExamHistory() {
    setExamHistory(true)
    setActivePage('exam')
  }
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem('englishpath-theme', dark ? 'dark' : 'light') }, [dark])
  const active = menu.find(item => item.id === page)!
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark">e</div><div><b>EnglishPath</b><span>YOUR B1.2 ROUTE</span></div><button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú"><X size={17}/></button></div>
      <div className="profile-mini"><div className="avatar">EP</div><div><b>Mi espacio</b><span>Ruta personalizada · B1.2</span></div><ChevronDown size={15}/></div>
      <nav>{menu.map(item => <div key={item.id}>{item.group && <p className="nav-group">{item.group}</p>}<button className={`nav-item ${page===item.id?'active':''}`} onClick={() => { setPage(item.id); setMobileOpen(false) }}><item.icon size={17}/><span>{item.label}</span>{item.id==='mistakes'&&local.mistakes>0&&<em>{local.mistakes}</em>}</button></div>)}</nav>
      <div className="sidebar-bottom"><div className="exam-reminder"><div className="eyebrow">FECHA OBJETIVO</div><b>23 dic 2026</b><span>Examen de ubicación</span></div><p className="private-note"><ShieldCheck size={14}/> Tu progreso permanece en este dispositivo.</p></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Menu size={19}/></button><div className="breadcrumbs"><span>EnglishPath</span><span>/</span><b>{active.label}</b></div><div className="top-actions"><div className="streak-pill"><span>✦</span> {local.practiceDays?`${local.practiceDays} días de práctica`:'Empieza tu racha'}</div><button className="icon-button" onClick={() => setDark(v=>!v)} aria-label="Cambiar tema">{dark?<Sun size={17}/>:<Moon size={17}/>}</button><div className="avatar small">EP</div></div></header>
      <div className="page-content">
        {page==='dashboard'&&<Dashboard local={local} setPage={setPage} dailyGoal={dailyGoal} openExamHistory={openExamHistory}/>}
        {page==='resources'&&<Resources refresh={local.refresh}/>}
        {page==='grammar'&&<GrammarPage refresh={local.refresh} threshold={passThreshold}/>}
        {page==='vocabulary'&&<VocabularyPage refresh={local.refresh}/>}
        {page==='reading'&&<Reading refresh={local.refresh}/>}
        {page==='listening'&&<Listening refresh={local.refresh}/>}
        {page==='writing'&&<WritingStudio refresh={local.refresh}/>}
        {page==='speaking'&&<SpeakingRoom/>}
        {page==='exam'&&<Exam refresh={local.refresh} initialHistory={examHistory}/>}
        {page==='mistakes'&&<MistakesPage/>}
        {page==='settings'&&<SettingsPage dailyGoal={dailyGoal} setDailyGoal={setDailyGoal} passThreshold={passThreshold} setPassThreshold={setPassThreshold} dark={dark} setDark={setDark} refresh={local.refresh}/>}
      </div>
      <footer className="app-footer"><span>ENGLISHPATH · ACADEMIA PERSONAL</span><span>Offline-first <i/> Datos privados en este dispositivo</span></footer>
    </main>
  </div>
}

function PageTitle({eyebrow,title,sub,aside}:{eyebrow:string;title:string;sub:string;aside?:React.ReactNode}) { return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{sub}</p></div>{aside}</div> }
function StatCard({label,value,detail,icon:Icon,tone}:{label:string;value:string|number;detail:string;icon:typeof Activity;tone:string}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}</div></div> }
function Dashboard({local,setPage,dailyGoal,openExamHistory}:{local:ReturnType<typeof useLocalData>;setPage:(p:Page)=>void;dailyGoal:number;openExamHistory:()=>void}) {
  const daysLeft = Math.max(0,Math.ceil((new Date('2026-12-23T00:00:00-05:00').getTime()-Date.now())/86400000))
  const accuracy = local.attempts?Math.round(local.correct/local.attempts*100):0
  return <>
    <div className="welcome-row"><PageTitle eyebrow="MI PLAN DE ESTUDIO · OBJETIVO B1.2" title="Hola, vamos paso a paso." sub="Una práctica enfocada hoy te acerca a tu examen."/><div className="date-chip"><Clock3 size={16}/><b>{daysLeft}</b><span>días para el examen</span></div></div>
    <section className="hero-card"><div className="hero-copy"><div className="hero-kicker"><span className="live-dot"/> TU RUTA PERSONAL</div><h2>Tu próxima sesión<br/><em>empieza aquí.</em></h2><p>Consolida gramática, vocabulario y comprensión con una práctica corta que se adapta a tus errores.</p><button className="button primary" onClick={()=>setPage('grammar')}>Continuar aprendizaje <ArrowRight size={16}/></button></div><div className="hero-progress"><div className="ring" style={{'--progress':`${Math.round(local.topicsCovered/14*100)}%`} as React.CSSProperties}><div><b>{Math.round(local.topicsCovered/14*100)}%</b><span>DE LA RUTA</span></div></div><span>Módulos con práctica</span><small>{local.topicsCovered} de 14 · sin nota de dominio</small></div><div className="hero-decoration one"/><div className="hero-decoration two"/></section>
    <div className="stats-grid"><StatCard label="Ejercicios" value={local.attempts} detail="respuestas registradas" icon={Activity} tone="lavender"/><StatCard label="Precisión" value={`${accuracy}%`} detail="aciertos acumulados" icon={Target} tone="mint"/><StatCard label="Temas por repasar" value={local.mistakes} detail="errores guardados" icon={Brain} tone="amber"/><StatCard label="Textos guardados" value={local.writingCount} detail="en tu Writing Studio" icon={FileText} tone="blue"/></div>
    <ExamProgress onNavigate={target => {
      if (target === 'history') openExamHistory()
      else setPage(target)
      window.scrollTo(0, 0)
    }} />
    <div className="dashboard-grid"><section className="panel continue-panel"><div className="panel-head"><div><span className="eyebrow">CONTINUE LEARNING</span><h3>Elige tu práctica de hoy</h3></div><button className="text-button" onClick={()=>setPage('grammar')}>Ver ruta <ArrowRight size={14}/></button></div><div className="continue-card" onClick={()=>setPage(local.weaknesses.length?'mistakes':'grammar')} role="button" tabIndex={0}><div className="continue-icon"><BookOpen size={20}/></div><div className="grow"><b>{local.weaknesses[0]?`Repasa: ${local.weaknesses[0].topic}`:`Siguiente: ${local.nextTopic}`}</b><span>{local.weaknesses.length?'Cuaderno de errores · práctica dirigida':'Grammar · B1.2 · 10 preguntas'}</span><div className="mini-progress"><i style={{width:`${Math.min(100,local.attempts*5)}%`}}/></div></div><ArrowRight size={17}/></div><div className="skill-list">{[['Grammar',local.attempts?`${Math.min(100,local.attempts*3)}%`:'Comienza'],['Vocabulary',`${cards.length} palabras`],['Reading',`${readingLessons.length} textos B1.2`],['Listening','Audio del navegador']].map(([name,value])=><div className="skill-row" key={name}><span>{name}</span><b>{value}</b></div>)}</div></section><section className="panel goal-panel"><div className="panel-head"><div><span className="eyebrow">DAILY GOAL</span><h3>Tu compromiso diario</h3></div><div className="goal-icon"><Target size={18}/></div></div><div className="goal-number"><b>{Math.min(local.todayAttempts,dailyGoal)}</b><span>de {dailyGoal} ejercicios hoy</span></div><div className="goal-bar"><i style={{width:`${Math.min(100,local.todayAttempts/dailyGoal*100)}%`}}/></div><p>Un objetivo pequeño y constante ayuda a sostener el progreso.</p><button className="button subtle full" onClick={()=>setPage('settings')}>Ajustar mi meta <ArrowRight size={15}/></button></section></div>
    <div className="dashboard-bottom"><div className="soft-callout"><div className="callout-icon"><Lightbulb size={18}/></div><div><b>Tu cuaderno crece contigo</b><span>Los errores de las prácticas se guardan para que puedas volver a ellos.</span></div><button className="text-button" onClick={()=>setPage('mistakes')}>Revisar <ArrowRight size={14}/></button></div>{local.weaknesses.length?<div className="weakness-card"><div className="weakness-head"><span className="eyebrow">YOUR WEAKNESSES</span><button className="text-button" onClick={()=>setPage('mistakes')}>Revisar todo <ArrowRight size={13}/></button></div>{local.weaknesses.slice(0,2).map(item=><div className="weakness-row" key={item.topic}><span>{item.topic}</span><b>{item.count} {item.count===1?'error':'errores'}</b></div>)}</div>:<span className="small-muted">Tus cifras reflejan únicamente la actividad real en este navegador.</span>}</div>
  </>
}

function GrammarPage({refresh,threshold}:{refresh:()=>Promise<void>;threshold:number}) {
  const [selected,setSelected]=useState(0);const [latest,setLatest]=useState<Map<string,boolean>>(new Map());const [loading,setLoading]=useState(true)
  const load=async()=>{const rows=await db.attempts.orderBy('createdAt').reverse().toArray();const map=new Map<string,boolean>();for(const row of rows){if(!map.has(row.exerciseId))map.set(row.exerciseId,row.correct)}setLatest(map);setLoading(false)}
  useEffect(()=>{void load()},[])
  const scores=grammarModules.map(item=>{const answered=item.questions.filter(question=>latest.has(question.id));const right=answered.filter(question=>latest.get(question.id)).length;return {answered:answered.length,right,passed:answered.length===item.questions.length&&right/item.questions.length*100>=threshold}})
  let unlocked=0;for(let i=0;i<scores.length-1;i++){if(scores[i].passed)unlocked=i+1;else break}
  const safeSelected=Math.min(selected,unlocked);const module=grammarModules[safeSelected];const score=scores[safeSelected]
  const refreshProgress=async()=>{await load();await refresh()}
  return <><PageTitle eyebrow="GRAMMAR ACADEMY · 14 MÓDULOS" title="Construye tu base gramatical." sub={`Avanza desde A1/A2 hasta B1.2. Completa las 10 preguntas de un módulo con ${threshold}% para desbloquear el siguiente.`}/><div className="grammar-layout"><aside className="module-list">{grammarModules.map((item,index)=><button key={item.id} disabled={index>unlocked} className={`module-item ${safeSelected===index?'chosen':''}`} onClick={()=>setSelected(index)}><span className="module-num">{String(item.id).padStart(2,'0')}</span><span className="module-label"><small>{item.phase} · {scores[index].answered}/{item.questions.length}{scores[index].passed?' · Completado':index>unlocked?' · Bloqueado':''}</small><b>{item.title}</b></span>{scores[index].passed?<CheckCircle2 size={14}/>:index>unlocked?<ShieldCheck size={14}/>:<ArrowRight size={14}/>}</button>)}</aside><section className="module-content"><div className="module-banner"><div className="module-tag">MODULE {String(module.id).padStart(2,'0')} <span>·</span> {module.phase} {loading?'· Cargando progreso':''}</div><h2>{module.title}</h2><p>{module.summary}</p><div className="formula-box"><span>ESTRUCTURA CLAVE</span><b>{module.formula}</b></div></div><div className="error-note"><div><Lightbulb size={17}/></div><p><b>Error frecuente</b><span>{module.error}</span></p></div><div className="section-heading"><div><span className="eyebrow">MODULE EVALUATION</span><h3>Prueba y revisa tus respuestas</h3></div><span className="count-pill">{score.answered}/{module.questions.length} respondidas · {score.right} correctas</span></div><div className="question-stack">{module.questions.map((question,index)=><QuestionCard key={question.id} question={question} topic={module.title} refresh={refreshProgress} compact={index>0}/>)}</div>{score.passed&&<div className="success-inline"><CheckCircle2 size={15}/> Módulo aprobado con el umbral actual. El siguiente ya está disponible.</div>}</section></div></>
}

function VocabularyPage({refresh}:{refresh:()=>Promise<void>}) {
  const [unit,setUnit]=useState(7); const [lesson,setLesson]=useState('all'); const [index,setIndex]=useState(0); const [show,setShow]=useState(false); const [query,setQuery]=useState(''); const [status,setStatus]=useState('')
  const lessons=useMemo(()=>Array.from(new Set(cards.filter(card=>card.id.startsWith(`u${unit}-`)).map(card=>card.lesson))).sort(),[unit])
  const unitCards=useMemo(()=>cards.filter(card=>card.id.startsWith(`u${unit}-`)&&(lesson==='all'||card.lesson===lesson)&&(!query||`${card.term} ${card.meaning}`.toLowerCase().includes(query.toLowerCase()))),[unit,lesson,query])
  const card=unitCards[index%Math.max(1,unitCards.length)]
  useEffect(()=>{setIndex(0);setShow(false)},[unit,lesson,query])
  const saveState=async(state:'known'|'learning'|'difficult')=>{if(!card)return;const old=await db.vocabulary.get(card.id);const repetitions=state==='known'?(old?.repetitions??0)+1:0;const interval=state==='known'?(repetitions===1?1:repetitions===2?6:Math.round((old?.interval??6)*(old?.ease??2.5))):1;const progress={id:card.id,state,repetitions,interval,ease:Math.max(1.3,(old?.ease??2.5)+(state==='difficult'?-0.2:state==='known'?0.1:0)),dueAt:new Date(Date.now()+interval*86400000).toISOString(),updatedAt:new Date().toISOString()};await db.vocabulary.put(progress);setStatus(state);await refresh();setTimeout(()=>setStatus(''),1400)}
  const next=()=>{setShow(false);setStatus('');setIndex(v=>(v+1)%Math.max(1,unitCards.length))}
  return <><PageTitle eyebrow="VOCABULARY LAB · GLOSARIOS B1.2" title="Palabras que se quedan." sub="Tus tarjetas vienen de los glosarios que compartiste. Repasa por unidad y lección; marca qué necesitas volver a estudiar."/><div className="toolbar-row"><div className="unit-tabs">{glossaryDocs.map(doc=><button key={doc.unit} className={unit===doc.unit?'selected':''} onClick={()=>{setUnit(doc.unit);setLesson('all')}}>Unit {doc.unit}</button>)}</div><label className="search-field"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar en la unidad"/></label><select className="lesson-select" aria-label="Filtrar por lección" value={lesson} onChange={e=>setLesson(e.target.value)}><option value="all">Todas las lecciones</option>{lessons.map(item=><option key={item} value={item}>{item}</option>)}</select></div><div className="vocab-layout"><div className="flashcard-area"><div className="flashcard-meta"><span>UNIT {unit} · {card?.lesson??'B1.2'}</span><span>{unitCards.length?index+1:0} / {unitCards.length}</span></div>{card?<div className={`flashcard ${show?'revealed':''}`}><div className="card-glow"/><div className="card-category">{card.category}</div><div className="card-term">{card.term}</div><div className="card-divider"/>{show?<div className="card-meaning">{card.meaning||'Consulta el glosario original de esta unidad para ver su definición.'}</div>:<div className="card-hint">Piensa en el significado antes de revelar la respuesta.</div>}<button className="button light-button" onClick={()=>setShow(v=>!v)}>{show?'Ocultar significado':'Revelar significado'} <ChevronDown size={15}/></button><div className="flashcard-footer"><span><Volume2 size={15}/> Pronunciación del navegador</span><button className="text-button white" onClick={()=>{if('speechSynthesis'in window){const utterance=new SpeechSynthesisUtterance(card.term);utterance.lang='en-GB';speechSynthesis.speak(utterance)}}}>Escuchar <Play size={12}/></button></div></div>:<div className="empty-state">No se encontraron palabras para esa búsqueda.</div>}<div className="card-controls"><button className="button subtle" onClick={()=>{setIndex(v=>(v-1+unitCards.length)%Math.max(1,unitCards.length));setShow(false)}}><ArrowLeft size={15}/> Anterior</button><button className="button subtle" onClick={next}>Siguiente <ArrowRight size={15}/></button></div>{show&&card&&<div className="recall-controls"><span>¿Cómo te fue?</span><button onClick={()=>void saveState('difficult')} className="recall difficult">Difícil</button><button onClick={()=>void saveState('learning')} className="recall learning">Repasar</button><button onClick={()=>void saveState('known')} className="recall known">La sé</button>{status&&<small>Progreso guardado</small>}</div>}</div><aside className="panel unit-info"><span className="eyebrow">FUENTE ACADÉMICA</span><h3>Organizado por unidad y lección</h3><p>Se conservan los encabezados y el orden del material. Puedes explorar cada unidad completa o filtrar por lección.</p><div className="unit-pages">{glossaryDocs.map(doc=><div key={doc.unit}><span>Unit {doc.unit}</span><b>{doc.pageCount} páginas</b></div>)}</div><div className="algorithm-note"><Brain size={16}/><span><b>Repaso adaptativo</b> Intervalos de 1 y 6 días; luego aumenta según las respuestas correctas.</span></div><span className="source-note">{{7:'Life events & goals',8:'Arts, culture & sport',9:'Education & careers',10:'Choices & services',11:'Technology & discoveries',12:'Travel & experiences'}[unit]}</span></aside></div></>
}

function MistakesPage() {
  const [rows,setRows]=useState<{id?:number;topic:string;prompt:string;answer:string;correctAnswer:string;explanation:string;createdAt:string;count:number}[]>([])
  const reload=async()=>setRows(await db.mistakes.orderBy('createdAt').reverse().toArray())
  useEffect(()=>{void reload()},[])
  const clear=async()=>{await db.mistakes.clear();await reload()}
  return <><PageTitle eyebrow="MISTAKE NOTEBOOK · REPASO DIRIGIDO" title="Tus errores se convierten en práctica." sub="Cada respuesta incorrecta queda registrada con su explicación y número de repeticiones." aside={rows.length>0?<button className="button subtle" onClick={()=>void clear()}><Trash2 size={14}/> Limpiar cuaderno</button>:null}/>{rows.length?<div className="mistake-list">{rows.map(row=><article className="panel mistake-card" key={row.id}><div className="mistake-head"><span className="topic-chip">{row.topic}</span><span className="mistake-count">{row.count} {row.count===1?'error':'errores'}</span></div><h3>{row.prompt}</h3><div className="mistake-answers"><div className="your-answer"><small>TU RESPUESTA</small><b>{row.answer||'Sin respuesta'}</b></div><ArrowRight size={15}/><div className="right-answer"><small>RESPUESTA CORRECTA</small><b>{row.correctAnswer}</b></div></div><p className="explanation-text">{row.explanation}</p><span className="small-muted">{new Date(row.createdAt).toLocaleString()}</span></article>)}</div>:<div className="empty-panel"><div className="empty-icon"><CheckCircle2 size={25}/></div><h2>Aún no hay errores guardados.</h2><p>Al enviar una respuesta incorrecta en Grammar, Reading o Listening, la verás aquí con una explicación.</p></div>}</>
}

function SettingsPage({dailyGoal,setDailyGoal,passThreshold,setPassThreshold,dark,setDark,refresh}:{dailyGoal:number;setDailyGoal:(n:number)=>void;passThreshold:number;setPassThreshold:(n:number)=>void;dark:boolean;setDark:(v:boolean)=>void;refresh:()=>Promise<void>}) {
  const [status,setStatus]=useState('');const fileInput=useRef<HTMLInputElement>(null)
  const exportData=async()=>{const data=await exportBackup();const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download=`englishpath-backup-${new Date().toISOString().slice(0,10)}.json`;anchor.click();URL.revokeObjectURL(url);setStatus('Respaldo exportado. Guarda el archivo en un lugar seguro.')}
  const readFile=async(file:File)=>{try{const data=JSON.parse(await file.text());if(!window.confirm('La importación reemplazará el progreso actual. ¿Quieres continuar?'))return;await importBackup(data);setDark(localStorage.getItem('englishpath-theme')==='dark');setDailyGoal(Number(localStorage.getItem('englishpath-goal')??20));setPassThreshold(Number(localStorage.getItem('englishpath-pass-threshold')??80));await refresh();setStatus('Respaldo importado correctamente.')}catch(error){setStatus(error instanceof Error?error.message:'No se pudo leer el respaldo.')}}
  return <><PageTitle eyebrow="PREFERENCIAS · DATOS LOCALES" title="Tu espacio, a tu manera." sub="Ajusta tu rutina y administra el progreso que se guarda en este dispositivo."/><div className="settings-grid"><section className="panel settings-panel"><span className="eyebrow">STUDY PREFERENCES</span><h3>Objetivos y apariencia</h3><label className="setting-row"><span><b>Meta diaria de ejercicios</b><small>Úsala como guía; el progreso sigue registrándose automáticamente.</small></span><select value={dailyGoal} onChange={e=>{const goal=Number(e.target.value);setDailyGoal(goal);localStorage.setItem('englishpath-goal',String(goal))}}>{[5,10,15,20,30,40].map(n=><option key={n} value={n}>{n} ejercicios</option>)}</select></label><label className="setting-row"><span><b>Umbral para desbloquear módulos</b><small>Los temas siguientes se abren al alcanzar este porcentaje en cada módulo.</small></span><select value={passThreshold} onChange={e=>{const value=Number(e.target.value);setPassThreshold(value);localStorage.setItem('englishpath-pass-threshold',String(value))}}>{[70,75,80,85,90].map(n=><option key={n} value={n}>{n}%</option>)}</select></label><div className="setting-row"><span><b>Tema de la aplicación</b><small>El tema elegido se guarda en preferencias del navegador.</small></span><button className="button subtle" onClick={()=>setDark(!dark)}>{dark?<Sun size={15}/>:<Moon size={15}/>} {dark?'Modo claro':'Modo oscuro'}</button></div></section><section className="panel settings-panel"><span className="eyebrow">BACKUP & PRIVACY</span><h3>Respaldo de aprendizaje</h3><p>Exporta intentos, cuaderno de errores, textos y estado de las tarjetas. La importación reemplaza el progreso actual.</p><div className="backup-buttons"><button className="button primary" onClick={()=>void exportData()}><ArrowDownToLine size={15}/> Exportar respaldo JSON</button><button className="button subtle" onClick={()=>fileInput.current?.click()}><ArrowDownToLine size={15}/> Importar respaldo</button><input ref={fileInput} hidden type="file" accept="application/json,.json" onChange={e=>{const file=e.target.files?.[0];if(file)void readFile(file);e.currentTarget.value=''}}/></div>{status&&<div className="success-inline"><CheckCircle2 size={15}/>{status}</div>}<div className="privacy-details"><ShieldCheck size={16}/><span>La base de datos vive en IndexedDB de este navegador. No se crea una cuenta ni se envían respuestas a un servidor.</span></div></section><section className="panel settings-panel about-panel"><span className="eyebrow">ABOUT ENGLISHPATH</span><h3>Contenido y atribución</h3><p>Los glosarios de las unidades 7–12 provienen de los PDFs compartidos en este chat. El PDF A2 se revisó como referencia de tipos de ejercicios; sus preguntas no se incorporaron.</p><p>Se revisaron el currículo y el esquema JSON de English-all-levels, de Óscar R. Garrucho. El contenido de EnglishPath se redactó de forma original y no incluye los textos ni ejercicios de ese repositorio. Su código está bajo MIT y su contenido CC BY 4.0. Los patrones de práctica de free-english-learning-tools se usaron como referencia; su contenido CC BY-NC 4.0 no se redistribuye aquí.</p><div className="licence-links"><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0 <ArrowRight size={12}/></a><a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0 <ArrowRight size={12}/></a></div><small>Recursos de práctica originales · Sin afiliación con Cambridge English ni con la universidad.</small></section></div></>
}

