'use client';

import { useMemo, useState } from 'react';
import { questionnaire } from '@/lib/questions';
import type { StudentAnswers, StudyReport } from '@/lib/types';
import { ReportView } from '@/components/ReportView';

export default function Home() {
  const initial = useMemo(() => Object.fromEntries(questionnaire.map((q) => [q.id, q.type === 'multiselect' ? [] : ''])), []);
  const [answers, setAnswers] = useState<StudentAnswers>(initial);
  const [report, setReport] = useState<StudyReport | null>(null);
  const [loading, setLoading] = useState(false);

  const update = (id: string, value: string | string[]) => setAnswers((current) => ({ ...current, [id]: value }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setLoading(true); setReport(null);
    const response = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) });
    const data = await response.json(); setReport(data.report); setLoading(false); window.location.hash = 'resultat';
  };
  const download = () => window.print();

  return <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#4338ca,transparent_35%),radial-gradient(circle_at_top_right,#06b6d4,transparent_28%),#070816] px-5 py-8">
    <nav className="mx-auto flex max-w-6xl items-center justify-between"><b className="text-xl">Xcellence IA</b><a href="#questionnaire" className="rounded-full bg-white px-5 py-2 font-semibold text-slate-950">Créer un programme</a></nav>
    <section className="mx-auto grid max-w-6xl gap-10 py-20 md:grid-cols-[1.1fr_.9fr]"><div><p className="text-sm uppercase tracking-[.35em] text-cyan-200">Coaching scolaire premium</p><h1 className="mt-5 text-5xl font-black md:text-7xl">Un programme de travail IA, clair et personnalisé.</h1><p className="mt-6 text-lg text-slate-200">Questionnaire modulaire, analyse complète, planning réaliste semaine par semaine et rapport PDF élégant pour accompagner chaque élève.</p></div><div className="glass rounded-[2rem] p-6"><p className="text-6xl">✦</p><h2 className="mt-8 text-2xl font-bold">Analyse, planification, révisions.</h2><p className="mt-3 text-slate-300">Pensé pour une entreprise de coaching scolaire haut de gamme.</p></div></section>
    <form id="questionnaire" onSubmit={submit} className="glass mx-auto max-w-5xl rounded-[2rem] p-6 md:p-10"><h2 className="text-3xl font-bold">Questionnaire</h2><p className="mt-2 text-slate-300">Les questions sont centralisées dans <code>lib/questions.ts</code> pour être modifiées facilement.</p><div className="mt-8 grid gap-5 md:grid-cols-2">{questionnaire.map((q) => <label key={q.id} className="block"><span className="mb-2 block font-medium">{q.label}{q.required ? ' *' : ''}</span>{q.type === 'textarea' || q.type === 'date-list' ? <textarea className="input min-h-28" required={q.required} placeholder={q.placeholder ?? q.helper} onChange={(e) => update(q.id, e.target.value)} /> : q.type === 'select' ? <select className="input" required={q.required} onChange={(e) => update(q.id, e.target.value)}><option value="">Choisir</option>{q.options?.map((o) => <option key={o}>{o}</option>)}</select> : q.type === 'multiselect' ? <select className="input min-h-32" multiple onChange={(e) => update(q.id, Array.from(e.target.selectedOptions, (o) => o.value))}>{q.options?.map((o) => <option key={o}>{o}</option>)}</select> : <input className="input" type={q.type === 'scale' ? 'range' : q.type} min={q.min} max={q.max} required={q.required} placeholder={q.placeholder} onChange={(e) => update(q.id, e.target.value)} />}</label>)}</div><button className="mt-8 rounded-full bg-gradient-to-r from-cyan-300 to-violet-300 px-8 py-4 font-bold text-slate-950">Générer mon programme</button></form>
    {loading && <section className="mx-auto mt-10 max-w-5xl rounded-3xl bg-white/10 p-8 text-center"><div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-cyan-200 border-t-transparent"/><p className="mt-4">Analyse IA en cours...</p></section>}
    {report && <section id="resultat" className="mx-auto mt-12 max-w-6xl"><div className="mb-6 flex items-center justify-between"><h2 className="text-3xl font-bold">Rapport personnalisé</h2><button onClick={download} className="rounded-full bg-white px-5 py-3 font-semibold text-slate-950">Télécharger PDF</button></div><ReportView report={report}/></section>}
  </main>;
}
