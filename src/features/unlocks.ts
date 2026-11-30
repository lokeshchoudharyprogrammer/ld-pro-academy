import type { SimResult, TopicRecord } from '@/engine/progress';

export const CAPSTONE_MIN_TOPICS = 3;

/** The capstone unlocks after practical evidence: one completed case study and passed topics. */
export function capstoneUnlock(topics: Record<string, TopicRecord>, sims: SimResult[]) {
  const passed = Object.values(topics).filter((t) => t.status === 'completed').length;
  const caseDone = sims.some((s) => s.kind === 'case');
  const unlocked = passed >= CAPSTONE_MIN_TOPICS && caseDone;
  const missing = [
    passed < CAPSTONE_MIN_TOPICS ? `pass ${CAPSTONE_MIN_TOPICS - passed} more topic assessment${CAPSTONE_MIN_TOPICS - passed > 1 ? 's' : ''}` : null,
    !caseDone ? 'complete one business case study' : null,
  ].filter(Boolean);
  return { unlocked, reason: unlocked ? '' : `To unlock: ${missing.join(' and ')}.` };
}
