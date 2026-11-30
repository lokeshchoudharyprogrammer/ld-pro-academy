import type { CompetencyId, Question } from '@/content/schema';
import { shuffle } from './random';

/** A learner's answer, shaped by question type. */
export type Answer =
  | { type: 'single'; optionId: string }
  | { type: 'multi'; optionIds: string[] }
  | { type: 'truefalse'; value: boolean }
  | { type: 'ordering'; order: string[] }
  | { type: 'matching'; matches: Record<string, string> } // leftPairId -> chosen rightPairId
  | { type: 'fill'; text: string };

/** A question prepared for display (options / items shuffled once). */
export interface QuizItem {
  question: Question;
  optionOrder?: string[];
  itemOrder?: string[];
  rightOrder?: string[];
}

export interface GradeResult {
  correct: boolean;
  /** 0..1 partial credit (ordering / matching / multi). */
  credit: number;
}

export interface QuizOptions {
  count?: number;
  shuffleQuestions?: boolean;
  rng?: () => number;
}

export function answerKind(q: Question): Answer['type'] {
  switch (q.type) {
    case 'multi':
      return 'multi';
    case 'truefalse':
      return 'truefalse';
    case 'ordering':
      return 'ordering';
    case 'matching':
      return 'matching';
    case 'fill':
      return 'fill';
    default:
      return 'single';
  }
}

export function prepareItem(question: Question, rng: () => number = Math.random): QuizItem {
  const item: QuizItem = { question };
  if ('options' in question) {
    const ids = question.options.map((o) => o.id);
    const keepOrder = 'shuffleOptions' in question && question.shuffleOptions === false;
    item.optionOrder = keepOrder ? ids : shuffle(ids, rng);
  }
  if (question.type === 'ordering') {
    const ids = question.items.map((i) => i.id);
    let order = shuffle(ids, rng);
    // Never present an ordering question already solved.
    if (order.every((id, i) => id === ids[i])) order = [...ids].reverse();
    item.itemOrder = order;
  }
  if (question.type === 'matching') {
    item.rightOrder = shuffle(
      question.pairs.map((p) => p.id),
      rng,
    );
  }
  return item;
}

export function buildQuiz(questions: readonly Question[], opts: QuizOptions = {}): QuizItem[] {
  const rng = opts.rng ?? Math.random;
  const ordered = opts.shuffleQuestions === false ? [...questions] : shuffle(questions, rng);
  const picked = opts.count ? ordered.slice(0, opts.count) : ordered;
  return picked.map((q) => prepareItem(q, rng));
}

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.]$/, '');

export function gradeQuestion(q: Question, a: Answer | undefined): GradeResult {
  if (!a) return { correct: false, credit: 0 };
  switch (q.type) {
    case 'single':
    case 'scenario':
    case 'decision':
    case 'document-review':
    case 'case': {
      const ok = a.type === 'single' && a.optionId === q.answer;
      return { correct: ok, credit: ok ? 1 : 0 };
    }
    case 'multi': {
      if (a.type !== 'multi') return { correct: false, credit: 0 };
      const want = new Set(q.answers);
      const got = new Set(a.optionIds);
      const hits = [...got].filter((id) => want.has(id)).length;
      const falsePos = [...got].filter((id) => !want.has(id)).length;
      const exact = hits === want.size && falsePos === 0;
      const credit = Math.max(0, (hits - falsePos) / want.size);
      return { correct: exact, credit: exact ? 1 : credit };
    }
    case 'truefalse': {
      const ok = a.type === 'truefalse' && a.value === q.answer;
      return { correct: ok, credit: ok ? 1 : 0 };
    }
    case 'ordering': {
      if (a.type !== 'ordering') return { correct: false, credit: 0 };
      const ids = q.items.map((i) => i.id);
      const inPlace = ids.filter((id, i) => a.order[i] === id).length;
      const ok = inPlace === ids.length;
      return { correct: ok, credit: inPlace / ids.length };
    }
    case 'matching': {
      if (a.type !== 'matching') return { correct: false, credit: 0 };
      const right = q.pairs.filter((p) => a.matches[p.id] === p.id).length;
      const ok = right === q.pairs.length;
      return { correct: ok, credit: right / q.pairs.length };
    }
    case 'fill': {
      if (a.type !== 'fill') return { correct: false, credit: 0 };
      const ok = q.accepted.some((acc) => norm(acc) === norm(a.text));
      return { correct: ok, credit: ok ? 1 : 0 };
    }
  }
}

export interface QuizResult {
  total: number;
  correct: number;
  /** Sum of partial credit. */
  points: number;
  percent: number;
  byCompetency: Partial<Record<CompetencyId, { points: number; total: number }>>;
  wrongQuestionIds: string[];
}

export function scoreQuiz(items: readonly QuizItem[], answers: Record<string, Answer | undefined>): QuizResult {
  const byCompetency: QuizResult['byCompetency'] = {};
  let correct = 0;
  let points = 0;
  const wrong: string[] = [];
  for (const { question } of items) {
    const r = gradeQuestion(question, answers[question.id]);
    if (r.correct) correct++;
    else wrong.push(question.id);
    points += r.credit;
    const c = (byCompetency[question.competency] ??= { points: 0, total: 0 });
    c.points += r.credit;
    c.total += 1;
  }
  const total = items.length;
  return {
    total,
    correct,
    points: Math.round(points * 100) / 100,
    percent: total ? Math.round((points / total) * 100) : 0,
    byCompetency,
    wrongQuestionIds: wrong,
  };
}

export const PASS_MARK = 70;
