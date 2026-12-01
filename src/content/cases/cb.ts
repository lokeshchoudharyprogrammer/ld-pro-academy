/**
 * Compact builders for authoring case studies. They only reduce boilerplate;
 * everything is still validated by caseStudySchema in the registry.
 */
import type { CaseInput } from './types';
import type { CompetencyId, Difficulty, Effects } from '../schema';

type Value = 'critical' | 'useful' | 'low';
type Stage = CaseInput['stages'][number];
type Investigation = NonNullable<Stage['investigations']>[number];
type Option = Stage['decisions'][number]['options'][number];

/** Investigation. `days` is the time cost. */
export const inv = (
  id: string, value: Value, label: string, source: string, days: number, why: string,
  title: string, body: string, data?: string[][],
): Investigation => ({ id, label, source, cost: { days }, value, why, reveal: { title, body, data } });

/** Decision option. `requires` makes it appear only after that investigation. */
export const opt = (
  id: string, label: string, score: number, effects: Effects, consequence: string, explanation: string, requires?: string,
): Option => ({ id, label, score, effects, consequence, explanation, requires });

export const dec = (id: string, competency: CompetencyId, prompt: string, hint: string, options: Option[]) => ({
  id, prompt, competency, hint, options,
});

export const stage = (
  id: string, title: string, brief: string, investigations: Investigation[], decisions: ReturnType<typeof dec>[],
  event?: { id: string; title: string; body: string; effects: Effects },
): Stage => ({ id, title, brief, investigations, decisions, event });

export const sh = (
  id: string, name: string, title: string, personality: string, goals: string, concerns: string, communicationStyle: string, hiddenPriority: string,
) => ({ id, name, title, personality, goals, concerns, communicationStyle, hiddenPriority });

export interface CaseMeta {
  id: string; number: number; title: string; company: string; industry: string; difficulty: Difficulty; estimatedMinutes: number;
  prerequisitePaths: string[]; summary: string; background: string; orgStructure: string; challenge: string; constraints: string[];
  startingBudget: number; timelineDays: number; initialData: string[][];
  stakeholders: ReturnType<typeof sh>[]; stages: Stage[];
  scoringRubric: { criterion: string; description: string }[]; modelSolution: string; competencies: CompetencyId[];
}
export const makeCase = (c: CaseMeta): CaseInput => c;
