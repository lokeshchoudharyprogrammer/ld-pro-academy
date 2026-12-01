/**
 * Compact question builders for authoring topic content.
 * Option ids are generated (a, b, c, …) so authors only write text.
 */
import type { z } from 'zod';
import type { questionSchema, CompetencyId, Difficulty } from '../schema';

export type QuestionInput = z.input<typeof questionSchema>;
type D = Difficulty;
type C = CompetencyId;

const L = 'abcdefgh';
const opts = (texts: string[]) => texts.map((text, i) => ({ id: L[i], text }));

/** Single-answer MCQ. `ans` is the index of the correct option. Pass `ctx` for a scenario. */
export const mc = (id: string, d: D, c: C, stem: string, texts: string[], ans: number, explanation: string, ctx?: string): QuestionInput => ({
  id, difficulty: d, competency: c, type: ctx ? 'scenario' : 'single', context: ctx, stem, options: opts(texts), answer: L[ans], explanation,
});

/** Multi-select. `ans` are indexes of correct options. */
export const multi = (id: string, d: D, c: C, stem: string, texts: string[], ans: number[], explanation: string, ctx?: string): QuestionInput => ({
  id, difficulty: d, competency: c, type: 'multi', context: ctx, stem, options: opts(texts), answers: ans.map((i) => L[i]), explanation,
});

export const tf = (id: string, d: D, c: C, stem: string, answer: boolean, explanation: string): QuestionInput => ({
  id, difficulty: d, competency: c, type: 'truefalse', stem, answer, explanation,
});

export const fill = (id: string, d: D, c: C, stem: string, accepted: string[], explanation: string): QuestionInput => ({
  id, difficulty: d, competency: c, type: 'fill', stem, accepted, explanation,
});

/** Items are listed in the CORRECT order. */
export const order = (id: string, d: D, c: C, stem: string, items: string[], explanation: string): QuestionInput => ({
  id, difficulty: d, competency: c, type: 'ordering', stem, items: items.map((text, i) => ({ id: String(i + 1), text })), explanation,
});

export const match = (id: string, d: D, c: C, stem: string, pairs: [string, string][], explanation: string): QuestionInput => ({
  id, difficulty: d, competency: c, type: 'matching', stem, pairs: pairs.map(([left, right], i) => ({ id: L[i], left, right })), explanation,
});

/** Decision / document-review / case variants share the single-answer shape. */
export const dec = (
  id: string, kind: 'decision' | 'document-review' | 'case', d: D, c: C, ctx: string, stem: string, texts: string[], ans: number, explanation: string,
): QuestionInput => ({ id, difficulty: d, competency: c, type: kind, context: ctx, stem, options: opts(texts), answer: L[ans], explanation });
