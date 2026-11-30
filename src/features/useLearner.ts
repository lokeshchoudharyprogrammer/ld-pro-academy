import { useMemo } from 'react';
import { useProgressStore } from '@/store/progressStore';
import { assignmentCompetency, paths, topics, getTopic } from '@/content/registry';
import {
  averageScore,
  computeCompetencies,
  learningStreak,
  overallProgress,
  pathProgress,
  weakTopics,
} from '@/engine/progress';

/** Derived learner analytics shared by Home, Profile and Assessments. */
export function useLearner() {
  const topicsRec = useProgressStore((s) => s.topics);
  const quizAttempts = useProgressStore((s) => s.quizAttempts);
  const simResults = useProgressStore((s) => s.simResults);
  const conversationResults = useProgressStore((s) => s.conversationResults);
  const assignments = useProgressStore((s) => s.assignments);
  const activityDays = useProgressStore((s) => s.activityDays);
  const lastTopicId = useProgressStore((s) => s.lastTopicId);

  return useMemo(() => {
    const rec = { topics: topicsRec, quizAttempts, simResults, conversationResults, assignments, activityDays };
    const competencies = computeCompetencies(rec, assignmentCompetency);
    const overall = overallProgress(paths, topicsRec);
    const byPath = paths.map((p) => ({ path: p, ...pathProgress(p, topicsRec) }));
    const weak = weakTopics(quizAttempts)
      .map((w) => ({ ...w, topic: getTopic(w.topicId) }))
      .filter((w) => w.topic);
    const nextTopic =
      (lastTopicId && topicsRec[lastTopicId]?.status !== 'completed' ? getTopic(lastTopicId) : undefined) ??
      topics.find((t) => topicsRec[t.id]?.status !== 'completed');
    const submitted = Object.values(assignments).filter((a) => a.status === 'submitted').length;
    const casesCompleted = new Set(simResults.filter((r) => r.kind === 'case').map((r) => r.caseId)).size;
    const bestSim = simResults.length ? Math.max(...simResults.map((r) => r.overall)) : null;
    return {
      competencies,
      overall,
      byPath,
      weak,
      nextTopic,
      avgScore: averageScore(quizAttempts),
      streak: learningStreak(activityDays),
      submitted,
      casesCompleted,
      bestSim,
      quizAttempts,
      simResults,
      conversationResults,
    };
  }, [topicsRec, quizAttempts, simResults, conversationResults, assignments, activityDays, lastTopicId]);
}

/** Competency-group score used for the four headline dashboard scores. */
export function groupScore(
  comps: ReturnType<typeof computeCompetencies>,
  ids: string[],
): number | null {
  const vals = comps
    .filter((c) => ids.includes(c.id))
    .map((c) => {
      const parts = [c.knowledge, c.practice, c.simulation].filter((v): v is number => v !== null);
      return parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : null;
    })
    .filter((v): v is number => v !== null);
  return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
}
