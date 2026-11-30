/**
 * Content model for L&D Pro Academy.
 *
 * All learning content (paths, topics, questions, case studies, stakeholder
 * conversations, assignments, templates, capstone) is plain typed data that is
 * validated by these Zod schemas. Adding a new topic or case study means
 * adding a data file and registering it in `registry.ts` — no screen code
 * changes are needed.
 */
import { z } from 'zod';

export const difficultySchema = z.enum(['beginner', 'intermediate', 'advanced', 'expert']);
export type Difficulty = z.infer<typeof difficultySchema>;

export const competencySchema = z.enum([
  'business-analysis',
  'tna',
  'action-mapping',
  'instructional-design',
  'solution-architecture',
  'project-management',
  'stakeholder-management',
  'sme-management',
  'evaluation',
  'leadership',
]);
export type CompetencyId = z.infer<typeof competencySchema>;

/* ------------------------------------------------------------------ */
/* Questions                                                           */
/* ------------------------------------------------------------------ */

const baseQuestion = {
  id: z.string(),
  difficulty: difficultySchema,
  competency: competencySchema,
  /** Optional scenario, document excerpt or case context shown above the stem. */
  context: z.string().optional(),
  stem: z.string().min(10),
  /** General explanation shown after answering. */
  explanation: z.string().min(20),
};

const optionSchema = z.object({
  id: z.string(),
  text: z.string(),
  /** Why this option is right or wrong. */
  rationale: z.string().optional(),
});

export const questionSchema = z.discriminatedUnion('type', [
  z.object({
    ...baseQuestion,
    /** single = classic MCQ; scenario / decision / document-review / case are single-answer variants with context */
    type: z.enum(['single', 'scenario', 'decision', 'document-review', 'case']),
    options: z.array(optionSchema).min(2),
    answer: z.string(),
    shuffleOptions: z.boolean().optional(),
  }),
  z.object({
    ...baseQuestion,
    type: z.literal('multi'),
    options: z.array(optionSchema).min(3),
    answers: z.array(z.string()).min(2),
  }),
  z.object({
    ...baseQuestion,
    type: z.literal('truefalse'),
    answer: z.boolean(),
  }),
  z.object({
    ...baseQuestion,
    type: z.literal('ordering'),
    /** Items listed in the CORRECT order; the engine shuffles for display. */
    items: z.array(z.object({ id: z.string(), text: z.string() })).min(3),
  }),
  z.object({
    ...baseQuestion,
    type: z.literal('matching'),
    pairs: z.array(z.object({ id: z.string(), left: z.string(), right: z.string() })).min(3),
  }),
  z.object({
    ...baseQuestion,
    type: z.literal('fill'),
    /** Accepted answers (case-insensitive, trimmed). */
    accepted: z.array(z.string()).min(1),
  }),
]);
export type Question = z.infer<typeof questionSchema>;
export type QuestionType = Question['type'];

/* ------------------------------------------------------------------ */
/* Topics & paths                                                      */
/* ------------------------------------------------------------------ */

export const sectionSchema = z.object({
  heading: z.string(),
  paragraphs: z.array(z.string()).default([]),
  bullets: z.array(z.string()).optional(),
  /** Optional simple table: first row is the header. */
  table: z.array(z.array(z.string())).optional(),
  callout: z.object({ tone: z.enum(['tip', 'warning', 'framework', 'note']), text: z.string() }).optional(),
});
export type Section = z.infer<typeof sectionSchema>;

export const referenceSchema = z.object({
  citation: z.string(),
  /** framework = established published model; recommendation = this academy's practitioner guidance */
  kind: z.enum(['framework', 'book', 'standard', 'recommendation']),
});

