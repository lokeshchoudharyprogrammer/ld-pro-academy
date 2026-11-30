import {
  competencyLevel,
  computeCompetencies,
  dayKey,
  learningStreak,
  pathProgress,
  weakTopics,
  type LearnerRecord,
  type QuizAttempt,
} from '@/engine/progress';
import type { LearningPath } from '@/content/schema';

const attempt = (refId: string, percent: number, date: string, extra: Partial<QuizAttempt> = {}): QuizAttempt => ({
  id: refId + date,
  kind: 'topic',
  refId,
  date,
  percent,
  total: 10,
  correct: Math.round(percent / 10),
  byCompetency: {},
  wrongQuestionIds: [],
  ...extra,
});

const emptyRec = (): LearnerRecord => ({ topics: {}, quizAttempts: [], simResults: [], conversationResults: [], assignments: {}, activityDays: [] });

describe('competency levels require practical evidence', () => {
  it('caps quiz-only learners at Practitioner', () => {
    expect(competencyLevel(100, null, null)).toBe(3);
  });
  it('needs an assignment or simulation for Advanced', () => {
    expect(competencyLevel(75, 72, null)).toBe(4);
    expect(competencyLevel(75, null, 72)).toBe(4);
  });
  it('needs knowledge, assignment and simulation all >= 80 for Expert', () => {
    expect(competencyLevel(90, 85, 79)).toBe(4);
    expect(competencyLevel(80, 80, 80)).toBe(5);
  });
  it('is Not started with no evidence', () => {
    expect(competencyLevel(null, null, null)).toBe(0);
  });
  it('computes from the learner record', () => {
    const rec = emptyRec();
    rec.quizAttempts.push(attempt('t1', 90, '2026-01-01', { byCompetency: { tna: { points: 9, total: 10 } } }));
    rec.assignments['a1'] = { fields: {}, status: 'submitted', updatedAt: '', selfReview: {}, score: 85 };
    rec.simResults.push({ caseId: 'c', date: '', overall: 80, byCompetency: { tna: 82 }, kind: 'case' });
    const tna = computeCompetencies(rec, { a1: 'tna' }).find((c) => c.id === 'tna')!;
    expect(tna.level).toBe('Expert');
    // Draft assignments are not evidence
    rec.assignments['a1'].status = 'draft';
    expect(computeCompetencies(rec, { a1: 'tna' }).find((c) => c.id === 'tna')!.level).toBe('Advanced');
  });
});

describe('path progress', () => {
  const path = {
    id: 'p', number: 1, title: 'P', shortTitle: 'P', description: '', difficulty: 'beginner', level: 1, competencies: ['tna'], estimatedHours: 1,
    outline: [{ title: 'a', topicId: 't1' }, { title: 'b', topicId: 't2' }, { title: 'c' }, { title: 'd' }, { title: 'e' }],
    finalAssessmentIds: [],
  } as LearningPath;
  it('measures completion against authored topics', () => {
    const pp = pathProgress(path, { t1: { status: 'completed', lastOpened: '' }, t2: { status: 'in-progress', lastOpened: '' } });
    expect(pp).toEqual({ total: 5, authored: 2, completed: 1, percent: 50 });
  });
});

describe('streak and weak topics', () => {
  it('counts consecutive days, tolerating no activity yet today', () => {
    const today = new Date(2026, 10, 30);
    const d = (n: number) => dayKey(new Date(2026, 10, 30 - n));
    expect(learningStreak([d(0), d(1), d(2)], today)).toBe(3);
    expect(learningStreak([d(1), d(2)], today)).toBe(2);
    expect(learningStreak([d(2)], today)).toBe(0);
  });
  it('uses the latest attempt to find weak topics', () => {
    const w = weakTopics([attempt('t1', 40, '2026-01-01'), attempt('t1', 90, '2026-01-02'), attempt('t2', 50, '2026-01-01')]);
    expect(w.map((x) => x.topicId)).toEqual(['t2']);
  });
});
