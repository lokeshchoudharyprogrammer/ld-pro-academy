import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const competencyBased: TopicInput = {
  id: 'id-competency-based',
  pathId: 'p1-fundamentals',
  title: 'Competency-Based Learning',
  description: 'Designing learning around demonstrated performance against defined standards, with progression based on mastery rather than seat time.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-learning-objectives'],
  learningObjectives: [
    'Define a competency and distinguish it from a task, a skill and a learning objective.',
    'Describe the features of a competency-based programme.',
    'Plan assessment of competence using observable evidence.',
  ],
  plainEnglish:
    'A competency is the ability to perform a job role or task to a standard, using the right mix of knowledge, skills and attitudes. Competency-based learning defines the standard first, lets people progress when they can show they meet it, and gathers real evidence rather than counting hours in a room.',
  sections: [
    {
      heading: 'What is a competency',
      paragraphs: [
        'There is no single universal definition. A practical one is: a cluster of knowledge, skills and attitudes that together enable effective performance in a defined context, observable and measurable against a standard. A competency is broader than a single task and more concrete than a personality trait.',
      ],
      table: [
        ['Term', 'Scope', 'Example'],
        ['Task', 'A specific work activity', 'Process a refund'],
        ['Skill', 'A learned ability', 'Active listening'],
        ['Competency', 'Integrated ability to perform in context to a standard', 'Resolve customer billing disputes effectively'],
        ['Learning objective', 'An intended result of a learning event', 'Given a dispute, choose the correct resolution path'],
      ],
    },
    {
      heading: 'Features of competency-based design',
      bullets: [
        'Standards are explicit: performance indicators at defined levels (for example novice to expert).',
        'Progression depends on demonstrated mastery, not time served (Bloom\'s mastery learning, 1968).',
        'Assessment gathers evidence from real or simulated performance, not only tests.',
        'Learners can have flexible pacing, with support and re-assessment.',
        'Learning is mapped to a competency framework linked to roles and career paths.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Building a competency framework',
      paragraphs: [
        'Start from job analysis and high performers, then describe each competency with behavioural indicators at each level. Keep the number of competencies manageable: frameworks with dozens of competencies are rarely used. Validate indicators with managers and test that assessors rate the same performance in the same way.',
      ],
      callout: { tone: 'warning', text: 'Generic competency lists copied from vendors often describe attributes rather than behaviours. Tie each indicator to work you can observe.' },
    },
    {
      heading: 'Assessing competence',
      paragraphs: [
        'Use multiple methods: observation checklists, work samples, simulations, structured interviews and manager sign-off. Train assessors and use rubrics so decisions are consistent. Keep a record of evidence that supports each judgement.',
      ],
    },
  ],
  steps: [
    { title: 'Analyse the role', detail: 'Identify critical tasks and what high performers do.' },
    { title: 'Define competencies and levels', detail: 'Write behavioural indicators for each level.' },
    { title: 'Map learning and support', detail: 'Link activities and resources to each competency.' },
    { title: 'Design assessment', detail: 'Observation, work samples, simulations, rubrics.' },
    { title: 'Set progression rules', detail: 'Define what evidence allows moving to the next level.' },
    { title: 'Review and calibrate', detail: 'Check assessor consistency and update the framework.' },
  ],
  examples: [
    {
      title: 'Customer-support competency ladder',
      body: 'The "resolving billing disputes" competency has three levels. Level 1: follows a script to handle standard disputes. Level 2: investigates root cause and chooses between resolution options. Level 3: resolves complex multi-account disputes and coaches others. Evidence at each level comes from call observation against a rubric and a scenario assessment. Agents progress when they demonstrate the level, not after a fixed number of weeks.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Writing competencies as personality traits ("is passionate").', fix: 'Describe observable behaviours.' },
    { mistake: 'Too many competencies.', fix: 'Focus on those that distinguish performance in the role.' },
    { mistake: 'Assessing with knowledge tests only.', fix: 'Collect performance evidence.' },
  ],
  bestPractices: [
    'Validate indicators with high performers and managers.',
    'Calibrate assessors with sample performances.',
    'Provide support and re-assessment rather than one-shot judgement.',
  ],
  interviewQuestions: [
    { q: 'What is competency-based learning?', a: 'A design approach that defines the standard of performance first, lets people progress when they demonstrate it and assesses with real or simulated performance evidence rather than seat time. It uses a framework of competencies with behavioural indicators at each level.' },
    { q: 'How do you keep competency assessment consistent?', a: 'With clear rubrics, behavioural indicators, assessor training and calibration on sample performances, plus multiple sources of evidence and a record of the judgement.' },
  ],
  questions: [
    mc('q-cbl-1', 'beginner', C, 'Which best describes a competency?', ['A personality trait', 'An integrated ability to perform in context to a standard', 'A course title', 'A test score'], 1, 'Competencies combine knowledge, skills and attitudes for effective performance.'),
    match('q-cbl-2', 'intermediate', C, 'Match the term to its scope.', [['Task', 'A specific work activity'], ['Skill', 'A learned ability'], ['Competency', 'Integrated performance to a standard'], ['Learning objective', 'Intended result of a learning event']], 'Terms differ in breadth and purpose.'),
    tf('q-cbl-3', 'beginner', C, 'In competency-based learning, progression depends on demonstrated mastery rather than time served.', true, 'Mastery is the criterion for moving on.'),
    mc('q-cbl-4', 'intermediate', C, 'Which indicator is best for a competency framework?', ['Is passionate about customers', 'Identifies the root cause of a billing dispute before proposing a resolution', 'Shows a positive attitude', 'Has good energy'], 1, 'Behavioural indicators must be observable.'),
    multi('q-cbl-5', 'intermediate', C, 'Which TWO are good sources of competency evidence?', ['Observation checklist', 'Work sample or simulation', 'Seat-time records only', 'Self-rated enthusiasm'], [0, 1], 'Performance evidence is central.'),
    fill('q-cbl-6', 'intermediate', C, 'Mastery learning was developed by Benjamin ______ in 1968.', ['Bloom'], 'Bloom described mastery learning.'),
    dec('q-cbl-7', 'decision', 'advanced', C, 'Two assessors rate the same recorded call differently. What should you do?', 'Choose the best answer.', ['Average the scores silently', 'Calibrate assessors using sample performances and refine rubric indicators', 'Ignore it', 'Remove one assessor'], 1, 'Consistency requires calibration.'),
    mc('q-cbl-8', 'advanced', C, 'A framework has 45 competencies and nobody uses it. What is the likely fix?', ['Add more competencies', 'Reduce it to those that distinguish performance and write clear indicators', 'Print it larger', 'Make it mandatory'], 1, 'Keep frameworks focused and usable.'),
    order('q-cbl-9', 'intermediate', C, 'Order the framework-building process.', ['Analyse the role', 'Define competencies and levels', 'Map learning and support', 'Design assessment', 'Review and calibrate'], 'Start from the job and end with calibration.'),
    tf('q-cbl-10', 'advanced', C, 'Knowledge tests alone are sufficient evidence of competence for performance-based roles.', false, 'Performance evidence is needed.'),
    dec('q-cbl-11', 'case', 'advanced', C, 'A manager wants new staff to "complete" competence in four weeks regardless of performance.', 'What is the best response?', ['Agree', 'Explain that progression should follow demonstrated evidence, and offer support to help most reach the standard in four weeks', 'Refuse', 'Ignore it'], 1, 'Mastery-based progression with support balances time and quality.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'A competency is integrated performance to a standard in context.',
    'Progression follows evidence, not seat time.',
    'Use behavioural indicators and calibrated assessors.',
  ],
  references: [
    { citation: 'Bloom, B. (1968). Learning for mastery. Evaluation Comment.', kind: 'framework' },
    { citation: 'Spencer, L. & Spencer, S. (1993). Competence at Work. Wiley.', kind: 'book' },
  ],
};
