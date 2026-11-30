import { useProgressStore } from '@/store/progressStore';
import { evaluateAssignment } from '@/engine/assignment';
import { getAssignment } from '@/content/registry';
import { appStorage } from '@/services/storage';

/** Integration: the learning workflow updates persisted progress correctly. */
describe('progress store workflows', () => {
  beforeEach(() => useProgressStore.getState().resetAll());

  it('opening a topic tracks it as in progress and logs activity', () => {
    useProgressStore.getState().openTopic('id-what-is-id');
    const s = useProgressStore.getState();
    expect(s.topics['id-what-is-id'].status).toBe('in-progress');
    expect(s.lastTopicId).toBe('id-what-is-id');
    expect(s.activityDays).toHaveLength(1);
  });

  it('passing a topic assessment completes the topic; failing does not', () => {
    const rec = useProgressStore.getState().recordQuiz;
    rec({ kind: 'topic', refId: 't-fail', percent: 60, total: 10, correct: 6, byCompetency: {}, wrongQuestionIds: [] });
    rec({ kind: 'topic', refId: 't-pass', percent: 80, total: 10, correct: 8, byCompetency: {}, wrongQuestionIds: [] });
    const s = useProgressStore.getState();
    expect(s.topics['t-fail']).toBeUndefined();
    expect(s.topics['t-pass'].status).toBe('completed');
    expect(s.quizAttempts).toHaveLength(2);
  });

  it('saves assignment drafts and submissions', () => {
    const a = getAssignment('asg-sme-questionnaire')!;
    const st = useProgressStore.getState();
    st.saveAssignment(a.id, { fields: { prep: 'draft text' }, status: 'draft' });
    expect(useProgressStore.getState().assignments[a.id].status).toBe('draft');
    const fb = evaluateAssignment(a, { prep: 'x' }, {});
    st.saveAssignment(a.id, { status: 'submitted', score: fb.score });
    const r = useProgressStore.getState().assignments[a.id];
    expect(r.status).toBe('submitted');
    expect(r.fields.prep).toBe('draft text');
  });

  it('persists to storage and survives a rehydrate (restart)', async () => {
    useProgressStore.getState().markTopicComplete('id-what-is-id');
    await new Promise((r) => setTimeout(r, 0));
    // Simulate an app restart: capture what was written to storage, wipe memory, restore storage, rehydrate.
    const saved = await appStorage.getItem('ldpro-progress-v1');
    expect(saved).toContain('id-what-is-id');
    useProgressStore.getState().resetAll();
    await appStorage.setItem('ldpro-progress-v1', saved as string);
    expect(useProgressStore.getState().topics['id-what-is-id']).toBeUndefined();
    await useProgressStore.persist.rehydrate();
    expect(useProgressStore.getState().topics['id-what-is-id'].status).toBe('completed');
  });
});
