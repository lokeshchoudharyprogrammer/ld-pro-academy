import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'evaluation' as const;

export const evKirkpatrick: TopicInput = {
  id: 'ev-kirkpatrick',
  pathId: 'p10-evaluation',
  title: 'The Kirkpatrick Model',
  description: 'The four levels of training evaluation — reaction, learning, behaviour and results — and how to plan them from the end backwards.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['am-introduction'],
  learningObjectives: [
    'Name and describe the four levels of the Kirkpatrick model.',
    'Plan evaluation starting from desired results and leading indicators.',
    'Identify what data to collect at each level and common pitfalls.',
  ],
  plainEnglish:
    'The Kirkpatrick model asks four questions about training: did people like it, did they learn, did they change what they do, and did the business benefit? Most organisations measure only the first two. The useful insight is to plan from the fourth level backwards.',
  sections: [
    {
      heading: 'The four levels',
      table: [
        ['Level', 'Question', 'Typical data'],
        ['1 Reaction', 'Was it engaging and relevant?', 'Surveys, comments'],
        ['2 Learning', 'Did they gain knowledge, skill, confidence?', 'Assessments, demonstrations'],
        ['3 Behaviour', 'Are they applying it on the job?', 'Observation, manager reports, system data'],
        ['4 Results', 'Did targeted outcomes occur?', 'Business KPIs'],
      ],
      paragraphs: [
        'Donald Kirkpatrick introduced the four levels in articles in 1959 and later in his book "Evaluating Training Programs". James and Wendy Kirkpatrick updated the approach as the New World Kirkpatrick Model (2016), emphasising starting with results, identifying leading indicators and "required drivers" — the processes that reinforce and reward on-the-job application.',
      ],
    },
    {
      heading: 'Plan backwards',
      paragraphs: [
        'Begin with the Level 4 result the business wants, define leading indicators, identify the Level 3 behaviours that drive them, then design the Level 2 learning and Level 1 experience to support those behaviours. This is consistent with action mapping.',
      ],
      callout: { tone: 'framework', text: 'Plan from Level 4 to Level 1; measure from Level 1 to Level 4.' },
    },
    {
      heading: 'Required drivers',
      paragraphs: [
        'Behaviour rarely changes without support after training. Required drivers are actions that monitor, encourage, reinforce and reward application, such as manager coaching, job aids, recognition and feedback. If the drivers are missing, Level 3 and 4 results will be weak whatever the quality of the course.',
      ],
    },
    {
      heading: 'Criticism and limits',
      paragraphs: [
        'Critics note that the levels are not strictly causal, that Level 1 scores correlate weakly with performance, and that isolating the effect of training at Level 4 is hard. Treat it as a planning framework and combine with methods that estimate attribution, such as control groups or the Phillips approach.',
      ],
    },
  ],
  steps: [
    { title: 'Define the Level 4 result', detail: 'Business KPI and target.' },
    { title: 'Identify leading indicators', detail: 'Early signals of progress.' },
    { title: 'Define Level 3 behaviours and drivers', detail: 'What people do and what supports it.' },
    { title: 'Design Level 2 assessments', detail: 'Match to behaviours, not trivia.' },
    { title: 'Design Level 1 feedback', detail: 'Ask about relevance and confidence to apply.' },
    { title: 'Collect and report', detail: 'Share findings and actions.' },
  ],
  examples: [
    {
      title: 'Sales programme evaluation plan',
      body: 'Level 4: win-rate on new deals up 3 points. Leading indicator: discovery calls with a quantified pain point. Level 3: managers observe two calls per rep per month using a checklist. Level 2: role-play assessment. Level 1: relevance and confidence survey. Required drivers: manager coaching and a CRM field for pain quantified.',
    },
  ],
  templateIds: ['tpl-evaluation-plan'],
  mistakes: [
    { mistake: 'Only measuring Level 1.', fix: 'Plan data for behaviour and results from the start.' },
    { mistake: 'Claiming training caused business results without evidence.', fix: 'Use comparison groups or isolation methods and state limits.' },
    { mistake: 'No reinforcement after training.', fix: 'Build required drivers into the plan.' },
  ],
  bestPractices: [
    'Agree the evaluation plan with stakeholders before design.',
    'Use questions on application intent rather than only satisfaction.',
    'Collect behaviour data from managers and systems.',
    'Report in the language of the business.',
  ],
  interviewQuestions: [
    { q: 'How do you evaluate a training programme?', a: 'I plan backwards from the business result using Kirkpatrick: define the Level 4 outcome and leading indicators, the Level 3 behaviours and the drivers that support them, then Level 2 assessments and Level 1 feedback. I agree the plan with stakeholders up front and acknowledge attribution limits.' },
    { q: 'What are the weaknesses of the Kirkpatrick model?', a: 'It does not by itself show causation or monetary value, and Level 1 scores are weakly linked to performance. I combine it with comparison groups and, where justified, ROI analysis.' },
  ],
  assignmentId: 'asg-evaluation',
  questions: [
    order('q-ev1-1', 'beginner', C, 'Order the Kirkpatrick levels from 1 to 4.', ['Reaction', 'Learning', 'Behaviour', 'Results'], 'Reaction, Learning, Behaviour, Results.'),
    mc('q-ev1-2', 'beginner', C, 'Level 3 measures…', ['Satisfaction', 'Test scores', 'On-the-job application', 'Revenue only'], 2, 'Behaviour is what people do at work.'),
    tf('q-ev1-3', 'beginner', C, 'The new world model recommends planning evaluation starting from desired results.', true, 'The New World model plans evaluation backwards from the desired business result.'),
    match('q-ev1-4', 'intermediate', C, 'Match level to data.', [['Level 1', 'Survey'], ['Level 2', 'Assessment'], ['Level 3', 'Observation or system data'], ['Level 4', 'Business KPI']], 'Each level has typical data.'),
    fill('q-ev1-5', 'intermediate', C, 'Actions that reinforce and reward application after training are called required ______.', ['drivers'], 'Required drivers are the reinforcement and reward processes that make new behaviour stick.'),
    mc('q-ev1-6', 'intermediate', C, 'A course scored 4.8/5 for satisfaction but behaviour did not change. Most likely gap?', ['Bad survey', 'Lack of reinforcement or barriers outside training', 'Too much content', 'Wrong venue'], 1, 'Level 1 does not guarantee transfer.'),
    multi('q-ev1-7', 'intermediate', C, 'Which TWO are valid Level 3 data sources?', ['Manager observation', 'System data such as call-handling records', 'Smile sheets only', 'Course completion only'], [0, 1], 'Behaviour needs on-the-job data.'),
    dec('q-ev1-8', 'decision', 'advanced', C, 'A sponsor wants to prove training raised sales by 12%.', 'Best approach?', ['Claim it', 'Use comparison groups or trend analysis and state other factors', 'Ignore', 'Remove data'], 1, 'Be honest about attribution.'),
    tf('q-ev1-9', 'intermediate', C, 'Critics argue the four levels are not strictly causal.', true, 'Higher levels do not automatically follow.'),
    dec('q-ev1-10', 'case', 'advanced', C, 'Your evaluation budget is small.', 'What is the best use?', ['Level 1 only', 'Focus on Level 3 for the priority behaviours and one leading indicator', 'None', 'Level 4 for everything'], 1, 'Measure what matters most.'),
    mc('q-ev1-11', 'advanced', C, 'Who updated the model as the New World Kirkpatrick Model?', ['James and Wendy Kirkpatrick', 'Jack Phillips', 'Malcolm Knowles', 'Cathy Moore'], 0, 'James and Wendy Kirkpatrick (2016).'),
    dec('q-ev1-12', 'document-review', 'advanced', C, 'Evaluation plan: "We will send a survey after the course and report average satisfaction."', 'What is missing?', ['Nothing', 'Plans for learning, behaviour and results data and drivers', 'A logo', 'More questions'], 1, 'It covers only Level 1.'),
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Four levels: reaction, learning, behaviour, results.',
    'Plan backwards from results; measure forwards.',
    'Required drivers make behaviour stick.',
    'Be honest about attribution.',
  ],
  references: [
    { citation: 'Kirkpatrick, D. (1959). Techniques for evaluating training programs. Journal of the ASTD.', kind: 'framework' },
    { citation: 'Kirkpatrick, J. & Kirkpatrick, W. (2016). Kirkpatrick\'s Four Levels of Training Evaluation. ATD Press.', kind: 'book' },
  ],
};
