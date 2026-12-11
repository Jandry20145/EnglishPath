import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { recordAttempt } from './db'
import type { Question } from './data/grammar'

export function QuestionCard({question,topic,refresh,compact=false}:{question:Question;topic:string;refresh:()=>Promise<void>;compact?:boolean}) {
  const [choice,setChoice]=useState(''); const [sent,setSent]=useState(false); const [busy,setBusy]=useState(false)
  const submit=async()=>{if(!choice||sent)return;setBusy(true);await recordAttempt({exerciseId:question.id,topic,prompt:question.prompt,answer:choice,correctAnswer:question.answer,correct:choice===question.answer,explanation:question.explanation,createdAt:new Date().toISOString()});setSent(true);setBusy(false);await refresh()}
  return <article className={`question-card ${compact?'compact':''}`}><div className="question-top"><span className="question-number">PRACTICE</span>{sent&&<span className={`answer-tag ${choice===question.answer?'good':'bad'}`}>{choice===question.answer?'Correcto':'Revisa'}</span>}</div><h4>{question.prompt}</h4><div className="options">{question.options.map(option=><button key={option} disabled={sent} onClick={()=>setChoice(option)} className={`option ${choice===option?'selected':''} ${sent&&option===question.answer?'correct-option':''} ${sent&&choice===option&&choice!==question.answer?'wrong-option':''}`}><span className="option-radio">{sent&&option===question.answer?<Check size={14}/>:null}</span>{option}</button>)}</div>{sent&&<div className={`explanation ${choice===question.answer?'is-good':'is-review'}`}><b>{choice===question.answer?'Bien hecho.':'Recuerda:'}</b> {question.explanation}</div>}<button className="button primary small-button" disabled={!choice||sent||busy} onClick={()=>void submit()}>{sent?'Respuesta guardada':busy?'Guardando…':'Comprobar respuesta'} {!sent&&<ArrowRight size={14}/>}</button></article>
}
