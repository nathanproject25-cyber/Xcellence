export type StudentAnswers = Record<string, string | string[] | number | undefined>;

export type StudyReport = {
  profile: string;
  strengths: string[];
  weaknesses: string[];
  habitsToImprove: string[];
  weeklyPlan: Array<{
    week: string;
    focus: string;
    days: Array<{ day: string; tasks: string[]; rest: string }>;
  }>;
  subjectTimes: Array<{ subject: string; recommendedTime: string; rationale: string }>;
  revisionStrategy: string[];
  personalizedAdvice: string[];
};
