import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { demoReport } from '@/lib/report';
import type { StudentAnswers } from '@/lib/types';

const systemPrompt = `Tu es un expert français du coaching scolaire haut de gamme. Analyse les réponses et produis uniquement un JSON valide avec: profile string, strengths string[], weaknesses string[], habitsToImprove string[], weeklyPlan [{week, focus, days [{day,tasks string[],rest}]}], subjectTimes [{subject,recommendedTime,rationale}], revisionStrategy string[], personalizedAdvice string[]. Le planning doit être réaliste, bienveillant et précis.`;

const isAnswersPayload = (payload: unknown): payload is { answers: StudentAnswers } =>
  typeof payload === 'object' && payload !== null && 'answers' in payload && typeof (payload as { answers?: unknown }).answers === 'object';

export async function POST(request: Request) {
  const payload = await request.json();
  if (!isAnswersPayload(payload)) return NextResponse.json({ error: 'Réponses invalides' }, { status: 400 });

  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ report: demoReport(payload.answers), demo: true });

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? 'gpt-4.1-mini',
    messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: JSON.stringify(payload.answers) }],
    response_format: { type: 'json_object' },
    temperature: 0.5
  });

  const content = completion.choices[0]?.message.content;
  if (!content) return NextResponse.json({ report: demoReport(payload.answers), demo: true });
  return NextResponse.json({ report: JSON.parse(content), demo: false });
}
