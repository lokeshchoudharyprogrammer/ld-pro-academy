import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amPracticeActivities: TopicInput = {
  id: 'am-practice-activities',
  pathId: 'p3-action-mapping',
  title: 'Designing Practice Activities',
  description: 'How to turn each on-the-job action into a realistic decision-based activity with feedback that shows consequences.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['am-introduction'],
  learningObjectives: [
    'Distinguish a practice activity that rehearses a decision from a knowledge check.',
    'Write a realistic scenario stem with plausible options and consequence-based feedback.',
    'Choose an activity format that matches the action and the constraints.',
  ],
  plainEnglish:
    'People get better at a job by doing job-like things and seeing what happens. A practice activity gives learners a realistic situation, asks them to make the same decision they would make at work, and shows the result. Quizzes that ask "which of these is the definition?" do not do that.',
  sections: [
    {
      heading: 'What makes an activity "practice"',
      paragraphs: [
        'A practice activity has four ingredients: a realistic context, a decision the learner must make, plausible options (including the ones people really choose), and feedback that shows consequences rather than just "correct/incorrect".',
        'The activity should mirror the action on the map. If the action is "choose the right escalation route for a billing dispute", the activity presents a dispute and asks for the route, not the definition of "escalation".',
      ],
    },
    {
      heading: 'Writing realistic scenarios',
      paragraphs: [
        'Start from real incidents gathered during TNA. Include the data a person would actually see — a customer message, a form, a dashboard — and the pressure they face, such as a queue or a deadline.',
        'Options should be written from the point of view of the performer, using the mistakes that real people make. Distractors that nobody would choose teach nothing.',
      ],
      bullets: [
        'Use the language of the job, not the policy manual.',
        'Make every option something a competent person might choose.',
        'Keep the stem short; put detail in realistic artefacts (emails, tables).',
      ],
    },
    {
      heading: 'Feedback that teaches',
      paragraphs: [
        'Good feedback shows what happened next and why. "The customer calls back angrier because the refund will take 10 days and you did not say so" teaches more than "Incorrect". Offer a chance to try again or branch to a consequence before revealing the expert\'s reasoning.',
      ],
      callout: { tone: 'tip', text: 'Show the consequence first, the expert rationale second, and the rule last.' },
    },
    {
      heading: 'Formats and when to use them',
      paragraphs: ['Match the format to the action, the audience size and the production budget.'],
      table: [
        ['Format', 'Best for', 'Effort'],
        ['Branching scenario', 'Judgement under uncertainty, multi-step decisions', 'High'],
        ['Mini-scenario (single decision)', 'One decision with feedback', 'Low'],
        ['Role-play / simulation call', 'Conversation and interpersonal skills', 'Medium'],
        ['Case analysis / document review', 'Spotting errors or risk in real artefacts', 'Medium'],
        ['On-the-job assignment with manager', 'Skills that need real context and coaching', 'Medium'],
      ],
    },
    {
      heading: 'Spacing and repetition',
      paragraphs: [
        'One session rarely changes behaviour. Spacing practice over days or weeks, and revisiting the hardest decisions with new scenarios, improves retention (the spacing effect is well established in cognitive psychology). Even short follow-up scenarios sent after a course can help.',
      ],
    },
  ],
  steps: [
    { title: 'Pick the action and its hardest decision', detail: 'Focus on the moment people most often get it wrong.' },
    { title: 'Collect real examples', detail: 'Use incidents, emails and call transcripts from TNA, anonymised.' },
    { title: 'Write the situation and artefacts', detail: 'Include what the performer sees and the pressure they face.' },
    { title: 'Write plausible options', detail: 'One best option, others reflecting real mistakes.' },
    { title: 'Write consequence feedback', detail: 'What happens next, then why, then the principle.' },
    { title: 'Pilot with real performers', detail: 'Check that experts agree on the best answer and that distractors are tempting.' },
  ],
  examples: [
    {
      title: 'A billing dispute scenario',
      body: 'Instead of "What is the proration rule?", learners see a chat with a customer charged twice after a mid-cycle upgrade, plus the account screen. They choose how to respond. Choosing "apologise and promise a refund today" leads to a consequence screen: the refund needs approval and the customer is angrier on day three. The expert path verifies the charge, explains proration in plain words and sets a realistic timeline.',
    },
  ],
  templateIds: ['tpl-action-map', 'tpl-storyboard'],
  mistakes: [
    { mistake: 'Writing recall questions and calling them practice.', fix: 'Make learners decide something they would decide on the job.' },
    { mistake: 'Obvious wrong options.', fix: 'Source distractors from real mistakes found in TNA.' },
    { mistake: 'Feedback that only says correct or incorrect.', fix: 'Show consequences and the expert reasoning.' },
    { mistake: 'One long practice at the end.', fix: 'Interleave short practice throughout and revisit later.' },
  ],
  bestPractices: [
    'Put practice before explanation where the learner can attempt first.',
    'Let learners try again after feedback.',
    'Test scenarios with subject experts and one novice.',
    'Reuse the same scenarios in a follow-up spaced over weeks.',
  ],
  interviewQuestions: [
    { q: 'How do you make scenarios feel realistic?', a: 'I source them from real incidents and artefacts gathered during needs analysis, write options from the performer\'s perspective using real mistakes, and test them with experts and novices. Feedback shows consequences before rules.' },
    { q: 'When would you not use a branching scenario?', a: 'When the skill is a simple, rarely-varying procedure, a demonstration with practice is cheaper; when the skill is interpersonal, a role-play or coached practice is often better than clicking through options.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    mc('q-am2-1', 'beginner', C, 'Which best describes a practice activity?', ['A recap of key definitions', 'A realistic situation where learners make a job-like decision and see consequences', 'A summary slide', 'A multiple-choice quiz of facts'], 1, 'Practice rehearses the decisions made on the job.'),
    tf('q-am2-2', 'beginner', C, 'Feedback saying only "Incorrect, try again" is sufficient for a practice activity.', false, 'Effective feedback shows consequences and reasoning.'),
    mc('q-am2-3', 'intermediate', C, 'Where should distractors (wrong options) come from?', ['Random invented answers', 'Real mistakes observed in TNA and interviews', 'Policy text', 'Previous quizzes only'], 1, 'Tempting options reflect actual errors, which makes the practice diagnostic.'),
    order('q-am2-4', 'intermediate', C, 'Order the steps for building a scenario.', ['Pick the hardest decision', 'Collect real examples', 'Write situation and artefacts', 'Write options and consequences', 'Pilot with performers'], 'Begin with the decision that matters, ground it in real data and test before release.'),
    match('q-am2-5', 'intermediate', C, 'Match the format to its best use.', [['Branching scenario', 'Multi-step judgement'], ['Document review', 'Spotting errors in artefacts'], ['Role-play', 'Conversation skills'], ['Mini-scenario', 'A single decision']], 'Pick the format that fits the action.'),
    mc('q-am2-6', 'intermediate', C, 'Which stem is best for the action "decide whether to escalate a billing dispute"?', ['Define escalation.', 'A customer disputes a £240 charge and has called twice. Here is the account view. What do you do?', 'List the escalation tiers.', 'Why is escalation important?'], 1, 'It presents a job-like decision with data and a realistic situation.'),
    tf('q-am2-7', 'intermediate', C, 'Spacing practice over time generally improves retention more than a single massed session.', true, 'The spacing effect is a robust finding in cognitive psychology.'),
    multi('q-am2-8', 'advanced', C, 'Which TWO are signs of a weak scenario?', ['Options that nobody would choose', 'A realistic artefact such as a customer email', 'Feedback that only says "wrong"', 'A decision the performer actually faces'], [0, 2], 'Implausible options and judgement-free feedback waste the activity.'),
    fill('q-am2-9', 'beginner', C, 'Feedback should show the ______ of the learner\'s choice, not just whether it was right.', ['consequence', 'consequences'], 'Consequence-based feedback builds judgement.'),
    dec('q-am2-10', 'decision', 'advanced', C, 'You have two weeks and a small budget. The action is "handle an angry customer call".', 'Which practice format is best?', ['A 60-slide eLearning on emotions', 'Facilitated role-plays with a simple observation checklist', 'A 20-question quiz', 'A video lecture on empathy'], 1, 'Interpersonal skills need rehearsal and feedback; role-play is quick and cheap.'),
    dec('q-am2-11', 'document-review', 'advanced', C, 'Scenario: "A customer is upset. What is the best first step? a) Be empathetic b) Check the account c) Offer a refund d) Hang up"', 'What is the main flaw?', ['Too many options', 'The stem has no context and one option is absurd', 'Option b is correct', 'It uses the word customer'], 1, 'There is no realistic context or data, and "hang up" is not a plausible choice.'),
    mc('q-am2-12', 'advanced', C, 'After a course, how can you most cheaply reinforce hard decisions?', ['Send the same course again', 'Send short spaced scenarios on the hardest decisions', 'Add a final exam', 'Do nothing'], 1, 'Short spaced practice supports transfer and retention.'),
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Practice means a realistic decision plus consequence-based feedback.',
    'Source scenarios and distractors from real incidents.',
    'Choose the format to fit the action and constraints.',
    'Space practice over time for retention.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It. Montesino Press.', kind: 'book' },
    { citation: 'Cepeda, N. et al. (2006). Distributed practice in verbal recall tasks. Psychological Bulletin.', kind: 'framework' },
  ],
};
