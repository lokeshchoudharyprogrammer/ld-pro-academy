import type { TopicInput } from '../types';

export const blooms: TopicInput = {
  id: 'id-blooms',
  pathId: 'p1-fundamentals',
  title: "Bloom's Taxonomy",
  description: 'A framework for classifying the level of thinking an objective, activity or question demands — and keeping all three aligned.',
  difficulty: 'beginner',
  competency: 'instructional-design',
  estimatedMinutes: 20,
  prerequisites: ['id-what-is-id'],
  learningObjectives: [
    'List the six levels of the revised Bloom\'s taxonomy in order.',
    'Classify objectives and questions by cognitive level.',
    'Rewrite a low-level objective so it matches the performance the job requires.',
  ],
  plainEnglish:
    'Bloom\'s taxonomy is a ladder of thinking. At the bottom you just remember facts; at the top you judge situations and create something new. Training often teaches at the bottom of the ladder while the job needs the top. Bloom helps you spot that mismatch.',
  sections: [
    {
      heading: 'The revised taxonomy (established framework)',
      paragraphs: [
        'Benjamin Bloom and colleagues published the original taxonomy of educational objectives in 1956. Anderson and Krathwohl revised it in 2001, renaming the levels as verbs and placing "Create" at the top.',
      ],
      table: [
        ['Level', 'Learner can…', 'Example verbs', 'Corporate example'],
        ['Remember', 'Recall facts', 'list, define, name', 'List the five refund categories'],
        ['Understand', 'Explain meaning', 'explain, summarise, classify', 'Explain why a refund needs approval'],
        ['Apply', 'Use a procedure in a situation', 'calculate, perform, use', 'Process a refund in the system'],
        ['Analyse', 'Break down, find causes', 'compare, diagnose, differentiate', 'Diagnose why a refund was rejected'],
        ['Evaluate', 'Judge using criteria', 'decide, justify, prioritise', 'Decide whether to approve an exceptional refund'],
        ['Create', 'Produce something new', 'design, plan, construct', 'Design a refund process for a new product'],
      ],
    },
    {
      heading: 'Why alignment matters',
      paragraphs: [
        'The most common design failure Bloom exposes is misalignment: the job requires evaluating situations, the objective says "understand", the content explains, and the test asks for recall. Learners pass the test and still fail on the job. Aligning objective, practice and assessment at the level the job demands is what makes training transfer.',
      ],
      callout: { tone: 'tip', text: 'Check alignment by putting the objective, the main practice activity and the assessment item side by side. All three should use the same verb level.' },
    },
    {
      heading: 'Limits of the model',
      paragraphs: [
        'Bloom describes cognitive (thinking) skills. Psychomotor skills (operating equipment) and affective outcomes (attitudes, values) need other frameworks. Also, the levels are not strictly sequential in practice — people often learn facts while applying them. Use Bloom as a design check, not a rigid sequence.',
      ],
    },
  ],
  steps: [
    { title: 'Identify the real job task', detail: 'What does the performer actually do and decide?' },
    { title: 'Find its Bloom level', detail: 'Most job tasks are Apply, Analyse or Evaluate.' },
    { title: 'Write the objective at that level', detail: 'Use a verb from that level, never "understand" or "know".' },
    { title: 'Design practice at the same level', detail: 'Decisions and tasks, not reading.' },
    { title: 'Write assessment items at the same level', detail: 'Scenario questions for Analyse/Evaluate, not recall.' },
  ],
  examples: [
    {
      title: 'Raising the level of a compliance objective',
      body: 'Before: "Employees will understand the gifts and hospitality policy" (vague, Understand). The job: employees receive invitations and must decide whether to accept, declare or decline (Evaluate). After: "Given a gift or hospitality offer, employees will decide whether to accept, declare or decline it, citing the relevant threshold." Assessment changes from "What is the gift threshold?" to six realistic offers to judge.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Using "understand", "know" or "be aware of" in objectives.', fix: 'Use observable verbs at the level the job requires.' },
    { mistake: 'Testing recall for a judgement-based job.', fix: 'Use scenario or decision items for Analyse and Evaluate objectives.' },
    { mistake: 'Treating the levels as a rigid sequence.', fix: 'Teach facts in the context of applying them.' },
  ],
  bestPractices: [
    'Target the highest level the job actually requires — not higher, not lower.',
    'Keep a verb list next to you when writing objectives.',
    'Audit existing quizzes: what share of items are recall only?',
  ],
  interviewQuestions: [
    { q: 'How do you use Bloom\'s taxonomy in your work?', a: 'Mainly as an alignment check. I identify the level the job task requires, write the objective at that level, and make sure practice and assessment match it. It quickly exposes recall quizzes for jobs that require judgement.' },
    { q: 'What are the limitations of Bloom\'s taxonomy?', a: 'It covers cognitive skills only, the levels are not strictly hierarchical in real learning, and verbs can be misclassified out of context. I use it as a design tool, combined with task analysis.' },
  ],
  questions: [
    { id: 'q-bl-1', type: 'ordering', difficulty: 'beginner', competency: 'instructional-design', stem: 'Order the revised Bloom\'s levels from lowest to highest.', items: [{ id: '1', text: 'Remember' }, { id: '2', text: 'Understand' }, { id: '3', text: 'Apply' }, { id: '4', text: 'Analyse' }, { id: '5', text: 'Evaluate' }, { id: '6', text: 'Create' }], explanation: 'Remember → Understand → Apply → Analyse → Evaluate → Create (Anderson & Krathwohl, 2001).' },
    { id: 'q-bl-2', type: 'single', difficulty: 'beginner', competency: 'instructional-design', stem: '"Decide whether to approve an exceptional refund request, justifying the decision" is at which level?', options: [{ id: 'a', text: 'Remember' }, { id: 'b', text: 'Apply' }, { id: 'c', text: 'Evaluate' }, { id: 'd', text: 'Create' }], answer: 'c', explanation: 'Judging against criteria and justifying is Evaluate.' },
    { id: 'q-bl-3', type: 'matching', difficulty: 'beginner', competency: 'instructional-design', stem: 'Match each verb to its Bloom level.', pairs: [{ id: 'a', left: 'List', right: 'Remember' }, { id: 'b', left: 'Calculate', right: 'Apply' }, { id: 'c', left: 'Diagnose', right: 'Analyse' }, { id: 'd', left: 'Design', right: 'Create' }], explanation: 'Verbs signal the level of thinking required.' },
    { id: 'q-bl-4', type: 'document-review', difficulty: 'intermediate', competency: 'instructional-design', context: 'Objective: "Supervisors will prioritise maintenance requests by safety risk." Assessment item: "Define the term \'critical safety risk\'."', stem: 'What is wrong?', options: [{ id: 'a', text: 'Nothing — the definition is needed' }, { id: 'b', text: 'The objective is at Evaluate but the item tests Remember' }, { id: 'c', text: 'The objective should be at Create' }, { id: 'd', text: 'The item is too hard' }], answer: 'b', explanation: 'A matching item would give several requests and ask supervisors to prioritise them.' },
    { id: 'q-bl-5', type: 'truefalse', difficulty: 'beginner', competency: 'instructional-design', stem: '"Understand" is a good verb for a performance objective because it is easy to measure.', answer: false, explanation: '"Understand" cannot be observed directly. Use observable verbs.' },
    { id: 'q-bl-6', type: 'single', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Who revised Bloom\'s taxonomy in 2001?', options: [{ id: 'a', text: 'Anderson and Krathwohl' }, { id: 'b', text: 'Kirkpatrick and Phillips' }, { id: 'c', text: 'Knowles and Holton' }, { id: 'd', text: 'Gagné and Briggs' }], answer: 'a', explanation: 'Lorin Anderson and David Krathwohl published the revision.' },
    { id: 'q-bl-7', type: 'multi', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Which TWO assessment items are at Analyse level or above?', options: [{ id: 'a', text: 'Name the three escalation tiers' }, { id: 'b', text: 'Review this incident log and identify the most likely root cause' }, { id: 'c', text: 'Given three supplier quotes, recommend one and justify it' }, { id: 'd', text: 'Define "service level agreement"' }], answers: ['b', 'c'], explanation: 'Identifying a root cause is Analyse; recommending with justification is Evaluate.' },
    { id: 'q-bl-8', type: 'scenario', difficulty: 'advanced', competency: 'instructional-design', context: 'Account managers must build renewal proposals tailored to each client\'s usage data.', stem: 'Which objective is at the right level?', options: [{ id: 'a', text: 'Know the renewal pricing tiers' }, { id: 'b', text: 'Explain the renewal process' }, { id: 'c', text: 'Given a client\'s usage report, create a renewal proposal that recommends the right tier and justifies it' }, { id: 'd', text: 'List the proposal template sections' }], answer: 'c', explanation: 'The job involves creating a tailored proposal — a Create/Evaluate task.' },
    { id: 'q-bl-9', type: 'fill', difficulty: 'beginner', competency: 'instructional-design', stem: 'The highest level of the revised Bloom\'s taxonomy is ______.', accepted: ['Create', 'Creating'], explanation: 'In the 2001 revision Create sits at the top.' },
    { id: 'q-bl-10', type: 'truefalse', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Bloom\'s cognitive taxonomy is well suited to describing psychomotor skills like operating a forklift.', answer: false, explanation: 'Psychomotor and affective domains need other frameworks.' },
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Bloom classifies the thinking level of objectives, activities and questions.',
    'Align objective, practice and assessment at the level the job demands.',
    'Most workplace tasks sit at Apply, Analyse or Evaluate — recall quizzes rarely fit.',
  ],
  references: [
    { citation: 'Bloom, B. et al. (1956). Taxonomy of Educational Objectives.', kind: 'framework' },
    { citation: 'Anderson, L. & Krathwohl, D. (2001). A Taxonomy for Learning, Teaching, and Assessing.', kind: 'framework' },
  ],
};
