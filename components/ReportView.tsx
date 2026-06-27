import type { StudyReport } from '@/lib/types';

export function ReportView({ report }: { report: StudyReport }) {
  return <section className="space-y-6">
    <div className="glass rounded-3xl p-6"><h2 className="text-2xl font-bold">Profil</h2><p className="mt-3 text-slate-200">{report.profile}</p></div>
    <div className="grid gap-6 md:grid-cols-3">
      {[['Points forts', report.strengths], ['Points faibles', report.weaknesses], ['Habitudes à améliorer', report.habitsToImprove]].map(([title, items]) =>
        <div key={String(title)} className="glass rounded-3xl p-6"><h3 className="font-semibold text-violet-200">{String(title)}</h3><ul className="mt-3 space-y-2 text-sm text-slate-200">{(items as string[]).map((item) => <li key={item}>• {item}</li>)}</ul></div>)}
    </div>
    <div className="glass rounded-3xl p-6"><h2 className="text-2xl font-bold">Planning semaine par semaine</h2><div className="mt-5 space-y-5">{report.weeklyPlan.map((week) => <article key={week.week} className="rounded-2xl bg-white/5 p-4"><h3 className="font-bold text-cyan-200">{week.week} — {week.focus}</h3><div className="mt-3 grid gap-3 md:grid-cols-2">{week.days.map((day) => <div key={`${week.week}-${day.day}`} className="rounded-xl bg-slate-950/40 p-3"><p className="font-semibold">{day.day}</p><ul className="mt-2 text-sm text-slate-300">{day.tasks.map((task) => <li key={task}>• {task}</li>)}</ul><p className="mt-2 text-xs text-emerald-200">Repos : {day.rest}</p></div>)}</div></article>)}</div></div>
    <div className="grid gap-6 md:grid-cols-2"><div className="glass rounded-3xl p-6"><h2 className="text-xl font-bold">Temps conseillé</h2>{report.subjectTimes.map((item) => <p key={item.subject} className="mt-3 text-sm"><b>{item.subject}</b> : {item.recommendedTime}<br/><span className="text-slate-300">{item.rationale}</span></p>)}</div><div className="glass rounded-3xl p-6"><h2 className="text-xl font-bold">Conseils personnalisés</h2><ul className="mt-3 space-y-2 text-sm text-slate-200">{report.personalizedAdvice.map((advice) => <li key={advice}>• {advice}</li>)}</ul></div></div>
  </section>;
}