export const topicSchema = z.object({
  id: z.string(),
  pathId: z.string(),
  title: z.string(),
  description: z.string(),
  difficulty: difficultySchema,
  competency: competencySchema,
  estimatedMinutes: z.number().int().positive(),
  prerequisites: z.array(z.string()).default([]),
  learningObjectives: z.array(z.string()).min(2),
  /** 1. Introduction in plain English */
  plainEnglish: z.string(),
  /** 3–5. Detailed explanation, why it matters, how it works in a real organisation */
  sections: z.array(sectionSchema).min(3),
  /** 6. Step-by-step working method */
  steps: z.array(z.object({ title: z.string(), detail: z.string() })).min(3),
  /** 7. Real-world examples */
  examples: z.array(z.object({ title: z.string(), body: z.string() })).min(1),
  /** 8. Template ids (see templates registry) */
  templateIds: z.array(z.string()).default([]),
  /** 9. Common mistakes */
  mistakes: z.array(z.object({ mistake: z.string(), fix: z.string() })).min(2),
  /** 10. Best practices */
  bestPractices: z.array(z.string()).min(2),
  /** 11. Interview questions with model answers */
  interviewQuestions: z.array(z.object({ q: z.string(), a: z.string() })).min(2),
  /** 12. Practical assignment id (see assignments registry) */
  assignmentId: z.string().optional(),
  /** 13 + 14. Assessments (MCQ + scenario) */
  questions: z.array(questionSchema).min(10),
  caseStudyReferences: z.array(z.string()).default([]),
  keyTakeaways: z.array(z.string()).min(3),
  references: z.array(referenceSchema).default([]),
});
export type Topic = z.infer<typeof topicSchema>;

export const learningLevelSchema = z.number().int().min(1).max(6);

export const pathSchema = z.object({
  id: z.string(),
  number: z.number().int(),
  title: z.string(),
  shortTitle: z.string(),
  description: z.string(),
  difficulty: difficultySchema,
  level: learningLevelSchema,
  competencies: z.array(competencySchema).min(1),
  estimatedHours: z.number().positive(),
  /** Full curriculum outline, in order. Topics with authored content are linked by id. */
  outline: z.array(z.object({ title: z.string(), topicId: z.string().optional() })).min(5),
  /** Ids of path-level final assessment questions (in addition to topic questions). */
  finalAssessmentIds: z.array(z.string()).default([]),
});
export type LearningPath = z.infer<typeof pathSchema>;

/* ------------------------------------------------------------------ */
/* Simulations (case studies + capstone share one engine)              */
/* ------------------------------------------------------------------ */

export const effectsSchema = z.object({
  budget: z.number().optional(), // currency units (+ saves, − spends)
  days: z.number().optional(), // calendar days consumed (+ consumes)
  trust: z.number().optional(), // stakeholder trust, −20..+20
  quality: z.number().optional(), // solution quality, −20..+20
  impact: z.number().optional(), // projected business impact, −20..+20
});
export type Effects = z.infer<typeof effectsSchema>;

export const investigationSchema = z.object({
  id: z.string(),
  label: z.string(),
  /** Who/what you consult, e.g. "Interview: Operations Manager" */
  source: z.string(),
  cost: effectsSchema.default({}),
  /** Information revealed. */
  reveal: z.object({ title: z.string(), body: z.string(), data: z.array(z.array(z.string())).optional() }),
  /** Was this a high-value line of inquiry? Drives the investigation score. */
  value: z.enum(['critical', 'useful', 'low']),
  why: z.string(),
});
export type Investigation = z.infer<typeof investigationSchema>;

export const decisionOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
  /** 0–10 quality of the decision. */
  score: z.number().min(0).max(10),
  effects: effectsSchema.default({}),
  consequence: z.string(),
  explanation: z.string(),
  /** Option only appears once this investigation was performed. */
  requires: z.string().optional(),
});
export type DecisionOption = z.infer<typeof decisionOptionSchema>;

export const decisionSchema = z.object({
  id: z.string(),
  prompt: z.string(),
  competency: competencySchema,
  hint: z.string(),
  options: z.array(decisionOptionSchema).min(2),
});
export type Decision = z.infer<typeof decisionSchema>;

export const eventSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  effects: effectsSchema.default({}),
});
export type SimEvent = z.infer<typeof eventSchema>;

export const stageSchema = z.object({
  id: z.string(),
  title: z.string(),
  brief: z.string(),
  event: eventSchema.optional(),
  investigations: z.array(investigationSchema).default([]),
  decisions: z.array(decisionSchema).min(1),
  /** Optional stakeholder conversation embedded in this stage. */
  conversationId: z.string().optional(),
});
export type Stage = z.infer<typeof stageSchema>;

export const stakeholderProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  title: z.string(),
  personality: z.string(),
  goals: z.string(),
  concerns: z.string(),
  communicationStyle: z.string(),
  hiddenPriority: z.string(),
});
export type StakeholderProfile = z.infer<typeof stakeholderProfileSchema>;

