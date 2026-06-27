export type QuestionType = 'text' | 'number' | 'textarea' | 'select' | 'multiselect' | 'date-list' | 'scale';

export type Question = {
  id: string;
  label: string;
  type: QuestionType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  min?: number;
  max?: number;
  helper?: string;
};

export const schoolLevels = ['6e', '5e', '4e', '3e', 'Seconde', 'Première', 'Terminale', 'Supérieur'];
export const subjects = ['Français', 'Mathématiques', 'Histoire-Géographie', 'Anglais', 'Espagnol', 'Physique-Chimie', 'SVT', 'SES', 'Philosophie', 'Spécialités'];

export const questionnaire: Question[] = [
  { id: 'firstName', label: 'Prénom', type: 'text', placeholder: 'Camille' },
  { id: 'level', label: 'Niveau scolaire', type: 'select', required: true, options: schoolLevels },
  { id: 'school', label: 'Établissement', type: 'text', placeholder: 'Nom du collège ou lycée' },
  { id: 'currentAverage', label: 'Moyenne générale actuelle', type: 'number', required: true, min: 0, max: 20 },
  { id: 'targetAverage', label: 'Moyenne visée', type: 'number', required: true, min: 0, max: 20 },
  { id: 'strongSubjects', label: 'Matières fortes', type: 'multiselect', options: subjects },
  { id: 'weakSubjects', label: 'Matières à renforcer', type: 'multiselect', options: subjects },
  { id: 'dailyTime', label: 'Temps disponible chaque jour', type: 'select', required: true, options: ['30 min', '45 min', '1 h', '1 h 30', '2 h', 'Plus de 2 h'] },
  { id: 'activities', label: 'Activités extrascolaires', type: 'textarea', placeholder: 'Sport mardi et jeudi, musique samedi...' },
  { id: 'examDates', label: 'Dates des contrôles et examens', type: 'date-list', helper: 'Ajoutez une ligne par échéance importante.' },
  { id: 'workMethod', label: 'Méthode de travail préférée', type: 'select', options: ['Fiches', 'Exercices', 'Cartes mentales', 'Vidéos', 'Quiz', 'Accompagnement oral'] },
  { id: 'mainGoal', label: 'Objectif principal', type: 'textarea', required: true, placeholder: 'Gagner 2 points, préparer le brevet, intégrer une filière...' },
  { id: 'difficulties', label: 'Difficultés rencontrées', type: 'textarea', placeholder: 'Concentration, organisation, mémorisation...' },
  { id: 'motivation', label: 'Motivation', type: 'scale', required: true, min: 1, max: 10 }
];
