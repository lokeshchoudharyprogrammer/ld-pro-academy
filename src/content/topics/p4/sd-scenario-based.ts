import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const sdScenarioBased: TopicInput = {
  id: 'sd-scenario-based',
  pathId: 'p4-solution-design',
  title: 'Scenario-Based Learning',
  description: 'Designing story-driven learning in which learners make realistic decisions, face consequences and build judgement.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['am-practice-activities'],
  learningObjectives: [
    'Describe when scenario-based learning is the right choice.',
    'Structure a scenario with context, decision points, branches and debrief.',
    'Plan the effort and review process for a branching scenario.',
  ],
  plainEnglish:
    'Scenario-based learning puts people inside a realistic situation and asks them to decide what to do. They see the result, try again and build judgement before facing the real thing. It works best for skills where "it depends" is the honest answer.',
  sections: [
    {
      heading: 'When scenarios fit',
      paragraphs: [
        'Scenarios suit tasks that involve judgement, ambiguity, interpersonal choices or risk: handling complaints, coaching, safety decisions, sales conversations, compliance dilemmas. They are a poor fit for rote procedures with one right sequence, where a demonstration and practice are simpler.',
      ],
    },
    {
      heading: 'Anatomy of a scenario',
      paragraphs: ['Most scenarios have the same parts.'],
      bullets: [
        'Context: who the learner is, what they see, what is at stake.',
        'Decision points: moments where more than one reasonable choice exists.',
        'Branches and consequences: the world responds to each choice.',
        'Feedback: consequence first, expert reasoning second.',
        'Debrief: what the best path was and why, with a chance to replay.',
      ],
      callout: { tone: 'framework', text: 'Keep branches shallow. Two or three decision points with meaningful consequences beat a sprawling tree.' },
    },
    {
      heading: 'Structuring the branches',
      paragraphs: [
        'There are three common shapes. A linear scenario with a single path uses decisions mainly for feedback and is the cheapest. A branch-and-return design lets wrong choices lead to a short consequence and then rejoin. A fully branching design diverges into different endings and costs the most to build and review.',
        'Most corporate projects use branch-and-return for control over effort. Reserve full branching for the highest-risk decisions.',
      ],
    },
    {
      heading: 'Authoring and review effort',
      paragraphs: [
        'Writing is the bottleneck. Interview experts for real incidents, write the best path first, then add tempting wrong paths using real mistakes. Review with experts for realism and with novices for clarity. Budget for several review cycles because experts often disagree about the best answer.',
      ],
    },
  ],
  steps: [
    { title: 'Choose the decision to rehearse', detail: 'Pick a high-impact decision from the action map.' },
    { title: 'Collect real incidents', detail: 'Use expert interviews and records.' },
    { title: 'Write the best path', detail: 'The expert\'s sequence of decisions.' },
    { title: 'Add tempting wrong paths', detail: 'Based on observed mistakes; choose branch-and-return where possible.' },
    { title: 'Write consequences and debrief', detail: 'Show what happens and why.' },
    { title: 'Review and pilot', detail: 'Test for realism, clarity and expert agreement.' },
  ],
  examples: [
    {
      title: 'Safety escalation scenario',
      body: 'A new supervisor sees an unguarded press during a production push. Options: tell the operator to continue; stop the line and call safety; ask a colleague. Continuing leads to a near miss and a shift-lead conversation; stopping costs 20 minutes but earns thanks from safety. The debrief links the choice to the site\'s stop-work authority policy.',
    },
  ],
  templateIds: ['tpl-storyboard'],
  mistakes: [
    { mistake: 'Making the correct option obviously the longest or most polite.', fix: 'Write all options with equal detail and realism.' },
    { mistake: 'Over-branching.', fix: 'Use branch-and-return and limit decision points.' },
    { mistake: 'Skipping expert review.', fix: 'Have experts agree on the best path before building.' },
  ],
  bestPractices: [
    'Write the story and decisions on paper before choosing a tool.',
    'Let learners replay to explore other choices.',
    'Include realistic artefacts such as emails and data.',
    'Debrief with the principle behind the best path.',
  ],
  interviewQuestions: [
    { q: 'How do you keep a branching scenario affordable?', a: 'Use branch-and-return structures, limit decision points to the highest-impact moments, reuse consequence screens and write on paper first. Reserve full branching for the riskiest decisions.' },
    { q: 'How do you validate a scenario?', a: 'Experts agree the best path and plausibility of distractors; novices test clarity; pilot data shows which options are chosen and whether the debrief explains them.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    mc('q-sd2-1', 'beginner', C, 'Scenario-based learning is best suited to…', ['Rote memorisation', 'Judgement and decision-making skills', 'Printing posters', 'Software licensing'], 1, 'Scenarios build judgement in ambiguous situations.'),
    tf('q-sd2-2', 'beginner', C, 'A simple fixed-sequence procedure is the ideal use of a branching scenario.', false, 'A demonstration and practice is simpler for rote procedures.'),
    order('q-sd2-3', 'intermediate', C, 'Order the build steps.', ['Choose the decision', 'Collect real incidents', 'Write the best path', 'Add tempting wrong paths', 'Review and pilot'], 'Write the best path first, then add wrong paths.'),
    mc('q-sd2-4', 'intermediate', C, 'Which structure is the cheapest way to include consequences?', ['Fully branching tree', 'Branch-and-return', 'No decisions', 'A 3D simulation'], 1, 'Wrong choices lead to a short consequence and rejoin the main path.'),
    multi('q-sd2-5', 'intermediate', C, 'Which TWO are parts of a scenario?', ['Decision points', 'Consequences', 'Font licences', 'Server logs'], [0, 1], 'Decisions and consequences are core.'),
    fill('q-sd2-6', 'beginner', C, 'After the choice, show the ______ first, then the expert reasoning.', ['consequence', 'consequences'], 'Consequences make the learning visible.'),
    mc('q-sd2-7', 'advanced', C, 'Pilot data shows 90% choose option B, which is wrong. What should you check first?', ['Whether the learners are lazy', 'Whether option B is more tempting than intended or the best option is unclear', 'The colour scheme', 'The LMS'], 1, 'High selection of a distractor signals a real misconception or a flawed best option.'),
    dec('q-sd2-8', 'decision', 'advanced', C, 'Experts disagree on the best option in a key decision.', 'What is the best action?', ['Choose the majority', 'Facilitate a short discussion to agree criteria, or reframe the scenario to make the context decisive', 'Remove the scenario', 'Randomise the answer'], 1, 'Disagreement often means missing context; agree criteria or add context.'),
    match('q-sd2-9', 'intermediate', C, 'Match the structure to the effort.', [['Linear', 'Lowest'], ['Branch-and-return', 'Moderate'], ['Full branching', 'Highest']], 'Effort grows with the number of distinct paths.'),
    tf('q-sd2-10', 'intermediate', C, 'Letting learners replay a scenario can help them explore consequences.', true, 'Replay supports learning through exploration.'),
    dec('q-sd2-11', 'document-review', 'advanced', C, 'Option A: "Tell the customer you will check and call back by 4 pm with an update." Option B: "No." Option C: "Politely and empathetically explain that you will do everything possible to resolve it as quickly as we can for you."', 'What is the flaw?', ['Option A is too short', 'The correct option is clearly the most specific and the others are weak', 'Option B is best', 'There are three options'], 1, 'Options should be balanced and plausible.'),
    mc('q-sd2-12', 'advanced', C, 'Which action map item most justifies a scenario?', ['Recite the code of conduct', 'Decide whether to escalate a customer dispute given incomplete information', 'Log in to the portal', 'Print a form'], 1, 'Incomplete information and judgement suit scenarios.'),
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Use scenarios for judgement and ambiguity.',
    'Branch-and-return controls effort.',
    'Write the best path first, then tempting wrong paths.',
    'Validate with experts and novices.',
  ],
  references: [
    { citation: 'Clark, R. (2013). Scenario-based e-Learning. Pfeiffer.', kind: 'book' },
  ],
};
