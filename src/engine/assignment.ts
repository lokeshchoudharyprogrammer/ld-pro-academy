import type { Assignment } from '@/content/schema';

export interface CriterionFeedback {
  id: string;
  criterion: string;
  weight: number;
  /** Automatic check: did the answer address the concepts this criterion looks for? */
  covered: boolean;
  matched: string[];
  /** Learner's honest self-review against the model answer. */
  selfMet: boolean;
}

export interface AssignmentFeedback {
  criteria: CriterionFeedback[];
  coverageScore: number; // 0..100
  selfScore: number; // 0..100
  score: number; // 0..100 combined
  wordCount: number;
  emptyFields: string[];
  summary: string;
}

export function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

/**
 * Structured feedback = automatic concept coverage (50%) + rubric self-review (50%).
 * Coverage is a heuristic signal, so it is combined with an honest self-review
 * against the model answer rather than used alone.
 */
export function evaluateAssignment(
  a: Assignment,
  fields: Record<string, string>,
  selfReview: Record<string, boolean>,
): AssignmentFeedback {
  const all = Object.values(fields).join('\n').toLowerCase();
  const totalWeight = a.rubric.reduce((s, r) => s + r.weight, 0) || 1;
  const criteria: CriterionFeedback[] = a.rubric.map((r) => {
    const matched = r.lookFor.filter((k) => all.includes(k.toLowerCase()));
    return {
      id: r.id,
      criterion: r.criterion,
      weight: r.weight,
      covered: matched.length > 0,
      matched,
      selfMet: !!selfReview[r.id],
    };
  });
  const coverageScore = Math.round((criteria.filter((c) => c.covered).reduce((s, c) => s + c.weight, 0) / totalWeight) * 100);
  const selfScore = Math.round((criteria.filter((c) => c.selfMet).reduce((s, c) => s + c.weight, 0) / totalWeight) * 100);
  const emptyFields = a.fields.filter((f) => wordCount(fields[f.id] ?? '') < 15).map((f) => f.label);
  const lengthPenalty = emptyFields.length * 10;
  const score = Math.max(0, Math.round(coverageScore * 0.5 + selfScore * 0.5 - lengthPenalty));
  const words = wordCount(Object.values(fields).join(' '));

  const missing = criteria.filter((c) => !c.covered).map((c) => c.criterion);
  const summary =
    score >= 80
      ? 'Strong submission. Your answer addresses the key professional criteria. Compare the wording of your recommendations with the model answer to sharpen them further.'
      : score >= 60
        ? `Solid foundation. Strengthen these areas: ${missing.slice(0, 3).join('; ') || 'depth and specificity of your reasoning'}.`
        : `This needs more work. Revisit the topic, then address: ${missing.slice(0, 4).join('; ') || 'each answer box in more depth'}.`;

  return { criteria, coverageScore, selfScore, score, wordCount: words, emptyFields, summary };
}
