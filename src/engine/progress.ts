/**
 * Progress, competency and recommendation logic. Pure functions over the
 * persisted learner record so they can be tested without React.
 */
import type { CompetencyId, LearningPath } from '@/content/schema';

export type QuizKind = 'topic' | 'path-final' | 'daily' | 'practice' | 'exam';

export interface QuizAttempt {
  id: string;
  kind: QuizKind;
  refId: string; // topicId / pathId / 'daily'
  date: string;
  percent: number;
  total: number;
  correct: number;
  byCompetency: Partial<Record<CompetencyId, { points: number; total: number }>>;
  wrongQuestionIds: string[];
}

export interface SimResult {
  caseId: string;
  date: string;
  overall: number;
  byCompetency: Partial<Record<CompetencyId, number>>;
  kind: 'case' | 'capstone';
}

export interface ConversationResult {
  conversationId: string;
  competency: CompetencyId;
  date: string;
  overall: number;
}

export interface AssignmentRecord {
  fields: Record<string, string>;
  status: 'draft' | 'submitted';
  updatedAt: string;
  selfReview: Record<string, boolean>;
  /** 0..100 combined rubric score at submission */
  score?: number;
}

export interface TopicRecord {
  status: 'in-progress' | 'completed';
  lastOpened: string;
  completedAt?: string;
}

export interface LearnerRecord {
  topics: Record<string, TopicRecord>;
  quizAttempts: QuizAttempt[];
  simResults: SimResult[];
  conversationResults: ConversationResult[];
  assignments: Record<string, AssignmentRecord>;
  activityDays: string[];
}

/* ---------------- Paths ---------------- */

export function pathProgress(path: LearningPath, topics: LearnerRecord['topics']) {
  const total = path.outline.length;
  const authored = path.outline.filter((o) => o.topicId).length;
  const completed = path.outline.filter((o) => o.topicId && topics[o.topicId]?.status === 'completed').length;
  return {
    total,
    authored,
    completed,
    /** Completion is measured against available (authored) topics. */
    percent: authored ? Math.round((completed / authored) * 100) : 0,
  };
}

export function overallProgress(paths: LearningPath[], topics: LearnerRecord['topics']) {
  let authored = 0;
  let completed = 0;
  for (const p of paths) {
    const pp = pathProgress(p, topics);
    authored += pp.authored;
    completed += pp.completed;
  }
  return { authored, completed, percent: authored ? Math.round((completed / authored) * 100) : 0 };
}

/** A topic is complete when its assessment has been passed. */
export function shouldCompleteTopic(percent: number, passMark = 70) {
  return percent >= passMark;
}

/* ---------------- Streak ---------------- */

