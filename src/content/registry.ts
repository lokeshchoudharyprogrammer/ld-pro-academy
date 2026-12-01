/**
 * Content registry: the single place that knows which content exists.
 * Every entry is validated by its Zod schema at load time, so malformed
 * content fails fast (and in the content validation test) rather than
 * rendering broken screens.
 */
import { z } from 'zod';
import {
  assignmentSchema,
  caseStudySchema,
  characterSchema,
  conversationSchema,
  pathSchema,
  questionSchema,
  templateSchema,
  topicSchema,
  type Assignment,
  type CaseStudy,
  type Character,
  type CompetencyId,
  type Conversation,
  type LearningPath,
  type Question,
  type Template,
  type Topic,
} from './schema';
import { PATHS } from './paths';
import { TOPICS } from './topics';
import { CASES, CASE_CATALOGUE } from './cases';
import { CONVERSATIONS } from './conversations';
import { CHARACTERS } from './characters';
import { ASSIGNMENTS } from './assignments';
import { TEMPLATES } from './templates';
import { CAPSTONE } from './capstone';
import { PATH_FINAL_QUESTIONS } from './questions/pathFinals';

export const paths: LearningPath[] = z.array(pathSchema).parse(PATHS);
/** Curriculum order: path number, then position in the path outline. Registration order in TOPICS does not matter. */
const outlinePosition = new Map<string, number>();
for (const p of paths) p.outline.forEach((o, i) => o.topicId && outlinePosition.set(o.topicId, p.number * 1000 + i));
export const topics: Topic[] = z
  .array(topicSchema)
  .parse(TOPICS)
  .sort((a, b) => (outlinePosition.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (outlinePosition.get(b.id) ?? Number.MAX_SAFE_INTEGER));
export const caseStudies: CaseStudy[] = z.array(caseStudySchema).parse(CASES);
export const capstone: CaseStudy = caseStudySchema.parse(CAPSTONE);
export const conversations: Conversation[] = z.array(conversationSchema).parse(CONVERSATIONS);
export const characters: Character[] = z.array(characterSchema).parse(CHARACTERS);
export const assignments: Assignment[] = z.array(assignmentSchema).parse(ASSIGNMENTS);
export const templates: Template[] = z.array(templateSchema).parse(TEMPLATES);
export const pathFinalQuestions: Record<string, Question[]> = Object.fromEntries(
  Object.entries(PATH_FINAL_QUESTIONS).map(([k, v]) => [k, z.array(questionSchema).parse(v)]),
);
export { CASE_CATALOGUE };

const byId = <T extends { id: string }>(arr: T[]) => new Map(arr.map((x) => [x.id, x]));
const topicMap = byId(topics);
const pathMap = byId(paths);
const caseMap = byId([...caseStudies, capstone]);
const convMap = byId(conversations);
const charMap = byId(characters);
const asgMap = byId(assignments);
const tplMap = byId(templates);

export const getTopic = (id: string) => topicMap.get(id);
export const getPath = (id: string) => pathMap.get(id);
export const getCase = (id: string) => caseMap.get(id);
export const getConversation = (id: string) => convMap.get(id);
export const getCharacter = (id: string) => charMap.get(id);
export const getAssignment = (id: string) => asgMap.get(id);
export const getTemplate = (id: string) => tplMap.get(id);

export const topicsForPath = (pathId: string) => topics.filter((t) => t.pathId === pathId);

/** Question bank: all topic questions plus path final questions, de-duplicated by id. */
export const questionBank: Question[] = (() => {
  const seen = new Set<string>();
  const all: Question[] = [];
  for (const q of [...topics.flatMap((t) => t.questions), ...Object.values(pathFinalQuestions).flat()]) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      all.push(q);
    }
  }
  return all;
})();

const questionTopic = new Map<string, string>();
for (const t of topics) for (const q of t.questions) questionTopic.set(q.id, t.id);
export const topicForQuestion = (qid: string) => questionTopic.get(qid);

/** Pool for a path's final assessment: path-level questions plus every topic question in the path. */
export function pathFinalPool(pathId: string): Question[] {
  return [...(pathFinalQuestions[pathId] ?? []), ...topicsForPath(pathId).flatMap((t) => t.questions)];
}

export const PATH_FINAL_MIN = 25;

export const assignmentCompetency: Record<string, CompetencyId> = Object.fromEntries(
  assignments.map((a) => [a.id, a.competency]),
);

export function contentStats() {
  return {
    paths: paths.length,
    outlineTopics: paths.reduce((s, p) => s + p.outline.length, 0),
    authoredTopics: topics.length,
    questions: questionBank.length,
    caseStudies: caseStudies.length,
    conversations: conversations.length,
    assignments: assignments.length,
    templates: templates.length,
  };
}
