import type { Question } from '@/content/schema';
import { buildQuiz, gradeQuestion, prepareItem, scoreQuiz } from '@/engine/quiz';
import { createRng } from '@/engine/random';

const base = { difficulty: 'beginner' as const, competency: 'tna' as const, explanation: 'Because that is how it works in practice.' };

const single: Question = { ...base, id: 's', type: 'single', stem: 'Pick the right answer here', options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }], answer: 'b' };
const multi: Question = { ...base, id: 'm', type: 'multi', stem: 'Pick all correct answers', options: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }, { id: 'c', text: 'C' }, { id: 'd', text: 'D' }], answers: ['a', 'c'] };
const tf: Question = { ...base, id: 't', type: 'truefalse', stem: 'Training fixes every problem.', answer: false };
const ord: Question = { ...base, id: 'o', type: 'ordering', stem: 'Order the ADDIE phases', items: [{ id: '1', text: 'A' }, { id: '2', text: 'D' }, { id: '3', text: 'D2' }] };
const match: Question = { ...base, id: 'x', type: 'matching', stem: 'Match the following pairs', pairs: [{ id: 'p1', left: 'L1', right: 'R1' }, { id: 'p2', left: 'L2', right: 'R2' }, { id: 'p3', left: 'L3', right: 'R3' }] };
const fill: Question = { ...base, id: 'f', type: 'fill', stem: 'The ____ Start begins SAM', accepted: ['Savvy'] };

describe('gradeQuestion', () => {
  it('grades single choice', () => {
    expect(gradeQuestion(single, { type: 'single', optionId: 'b' }).correct).toBe(true);
    expect(gradeQuestion(single, { type: 'single', optionId: 'a' }).credit).toBe(0);
  });
  it('gives partial credit for multi-select and penalises false positives', () => {
    expect(gradeQuestion(multi, { type: 'multi', optionIds: ['a', 'c'] })).toEqual({ correct: true, credit: 1 });
    expect(gradeQuestion(multi, { type: 'multi', optionIds: ['a'] }).credit).toBe(0.5);
    expect(gradeQuestion(multi, { type: 'multi', optionIds: ['a', 'b'] }).credit).toBe(0);
  });
  it('grades true/false', () => {
    expect(gradeQuestion(tf, { type: 'truefalse', value: false }).correct).toBe(true);
  });
  it('grades ordering with positional partial credit', () => {
    expect(gradeQuestion(ord, { type: 'ordering', order: ['1', '2', '3'] }).correct).toBe(true);
    expect(gradeQuestion(ord, { type: 'ordering', order: ['1', '3', '2'] }).credit).toBeCloseTo(1 / 3);
  });
  it('grades matching', () => {
    expect(gradeQuestion(match, { type: 'matching', matches: { p1: 'p1', p2: 'p2', p3: 'p3' } }).correct).toBe(true);
    expect(gradeQuestion(match, { type: 'matching', matches: { p1: 'p2', p2: 'p1', p3: 'p3' } }).credit).toBeCloseTo(1 / 3);
  });
  it('grades fill-in case-insensitively', () => {
    expect(gradeQuestion(fill, { type: 'fill', text: '  savvy ' }).correct).toBe(true);
    expect(gradeQuestion(fill, { type: 'fill', text: 'smart' }).correct).toBe(false);
  });
  it('treats missing or mismatched answers as wrong', () => {
    expect(gradeQuestion(single, undefined).credit).toBe(0);
    expect(gradeQuestion(single, { type: 'truefalse', value: true }).credit).toBe(0);
  });
});

describe('buildQuiz / scoreQuiz', () => {
  it('randomises deterministically with a seed and respects count', () => {
    const qs = [single, multi, tf, ord, match, fill];
    const a = buildQuiz(qs, { rng: createRng(1), count: 4 }).map((i) => i.question.id);
    const b = buildQuiz(qs, { rng: createRng(1), count: 4 }).map((i) => i.question.id);
    expect(a).toEqual(b);
    expect(a).toHaveLength(4);
  });
  it('never presents an ordering question pre-solved', () => {
    for (let s = 0; s < 50; s++) {
      const item = prepareItem(ord, createRng(s));
      expect(item.itemOrder).not.toEqual(['1', '2', '3']);
    }
  });
  it('scores totals, percent, competency breakdown and wrong ids', () => {
    const items = [single, tf, fill].map((q) => prepareItem(q, createRng(2)));
    const r = scoreQuiz(items, {
      s: { type: 'single', optionId: 'b' },
      t: { type: 'truefalse', value: true },
      f: { type: 'fill', text: 'Savvy' },
    });
    expect(r.correct).toBe(2);
    expect(r.percent).toBe(67);
    expect(r.wrongQuestionIds).toEqual(['t']);
    expect(r.byCompetency.tna).toEqual({ points: 2, total: 3 });
  });
});