export function dayKey(d: Date = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function learningStreak(days: string[], today: Date = new Date()): number {
  const set = new Set(days);
  let streak = 0;
  const cursor = new Date(today);
  // If nothing today yet, the streak can still be alive from yesterday.
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (set.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/* ---------------- Competencies ---------------- */

export const COMPETENCIES: { id: CompetencyId; label: string }[] = [
  { id: 'business-analysis', label: 'Business Analysis' },
  { id: 'tna', label: 'Training Needs Analysis' },
  { id: 'action-mapping', label: 'Action Mapping' },
  { id: 'instructional-design', label: 'Instructional Design' },
  { id: 'solution-architecture', label: 'Learning Solution Architecture' },
  { id: 'project-management', label: 'Project Management' },
  { id: 'stakeholder-management', label: 'Stakeholder Management' },
  { id: 'sme-management', label: 'SME Management' },
  { id: 'evaluation', label: 'Learning Evaluation' },
  { id: 'leadership', label: 'Leadership & Team Management' },
];

export const LEVELS = ['Not started', 'Beginner', 'Developing', 'Practitioner', 'Advanced', 'Expert'] as const;
export type CompetencyLevel = (typeof LEVELS)[number];

export interface CompetencyStatus {
  id: CompetencyId;
  label: string;
  knowledge: number | null; // avg quiz %, null if no evidence
  practice: number | null; // best assignment score
  simulation: number | null; // best simulation/conversation score
  level: CompetencyLevel;
  levelIndex: number;
  /** What evidence is still needed for the next level. */
  nextStep: string;
}

/**
 * Levels require *practical* evidence, not just quiz scores:
 *  - Beginner:     any quiz evidence
 *  - Developing:   knowledge >= 60
 *  - Practitioner: knowledge >= 70 (quiz-only learners cap here)
 *  - Advanced:     Practitioner + (assignment >= 70 OR simulation >= 70)
 *  - Expert:       knowledge >= 80 AND assignment >= 80 AND simulation >= 80
 */
export function competencyLevel(knowledge: number | null, practice: number | null, simulation: number | null) {
  const k = knowledge ?? 0;
  const p = practice ?? 0;
  const s = simulation ?? 0;
  const hasAny = knowledge !== null || practice !== null || simulation !== null;
  if (!hasAny) return 0;
  if (k >= 80 && p >= 80 && s >= 80) return 5;
  if (k >= 70 && (p >= 70 || s >= 70)) return 4;
  if (k >= 70) return 3;
  if (k >= 60 || p >= 60 || s >= 60) return 2;
  return 1;
}

function nextStepFor(level: number, k: number | null, p: number | null, s: number | null): string {
  switch (level) {
    case 0:
      return 'Take a topic assessment to establish a baseline.';
    case 1:
      return 'Raise your assessment average to 60% or more.';
    case 2:
      return 'Reach a 70% assessment average to become a Practitioner.';
    case 3:
      return 'Show practical evidence: score 70%+ on an assignment or simulation.';
    case 4: {
      const missing = [
        (k ?? 0) < 80 ? 'assessment average 80%+' : null,
        (p ?? 0) < 80 ? 'an assignment scored 80%+' : null,
        (s ?? 0) < 80 ? 'a simulation scored 80%+' : null,
      ].filter(Boolean);
      return `For Expert you still need: ${missing.join(', ')}.`;
    }
    default:
      return 'Expert level reached. Mentor others and keep your evidence current.';
  }
}

export function computeCompetencies(
  rec: LearnerRecord,
  assignmentCompetency: Record<string, CompetencyId>,
): CompetencyStatus[] {
  return COMPETENCIES.map(({ id, label }) => {
    let pts = 0;
    let tot = 0;
    for (const a of rec.quizAttempts) {
      const c = a.byCompetency[id];
      if (c) {
        pts += c.points;
        tot += c.total;
      }
    }
    const knowledge = tot ? Math.round((pts / tot) * 100) : null;

    const practiceScores = Object.entries(rec.assignments)
      .filter(([aid, r]) => assignmentCompetency[aid] === id && r.status === 'submitted' && r.score !== undefined)
      .map(([, r]) => r.score as number);
    const practice = practiceScores.length ? Math.max(...practiceScores) : null;

    const simScores = [
      ...rec.simResults.map((r) => r.byCompetency[id]).filter((v): v is number => v !== undefined),
      ...rec.conversationResults.filter((r) => r.competency === id).map((r) => r.overall),
    ];
    const simulation = simScores.length ? Math.max(...simScores) : null;

    const levelIndex = competencyLevel(knowledge, practice, simulation);
    return {
      id,
      label,
      knowledge,
      practice,
      simulation,
      levelIndex,
      level: LEVELS[levelIndex],
      nextStep: nextStepFor(levelIndex, knowledge, practice, simulation),
    };
  });
}

/* ---------------- Weak areas & recommendations ---------------- */

export interface TopicScore {
  topicId: string;
  best: number;
  latest: number;
  attempts: number;
}

export function topicScores(attempts: QuizAttempt[]): TopicScore[] {
  const map = new Map<string, TopicScore>();
  const sorted = [...attempts].filter((a) => a.kind === 'topic').sort((a, b) => a.date.localeCompare(b.date));
  for (const a of sorted) {
    const cur = map.get(a.refId);
    map.set(a.refId, {
      topicId: a.refId,
      best: Math.max(cur?.best ?? 0, a.percent),
      latest: a.percent,
      attempts: (cur?.attempts ?? 0) + 1,
    });
  }
  return [...map.values()];
}

/** Topics whose latest score is below the pass mark, weakest first. */
export function weakTopics(attempts: QuizAttempt[], passMark = 70): TopicScore[] {
  return topicScores(attempts)
    .filter((t) => t.latest < passMark)
    .sort((a, b) => a.latest - b.latest);
}

export function averageScore(attempts: QuizAttempt[]): number | null {
  if (!attempts.length) return null;
  return Math.round(attempts.reduce((a, b) => a + b.percent, 0) / attempts.length);
}
