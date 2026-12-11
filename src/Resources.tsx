import { useState } from 'react'
import { studyGuides } from './data/resources'

const categories = ['Todos', ...new Set(studyGuides.map(guide => guide.category))]
const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

export function Resources() {
  const [category, setCategory] = useState('Todos')
  const [query, setQuery] = useState('')
  const terms = normalize(query).trim().split(/\s+/)
  const matches = studyGuides.filter(guide => {
    const text = normalize(Object.values(guide).flat(2).join(' '))
    return (category === 'Todos' || guide.category === category) && terms.every(term => text.includes(term))
  })

  return <section className="resource-library" aria-labelledby="resources-title">
    <header className="page-heading">
      <div>
        <h1 id="resources-title">Recursos de estudio</h1>
        <p>Consulta una explicación, compara los ejemplos y prueba la actividad antes de abrir la respuesta modelo.</p>
      </div>
    </header>
    <div className="panel resource-filters">
      <label>Buscar en las guías
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ej.: condicional, viajes, correo" />
      </label>
      <div className="resource-categories" role="group" aria-label="Categorías">
        {categories.map(item => <button key={item} type="button" className={item === category ? 'button primary' : 'button subtle'} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
    </div>
    <p role="status">{matches.length} {matches.length === 1 ? 'guía' : 'guías'}</p>
    {matches.length === 0 && <p>Prueba otra palabra o cambia la categoría.</p>}
    <div className="resource-list">
      {matches.map(guide => <article key={guide.id} className="panel resource-guide">
        <span className="eyebrow">{guide.category}</span>
        <h2>{guide.title}</h2>
        <p>{guide.rule}</p>
        <ul>{guide.examples.map(([english, spanish]) => <li key={english}><b lang="en">{english}</b><span>{spanish}</span></li>)}</ul>
        <p><strong>Para recordar.</strong> {guide.tip}</p>
        <p><strong>Practica.</strong> {guide.practice}</p>
        <details>
          <summary>Ver respuesta modelo</summary>
          <p lang="en">{guide.model}</p>
        </details>
      </article>)}
    </div>
  </section>
}
