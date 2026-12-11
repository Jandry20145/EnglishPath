import { useState } from 'react'
import { QuestionCard } from './QuestionCard'
import { readingLessons } from './data/reading'

export function Reading({ refresh }: { refresh: () => Promise<void> }) {
  const [selected, setSelected] = useState(readingLessons[0].id)
  const lesson = readingLessons.find(item => item.id === selected) ?? readingLessons[0]
  const wordCount = lesson.paragraphs.join(' ').trim().split(/\s+/).length

  return <section className="reading-lab" aria-labelledby="reading-title">
    <header className="page-heading">
      <div>
        <span className="eyebrow">READING LAB · B1.2</span>
        <h1 id="reading-title">Lee en situaciones cotidianas</h1>
        <p>Elige un texto y responde las preguntas de comprensión. Verás la explicación al comprobar cada respuesta.</p>
      </div>
    </header>
    <label className="panel reading-picker">
      <strong>Elige una lectura</strong>
      <select value={selected} onChange={event => setSelected(event.target.value)}>
        {readingLessons.map(item => <option key={item.id} value={item.id}>{item.situation}</option>)}
      </select>
    </label>
    <div className="reading-layout">
      <article className="panel reading-paper" aria-labelledby="reading-lesson-title">
        <div className="reading-meta">
          <span>{lesson.format} · {lesson.situation}</span>
          <span>{wordCount} palabras en inglés</span>
        </div>
        <h2 id="reading-lesson-title" lang="en">{lesson.title}</h2>
        <div className="reading-text" lang="en">
          {lesson.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </article>
      <section className="reading-questions" aria-labelledby="reading-questions-title">
        <div className="section-heading">
          <h3 id="reading-questions-title">Comprueba lo que entendiste</h3>
        </div>
        {lesson.questions.map(question => <QuestionCard key={question.id} question={question}
          topic={`Reading: ${lesson.title}`} refresh={refresh} />)}
      </section>
    </div>
  </section>
}
