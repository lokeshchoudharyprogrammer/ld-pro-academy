import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const learningObjectives: TopicInput = {
  id: 'id-learning-objectives',
  pathId: 'p1-fundamentals',
  title: 'Learning Objectives',
  description: 'Writing objectives that state observable performance, the conditions and the standard, so design and assessment can follow from them.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-blooms'],
  learningObjectives: [
    'Write an objective with performance, conditions and criterion (Mager) or audience, behaviour, condition and degree (ABCD).',
    'Distinguish performance objectives from topic lists and learner-experience statements.',
    'Use objectives to drive practice, assessment and scope decisions.',
  ],
  plainEnglish:
    'A learning objective says what a person will be able to do after the learning, in terms you could watch or measure. It is the contract between the business, the designer and the learner. A good one makes content decisions easy: if it does not help someone reach the objective, it probably does not belong.',
  sections: [
    {
      heading: 'Mager\'s three parts',
      paragraphs: [
        'Robert Mager (1962) proposed that a useful objective has three components: the performance (what the learner will do), the conditions (what they are given or the situation) and the criterion (how well).',
      ],
      table: [
        ['Part', 'Question it answers', 'Example'],
        ['Performance', 'What will they do?', 'Calculate the refund amount'],
        ['Conditions', 'Given what?', 'Given a customer account screen and the refund policy'],
        ['Criterion', 'How well?', 'Correct to the nearest cent in all five cases'],
      ],
    },
    {
      heading: 'ABCD format',
      paragraphs: [
        'A related format from Heinich and colleagues adds the Audience: Audience, Behaviour, Condition, Degree. For example: "Billing agents (A) will calculate a pro-rata refund (B) from the account screen without a calculator (C) with no errors in five of five cases (D)."',
      ],
      callout: { tone: 'framework', text: 'Pick one format and use it consistently across a project so reviewers know what to expect.' },
    },
    {
      heading: 'What is not an objective',
      bullets: [
        'A topic list: "Cover the refund policy".',
        'A learner-experience statement: "Learners will enjoy the module".',
        'A vague mental state: "Understand", "know", "appreciate".',
        'An activity description: "Watch a video".',
      ],
      paragraphs: ['Replace each with an observable performance and, where the job demands it, the conditions and the standard.'],
    },
    {
      heading: 'Levels of objective',
      paragraphs: [
        'Programmes often have goals at several levels: business goals (results), terminal or program-level objectives (what people can do at the end) and enabling objectives (the sub-skills needed). Keep traceability between them so each enabling objective supports a terminal one and each terminal one supports a business goal. Do not create more objectives than the learners can practise and be assessed against.',
      ],
    },
  ],
  steps: [
    { title: 'Start from the job task', detail: 'What does the performer actually do?' },
    { title: 'Write the performance with an observable verb', detail: 'Pick a verb at the right Bloom level.' },
    { title: 'Add conditions', detail: 'Tools, information, constraints and context.' },
    { title: 'Add the criterion', detail: 'Accuracy, speed, completeness or a quality standard.' },
    { title: 'Check alignment', detail: 'Practice and assessment must match the objective.' },
    { title: 'Review with a stakeholder and SME', detail: 'Confirm it matches real job needs.' },
  ],
  examples: [
    {
      title: 'From vague to usable',
      body: 'Vague: "Understand data protection." Usable: "Given a customer data request, employees will decide within 10 minutes whether to release, redact or refuse it, citing the relevant policy clause, correct in 9 of 10 cases." This also tells the designer what to practise and how to assess.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Writing objectives as topics.', fix: 'Describe what learners will do, not what you will cover.' },
    { mistake: 'Using "understand" or "know".', fix: 'Use observable verbs aligned to the job.' },
    { mistake: 'Writing 30 objectives for a 30-minute module.', fix: 'Limit objectives to what can be practised and assessed.' },
  ],
  bestPractices: [
    'Test each objective: could an observer tell whether it was achieved?',
    'Trace each objective to a business goal and an assessment item.',
    'Share objectives with learners in plain language.',
  ],
  interviewQuestions: [
    { q: 'What makes a good learning objective?', a: 'It states an observable performance, the conditions and a criterion, is at the level the job demands and can be assessed. It is also traceable to a business goal. I check it by asking whether an observer could tell if someone had achieved it.' },
    { q: 'How do objectives affect the rest of the design?', a: 'They determine which content is necessary, what practice to design and how to assess. If a piece of content does not help someone reach an objective, I question whether it belongs.' },
  ],
  questions: [
    multi('q-obj-1', 'beginner', C, 'Which TWO are parts of Mager\'s objective?', ['Performance', 'Criterion', 'Font', 'Venue'], [0, 1], 'Mager\'s parts are performance, conditions and criterion.'),
    match('q-obj-2', 'intermediate', C, 'Match the part to the example.', [['Performance', 'Calculate the refund amount'], ['Conditions', 'Given the account screen and policy'], ['Criterion', 'No errors in five of five cases'], ['Audience', 'Billing agents']], 'ABCD and Mager\'s model overlap.'),
    mc('q-obj-3', 'beginner', C, 'Which is a well-formed objective?', ['Understand data protection', 'Cover the refund policy', 'Given a data request, decide to release, redact or refuse citing the policy, correct in 9 of 10 cases', 'Enjoy the module'], 2, 'It has performance, condition and criterion.'),
    tf('q-obj-4', 'beginner', C, '"Understand" is an observable verb suitable for objectives.', false, 'It cannot be directly observed.'),
    fill('q-obj-5', 'intermediate', C, 'ABCD stands for Audience, Behaviour, Condition and ______.', ['Degree'], 'ABCD adds Degree as the standard of performance.'),
    mc('q-obj-6', 'intermediate', C, 'A topic list such as "Cover the escalation policy" is…', ['An objective', 'A content statement, not a performance objective', 'A criterion', 'An assessment'], 1, 'It describes coverage, not learner performance.'),
    dec('q-obj-7', 'document-review', 'intermediate', C, 'Objective: "By the end, learners will appreciate the importance of quality."', 'What is the main flaw?', ['It is too specific', 'It is not observable or measurable', 'It is too long', 'It has a criterion'], 1, 'Replace "appreciate" with an observable performance.'),
    order('q-obj-8', 'intermediate', C, 'Order the process for writing an objective.', ['Start from the job task', 'Write the performance verb', 'Add conditions', 'Add criterion', 'Check alignment with practice and assessment'], 'Alignment is the final check.'),
    mc('q-obj-9', 'advanced', C, 'A 30-minute module has 18 objectives. What is the best action?', ['Keep all 18', 'Prioritise objectives that can be practised and assessed in the time', 'Add 18 slides', 'Remove assessment'], 1, 'Scope objectives to what is achievable.'),
    dec('q-obj-10', 'decision', 'advanced', C, 'A stakeholder wants the objective "Be aware of the new policy".', 'What do you propose?', ['Accept it', 'Ask what staff must do differently and rewrite it as an observable performance', 'Delete it', 'Write three more vague ones'], 1, 'Turn awareness into an observable action.'),
    tf('q-obj-11', 'intermediate', C, 'Each enabling objective should support a higher-level objective.', true, 'Traceability prevents irrelevant content.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Objectives state performance, conditions and criterion.',
    'Avoid topic lists and vague verbs.',
    'Align each objective with practice, assessment and a business goal.',
  ],
  references: [
    { citation: 'Mager, R. (1962/1997). Preparing Instructional Objectives. Center for Effective Performance.', kind: 'book' },
    { citation: 'Heinich, R. et al. (1996). Instructional Media and Technologies for Learning. Merrill.', kind: 'book' },
  ],
};
