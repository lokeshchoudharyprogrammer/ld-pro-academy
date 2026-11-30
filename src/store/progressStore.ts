import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { appStorage } from '@/services/storage';
import type { ConvState } from '@/engine/conversation';
import {
  dayKey,
  shouldCompleteTopic,
  type AssignmentRecord,
  type ConversationResult,
  type LearnerRecord,
  type QuizAttempt,
  type SimResult,
} from '@/engine/progress';
import type { SimState } from '@/engine/simulation';

export interface Settings {
  theme: 'system' | 'light' | 'dark';
  displayName: string;
  weeklyGoalTopics: number;
  goals: string[];
}

export interface ProgressState extends LearnerRecord {
  settings: Settings;
  /** In-progress simulations keyed by case id (resume support). */
  activeSims: Record<string, SimState>;
  activeConversations: Record<string, ConvState>;
  /** Edited document templates: templateId -> sectionId -> text */
  templateDrafts: Record<string, Record<string, string>>;
  lastTopicId?: string;
  hydrated: boolean;

  setHydrated: () => void;
  updateSettings: (s: Partial<Settings>) => void;
  openTopic: (topicId: string) => void;
  markTopicComplete: (topicId: string) => void;
  recordQuiz: (attempt: Omit<QuizAttempt, 'id' | 'date'>) => QuizAttempt;
  saveSim: (sim: SimState) => void;
  clearSim: (caseId: string) => void;
  recordSimResult: (r: Omit<SimResult, 'date'>) => void;
  saveConversation: (c: ConvState) => void;
  clearConversation: (id: string) => void;
  recordConversation: (r: Omit<ConversationResult, 'date'>) => void;
  saveAssignment: (id: string, patch: Partial<AssignmentRecord>) => void;
  saveTemplateDraft: (templateId: string, sectionId: string, text: string) => void;
  resetAll: () => void;
}

const initialRecord = (): Omit<
  ProgressState,
  | 'setHydrated'
  | 'updateSettings'
  | 'openTopic'
  | 'markTopicComplete'
  | 'recordQuiz'
  | 'saveSim'
  | 'clearSim'
  | 'recordSimResult'
  | 'saveConversation'
  | 'clearConversation'
  | 'recordConversation'
  | 'saveAssignment'
  | 'saveTemplateDraft'
  | 'resetAll'
> => ({
  topics: {},
  quizAttempts: [],
  simResults: [],
  conversationResults: [],
  assignments: {},
  activityDays: [],
  activeSims: {},
  activeConversations: {},
  templateDrafts: {},
  lastTopicId: undefined,
  hydrated: false,
  settings: { theme: 'system', displayName: '', weeklyGoalTopics: 3, goals: [] },
});

const touchDay = (days: string[]) => {
  const today = dayKey();
  return days.includes(today) ? days : [...days, today].slice(-400);
};

let counter = 0;
const uid = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      ...initialRecord(),
      setHydrated: () => set({ hydrated: true }),
      updateSettings: (s) => set((st) => ({ settings: { ...st.settings, ...s } })),
      openTopic: (topicId) =>
        set((st) => ({
          lastTopicId: topicId,
          activityDays: touchDay(st.activityDays),
          topics: {
            ...st.topics,
            [topicId]: {
              ...(st.topics[topicId] ?? { status: 'in-progress' }),
              lastOpened: new Date().toISOString(),
            },
          },
        })),
      markTopicComplete: (topicId) =>
        set((st) => ({
          topics: {
            ...st.topics,
            [topicId]: {
              status: 'completed',
              lastOpened: new Date().toISOString(),
              completedAt: st.topics[topicId]?.completedAt ?? new Date().toISOString(),
            },
          },
        })),
      recordQuiz: (a) => {
        const attempt: QuizAttempt = { ...a, id: uid(), date: new Date().toISOString() };
        set((st) => {
          const topics =
            a.kind === 'topic' && shouldCompleteTopic(a.percent)
              ? {
                  ...st.topics,
                  [a.refId]: {
                    status: 'completed' as const,
                    lastOpened: new Date().toISOString(),
                    completedAt: st.topics[a.refId]?.completedAt ?? new Date().toISOString(),
                  },
                }
              : st.topics;
          return {
            quizAttempts: [...st.quizAttempts, attempt].slice(-500),
            activityDays: touchDay(st.activityDays),
            topics,
          };
        });
        return attempt;
      },
      saveSim: (sim) =>
        set((st) => ({ activeSims: { ...st.activeSims, [sim.caseId]: sim }, activityDays: touchDay(st.activityDays) })),
      clearSim: (caseId) =>
        set((st) => {
          const { [caseId]: _removed, ...rest } = st.activeSims;
          return { activeSims: rest };
        }),
      recordSimResult: (r) => set((st) => ({ simResults: [...st.simResults, { ...r, date: new Date().toISOString() }] })),
      saveConversation: (c) =>
        set((st) => ({ activeConversations: { ...st.activeConversations, [c.conversationId]: c } })),
      clearConversation: (id) =>
        set((st) => {
          const { [id]: _removed, ...rest } = st.activeConversations;
          return { activeConversations: rest };
        }),
      recordConversation: (r) =>
        set((st) => ({
          conversationResults: [...st.conversationResults, { ...r, date: new Date().toISOString() }],
          activityDays: touchDay(st.activityDays),
        })),
      saveAssignment: (id, patch) =>
        set((st) => ({
          activityDays: touchDay(st.activityDays),
          assignments: {
            ...st.assignments,
            [id]: {
              ...(st.assignments[id] ?? { fields: {}, status: 'draft', selfReview: {} }),
              ...patch,
              updatedAt: new Date().toISOString(),
            },
          },
        })),
      saveTemplateDraft: (templateId, sectionId, text) =>
        set((st) => ({
          templateDrafts: {
            ...st.templateDrafts,
            [templateId]: { ...(st.templateDrafts[templateId] ?? {}), [sectionId]: text },
          },
        })),
      resetAll: () => set({ ...initialRecord(), hydrated: true }),
    }),
    {
      name: 'ldpro-progress-v1',
      version: 1,
      storage: createJSONStorage(() => appStorage),
      partialize: ({ hydrated: _h, ...rest }) => rest,
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
