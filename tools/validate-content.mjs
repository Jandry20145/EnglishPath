import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { grammarModules } from '../src/data/grammar.ts'

const docs = JSON.parse(readFileSync(new URL('../public/content/glossaries.json', import.meta.url), 'utf8'))
assert.deepEqual(docs.map(doc => doc.unit), [7, 8, 9, 10, 11, 12], 'Expected glossary units 7 through 12 in order')
assert.ok(docs.every(doc => doc.pageCount > 0 && doc.rawText.length > 1000), 'Each glossary needs extracted source text and page count')
const glossaryBullets = docs.reduce((total, doc) => total + doc.rawText.split(/\r?\n/).filter(line => /^[•▪◦]/.test(line.trim())).length, 0)
assert.ok(glossaryBullets > 500, `Expected a substantial glossary source, found ${glossaryBullets} entries`)

assert.equal(grammarModules.length, 14, 'Expected 14 grammar modules')
assert.deepEqual(grammarModules.map(module => module.id), Array.from({ length: 14 }, (_, index) => index + 1), 'Grammar module IDs must be sequential')
assert.ok(grammarModules.every(module => module.questions.length >= 10 && module.questions.length <= 20), 'Every grammar module needs 10 to 20 questions')
const questions = grammarModules.flatMap(module => module.questions)
assert.equal(new Set(questions.map(question => question.id)).size, questions.length, 'Question IDs must be unique')
for (const question of questions) {
  assert.ok(question.prompt.trim() && question.explanation.trim(), `Question ${question.id} needs a prompt and explanation`)
  assert.ok(question.options.includes(question.answer), `Question ${question.id} answer must be one of its options`)
}

for (const file of ['index.html', 'manifest.webmanifest', 'sw.js', 'content/glossaries.json']) {
  assert.ok(existsSync(new URL(`../dist/${file}`, import.meta.url)), `Production build is missing dist/${file}`)
}
assert.ok(existsSync(new URL('../dist/assets', import.meta.url)), 'Production build must include bundled app assets')
const worker = readFileSync(new URL('../dist/sw.js', import.meta.url), 'utf8')
assert.ok(worker.includes('/content/glossaries.json') && worker.includes('.js') && worker.includes('.css'), 'Service Worker must precache content and the built JS/CSS')
console.log(`Validated ${docs.length} glossary units (${glossaryBullets} source bullets), ${grammarModules.length} modules, ${questions.length} original questions, and the production PWA shell.`)
