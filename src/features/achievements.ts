import type { LearnerRecord } from '@/engine/progress';
import { learningStreak } from '@/engine/progress';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
}

/** Achievements are derived from evidence, never stored separately. */
export function achievements(rec: LearnerRecord): Achievement[] {
  const completedTopics = Object.values(rec.topics).filter((t) => t.status === 'completed').length;
  const submitted = Object.values(rec.assignments).filter((a) => a.status === 'submitted');
  const best = (xs: number[]) => (xs.length ? Math.max(...xs) : 0);
  return [
    { id: 'first-topic', title: 'First step', description: 'Complete your first topic.', earned: completedTopics >= 1 },
    { id: 'five-topics', title: 'Building foundations', description: 'Complete 5 topics.', earned: completedTopics >= 5 },
    { id: 'perfect', title: 'Flawless', description: 'Score 100% on an assessment.', earned: rec.quizAttempts.some((a) => a.percent === 100) },
    { id: 'first-assignment', title: 'Practitioner', description: 'Submit a practical assignment.', earned: submitted.length >= 1 },
    { id: 'strong-assignment', title: 'Model work', description: 'Score 80%+ on an assignment.', earned: best(submitted.map((a) => a.score ?? 0)) >= 80 },
    { id: 'first-case', title: 'Consultant', description: 'Finish a case study simulation.', earned: rec.simResults.some((r) => r.kind === 'case') },
    { id: 'case-pro', title: 'Trusted advisor', description: 'Score 85%+ in a case study.', earned: best(rec.simResults.map((r) => r.overall)) >= 85 },
    { id: 'negotiator', title: 'Negotiator', description: 'Score 75%+ in a stakeholder conversation.', earned: best(rec.conversationResults.map((r) => r.overall)) >= 75 },
    { id: 'capstone', title: 'L&D Project Owner', description: 'Complete the capstone simulation.', earned: rec.simResults.some((r) => r.kind === 'capstone') },
    { id: 'streak-7', title: 'Habit formed', description: 'Learn 7 days in a row.', earned: learningStreak(rec.activityDays) >= 7 },
  ];
}
