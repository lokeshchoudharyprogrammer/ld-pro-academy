import {
  assignments,
  capstone,
  caseStudies,
  characters,
  contentStats,
  conversations,
  getAssignment,
  getCase,
  getCharacter,
  getConversation,
  getTemplate,
  getTopic,
  paths,
  pathFinalPool,
  PATH_FINAL_MIN,
  questionBank,
  templates,
  topics,
} from '@/content/registry';
import { getNode, initConversation, choose, isFinished, scoreConversation } from '@/engine/conversation';
import { evaluateAssignment } from '@/engine/assignment';

// Importing the registry runs Zod validation on every content file.

describe('content integrity', () => {
  it('has all 12 learning paths and 10 characters', () => {
    expect(paths).toHaveLength(12);
    expect(characters).toHaveLength(10);
  });

  it('every outline topic link resolves to an authored topic in the right path', () => {
    for (const p of paths)
      for (const o of p.outline)
        if (o.topicId) {
          const t = getTopic(o.topicId);
          expect(t).toBeDefined();
          expect(t!.pathId).toBe(p.id);
        }
    for (const t of topics) expect(paths.find((p) => p.outline.some((o) => o.topicId === t.id))).toBeDefined();
  });

  it('every topic has >= 10 questions and valid cross-references', () => {
    for (const t of topics) {
      expect(t.questions.length).toBeGreaterThanOrEqual(10);
      for (const tid of t.templateIds) expect(getTemplate(tid)).toBeDefined();
      if (t.assignmentId) expect(getAssignment(t.assignmentId)).toBeDefined();
      for (const cid of t.caseStudyReferences) expect(getCase(cid)).toBeDefined();
    }
  });

  it('question ids are unique and answers are valid', () => {
    const ids = questionBank.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of questionBank) {
      if ('answer' in q && 'options' in q) expect(q.options.map((o) => o.id)).toContain(q.answer);
      if (q.type === 'multi') for (const a of q.answers) expect(q.options.map((o) => o.id)).toContain(a);
    }
  });

  it('case studies have consistent ids, requires and conversations', () => {
    for (const c of [...caseStudies, capstone]) {
      const invIds = new Set(c.stages.flatMap((s) => s.investigations.map((i) => i.id)));
      const decIds = c.stages.flatMap((s) => s.decisions.map((d) => d.id));
      expect(new Set(decIds).size).toBe(decIds.length);
      for (const s of c.stages) {
        if (s.conversationId) expect(getConversation(s.conversationId)).toBeDefined();
        for (const d of s.decisions) {
          for (const o of d.options) if (o.requires) expect(invIds.has(o.requires)).toBe(true);
          // At least one option must always be available without investigation
          expect(d.options.some((o) => !o.requires)).toBe(true);
        }
      }
    }
  });

  it('conversations reference real characters, all nodes resolve and reach an outcome', () => {
    for (const c of conversations) {
      expect(getCharacter(c.characterId)).toBeDefined();
      for (const n of c.nodes) {
        for (const ch of n.choices) expect(() => getNode(c, ch.next)).not.toThrow();
        if (!n.choices.length) expect(n.outcome).toBeDefined();
      }
      // Always taking the first choice terminates
      let s = initConversation(c);
      for (let i = 0; i < 20 && !isFinished(c, s); i++) s = choose(c, s, getNode(c, s.nodeId).choices[0].id);
      expect(isFinished(c, s)).toBe(true);
      expect(scoreConversation(c, s).overall).toBeGreaterThan(0);
    }
  });

  it('assignments have model answers for every field and valid templates', () => {
    expect(assignments).toHaveLength(10);
    for (const a of assignments) {
      for (const f of a.fields) expect(a.modelAnswer.find((m) => m.fieldId === f.id)).toBeDefined();
      if (a.templateId) expect(getTemplate(a.templateId)).toBeDefined();
      // A model answer, fully self-reviewed, should score well
      const fields = Object.fromEntries(a.modelAnswer.map((m) => [m.fieldId, m.answer]));
      const self = Object.fromEntries(a.rubric.map((r) => [r.id, true]));
      expect(evaluateAssignment(a, fields, self).score).toBeGreaterThanOrEqual(80);
    }
    expect(templates.length).toBeGreaterThanOrEqual(15);
  });

  it('reports content stats', () => {
    const s = contentStats();
    expect(s.paths).toBe(12);
    expect(s.questions).toBe(questionBank.length);
  });
});

describe('curriculum order', () => {
  it('lists topics in path-then-outline order regardless of registration order', () => {
    const pos = (id: string) => {
      for (const p of paths) {
        const i = p.outline.findIndex((o) => o.topicId === id);
        if (i >= 0) return p.number * 1000 + i;
      }
      return Infinity;
    };
    const order = topics.map((t) => pos(t.id));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(topics[0].id).toBe('id-what-is-id');
  });
});

describe('question bank coverage', () => {
  it('every path has a final-assessment pool large enough for the final exam', () => {
    for (const p of paths) expect(pathFinalPool(p.id).length).toBeGreaterThanOrEqual(PATH_FINAL_MIN);
  });
  it('mixes all difficulties and question types', () => {
    const types = new Set(questionBank.map((q) => q.type));
    for (const t of ['single', 'multi', 'truefalse', 'ordering', 'matching', 'fill', 'scenario', 'decision', 'document-review', 'case']) expect(types.has(t as any)).toBe(true);
    const diffs = new Set(questionBank.map((q) => q.difficulty));
    for (const d of ['beginner', 'intermediate', 'advanced']) expect(diffs.has(d as any)).toBe(true);
  });
});