export const caseStudySchema = z.object({
  id: z.string(),
  number: z.number().int(),
  title: z.string(),
  company: z.string(),
  industry: z.string(),
  difficulty: difficultySchema,
  estimatedMinutes: z.number(),
  /** Paths that should be completed first (soft lock). */
  prerequisitePaths: z.array(z.string()).default([]),
  summary: z.string(),
  background: z.string(),
  orgStructure: z.string(),
  challenge: z.string(),
  constraints: z.array(z.string()),
  startingBudget: z.number(),
  timelineDays: z.number(),
  /** Data available at the start — everything else must be investigated. */
  initialData: z.array(z.array(z.string())),
  stakeholders: z.array(stakeholderProfileSchema).min(2),
  stages: z.array(stageSchema).min(2),
  scoringRubric: z.array(z.object({ criterion: z.string(), description: z.string() })).min(3),
  modelSolution: z.string(),
  competencies: z.array(competencySchema),
});
export type CaseStudy = z.infer<typeof caseStudySchema>;

/* ------------------------------------------------------------------ */
/* Stakeholder conversations                                           */
/* ------------------------------------------------------------------ */

export const conversationDimensionSchema = z.enum([
  'professionalism',
  'clarity',
  'business',
  'questioning',
  'negotiation',
  'confidence',
  'challenge',
]);
export type ConversationDimension = z.infer<typeof conversationDimensionSchema>;

export const conversationChoiceSchema = z.object({
  id: z.string(),
  text: z.string(),
  scores: z.partialRecord(conversationDimensionSchema, z.number().min(-2).max(2)),
  reaction: z.string(),
  feedback: z.string(),
  next: z.string(),
});

export const conversationNodeSchema = z.object({
  id: z.string(),
  /** Speaker's line. */
  line: z.string(),
  /** Narration / stage direction. */
  narration: z.string().optional(),
  choices: z.array(conversationChoiceSchema).default([]),
  /** End nodes have an outcome and no choices. */
  outcome: z.object({ tone: z.enum(['positive', 'mixed', 'negative']), summary: z.string() }).optional(),
});
export type ConversationNode = z.infer<typeof conversationNodeSchema>;

export const conversationSchema = z.object({
  id: z.string(),
  title: z.string(),
  skill: z.string(),
  competency: competencySchema,
  difficulty: difficultySchema,
  characterId: z.string(),
  situation: z.string(),
  startNodeId: z.string(),
  nodes: z.array(conversationNodeSchema).min(3),
  debrief: z.string(),
});
export type Conversation = z.infer<typeof conversationSchema>;

export const characterSchema = stakeholderProfileSchema.extend({
  role: z.string(),
  expectations: z.string(),
});
export type Character = z.infer<typeof characterSchema>;

/* ------------------------------------------------------------------ */
/* Assignments & templates                                             */
/* ------------------------------------------------------------------ */

export const assignmentSchema = z.object({
  id: z.string(),
  number: z.number().int(),
  title: z.string(),
  competency: competencySchema,
  difficulty: difficultySchema,
  brief: z.string(),
  scenario: z.string(),
  /** Each field is a separate answer box. */
  fields: z.array(z.object({ id: z.string(), label: z.string(), guidance: z.string() })).min(1),
  /** Structured rubric used for self-review + automatic coverage check. */
  rubric: z.array(
    z.object({ id: z.string(), criterion: z.string(), lookFor: z.array(z.string()).min(1), weight: z.number() }),
  ),
  modelAnswer: z.array(z.object({ fieldId: z.string(), answer: z.string() })),
  templateId: z.string().optional(),
});
export type Assignment = z.infer<typeof assignmentSchema>;

export const templateSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(['tna', 'design', 'project', 'evaluation', 'stakeholder', 'quality']),
  purpose: z.string(),
  whenRequired: z.string(),
  createdBy: z.string(),
  reviewedBy: z.string(),
  commonMistakes: z.array(z.string()).min(2),
  /** Editable template sections: heading + prompt for the author. */
  sections: z.array(z.object({ id: z.string(), heading: z.string(), prompt: z.string(), sample: z.string() })).min(3),
});
export type Template = z.infer<typeof templateSchema>;
