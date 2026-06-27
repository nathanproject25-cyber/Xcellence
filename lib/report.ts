import type { StudentAnswers, StudyReport } from './types';

export const demoReport = (answers: StudentAnswers): StudyReport => {
  const weak = Array.isArray(answers.weakSubjects) && answers.weakSubjects.length ? answers.weakSubjects : ['Mathématiques', 'Français'];
  const strong = Array.isArray(answers.strongSubjects) && answers.strongSubjects.length ? answers.strongSubjects : ['Anglais'];
  const name = answers.firstName ? String(answers.firstName) : "l'élève";

  return {
    profile: `${name} vise une progression structurée avec un temps de travail quotidien de ${answers.dailyTime ?? '1 h'}. Le programme privilégie la régularité, les révisions actives et des objectifs courts pour transformer l'effort en résultats mesurables.`,
    strengths: strong.map((subject) => `Bonne base en ${subject}, à utiliser comme moteur de confiance.`),
    weaknesses: weak.map((subject) => `${subject} demande un entraînement guidé et fréquent.`),
    habitsToImprove: ['Planifier la veille les devoirs du lendemain.', 'Alterner apprentissage, exercices et correction active.', 'Prévoir des pauses courtes avant la fatigue.'],
    weeklyPlan: [1, 2, 3, 4].map((week) => ({
      week: `Semaine ${week}`,
      focus: week === 1 ? 'Diagnostic et remise en rythme' : week === 4 ? 'Consolidation et préparation des évaluations' : 'Progression ciblée sur les matières faibles',
      days: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map((day, index) => ({
        day,
        tasks: index === 6 ? ['Bilan de la semaine', 'Préparation légère du cartable et des priorités'] : [`30 min ${weak[index % weak.length]}`, '20 min exercices corrigés', '10 min fiche de mémorisation'],
        rest: index === 6 ? 'Après-midi libre recommandé' : 'Pause de 5 à 10 min entre deux blocs'
      }))
    })),
    subjectTimes: weak.map((subject) => ({ subject, recommendedTime: '30 à 45 min, 3 fois par semaine', rationale: 'Rythme suffisant pour progresser sans surcharge.' })),
    revisionStrategy: ['J-7 : relire le cours et identifier les notions fragiles.', 'J-3 : refaire les exercices types.', 'J-1 : quiz court, sommeil prioritaire et préparation du matériel.'],
    personalizedAdvice: ['Mesurer les progrès chaque dimanche.', 'Commencer par la matière la plus exigeante lorsque l’énergie est haute.', 'Valoriser chaque séance terminée pour entretenir la motivation.']
  };
};
