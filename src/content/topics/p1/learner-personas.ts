import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const learnerPersonas: TopicInput = {
  id: 'id-personas',
  pathId: 'p1-fundamentals',
  title: 'Learner Personas',
  description: 'Building evidence-based profiles of key learner groups so design decisions reflect real people and contexts.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-andragogy'],
  learningObjectives: [
    'Explain what a learner persona is and when it is worth creating.',
    'Gather evidence from interviews, observation and data to build one.',
    'Use a persona to make and defend design decisions without stereotyping.',
  ],
  plainEnglish:
    'A learner persona is a short, realistic profile of a typical person in a group you are designing for: what they do, what they know, what they struggle with, where and when they can learn. It keeps the design team focused on real people rather than an imagined "average learner".',
  sections: [
    {
      heading: 'Where personas come from',
      paragraphs: [
        'Personas were popularised in software design by Alan Cooper (1999) to represent user groups. In L&D they supplement the audience analysis in the design document. A persona is only as good as the evidence behind it: if it is made up from assumptions, it simply spreads the team\'s biases with a friendly face.',
      ],
    },
    {
      heading: 'What to include',
      table: [
        ['Element', 'Questions it answers'],
        ['Role and context', 'What do they do; where and with what tools?'],
        ['Goals and pressures', 'What are they measured on? What drives their day?'],
        ['Prior knowledge and skill', 'What can they already do? Where are they novice or expert?'],
        ['Barriers and frustrations', 'What gets in the way (time, tools, confidence)?'],
        ['Learning context', 'Devices, connectivity, time windows, language, accessibility needs'],
        ['Motivation and attitudes', 'What would make this worthwhile to them?'],
        ['Quote and evidence', 'A real quote and the source data'],
      ],
    },
    {
      heading: 'Building them from evidence',
      bullets: [
        'Interview and observe 5 to 8 people per group; look for patterns.',
        'Use data: system usage, performance, survey results, help-desk topics.',
        'Group by behaviour and need, not by demographics such as age or gender.',
        'Keep personas to 2 to 4 per project and review after pilot.',
      ],
      paragraphs: ['Avoid stereotypes: generational labels ("millennials") and similar categories have weak support as predictors of how people learn.'],
      callout: { tone: 'warning', text: 'A persona is not a licence to assume. Use it to ask better questions and to test designs with real members of the group.' },
    },
    {
      heading: 'Using personas in design',
      paragraphs: [
        'Check decisions against each persona: can they do this on a shared tablet in a 10-minute window? Does the scenario reflect their real decisions? Use them in storyboard reviews and in conversations with stakeholders to explain why a design choice was made.',
      ],
    },
  ],
  steps: [
    { title: 'Define the audience groups', detail: 'By role, task and context, not just department.' },
    { title: 'Collect evidence', detail: 'Interviews, observation, data and surveys.' },
    { title: 'Find patterns', detail: 'Cluster by behaviour, need and context.' },
    { title: 'Write the personas', detail: 'One page each with a real quote and sources.' },
    { title: 'Use them in design decisions', detail: 'Check content, format, timing and support against them.' },
    { title: 'Validate and update', detail: 'Test with members of the group and refine.' },
  ],
  examples: [
    {
      title: 'Persona changes the delivery',
      body: 'Persona "Shift supervisor Dev": works nights on a warehouse floor, uses a shared tablet, has 10-minute windows, learns best from a colleague showing him. Because of Dev, the design replaced a 40-minute eLearning with 5-minute huddle kits led by supervisors and a laminated quick card.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Inventing personas from assumptions.', fix: 'Ground every attribute in data or interviews.' },
    { mistake: 'Using demographics as the main differentiator.', fix: 'Segment by tasks, needs and context.' },
    { mistake: 'Creating personas and never using them.', fix: 'Use them in design reviews.' },
  ],
  bestPractices: [
    'Include accessibility needs and language in the persona.',
    'Keep a link to the evidence in each persona.',
    'Revisit personas after pilot data.',
  ],
  interviewQuestions: [
    { q: 'How do you build a learner persona?', a: 'I gather evidence through interviews, observation and data, cluster people by behaviour, needs and context, and write one-page personas with a real quote and sources. I use them to check design decisions and validate them with real learners.' },
    { q: 'What are the risks of personas?', a: 'They can embed stereotypes or assumptions if not evidence-based, and people may treat them as complete truth. I use few, evidence-backed personas, avoid demographic stereotypes and keep testing with real learners.' },
  ],
  questions: [
    mc('q-per-1', 'beginner', C, 'A learner persona is best described as…', ['A real person\'s HR record', 'An evidence-based profile of a typical learner group', 'A job description', 'A marketing slogan'], 1, 'Personas summarise real groups based on evidence.'),
    tf('q-per-2', 'beginner', C, 'A persona made up from assumptions is as reliable as one built from interviews.', false, 'Evidence is what makes a persona useful.'),
    multi('q-per-3', 'intermediate', C, 'Which TWO sources are good evidence for a persona?', ['Interviews and observation', 'System usage and performance data', 'Guesses by the design team', 'Generational stereotypes'], [0, 1], 'Use real data and conversations.'),
    mc('q-per-4', 'intermediate', C, 'Which grouping is most useful for personas?', ['By age group', 'By task, need and context', 'By department name only', 'By hair colour'], 1, 'Behaviour and context drive design decisions.'),
    match('q-per-5', 'intermediate', C, 'Match the persona element to its question.', [['Barriers', 'What gets in the way?'], ['Learning context', 'Devices, time windows, language'], ['Goals and pressures', 'What are they measured on?'], ['Prior knowledge', 'What can they already do?']], 'Each element informs design.'),
    fill('q-per-6', 'intermediate', C, 'Personas were popularised in software design by Alan ______.', ['Cooper'], 'Alan Cooper described personas in 1999.'),
    order('q-per-7', 'intermediate', C, 'Order the persona process.', ['Define groups', 'Collect evidence', 'Find patterns', 'Write personas', 'Use and validate'], 'Evidence comes before writing.'),
    dec('q-per-8', 'decision', 'advanced', C, 'Your persona suggests staff have only 10-minute windows on shared tablets. The sponsor wants a 40-minute eLearning.', 'What is the best response?', ['Build it anyway', 'Show the persona evidence and propose short modules with huddles', 'Cancel', 'Ignore it'], 1, 'Use evidence to adjust the design.'),
    mc('q-per-9', 'advanced', C, 'Why avoid generational labels in personas?', ['They are offensive', 'They have weak support as predictors of learning needs', 'They are too long', 'They are expensive'], 1, 'Evidence does not support generational learning differences.'),
    tf('q-per-10', 'intermediate', C, 'Two to four personas per project is usually enough.', true, 'Too many personas become unusable.'),
    dec('q-per-11', 'case', 'advanced', C, 'The team treats the persona as truth and stops talking to learners.', 'What should you do?', ['Accept it', 'Re-establish regular testing and interviews with real learners', 'Delete the persona', 'Add more personas'], 1, 'Personas support research; they do not replace it.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Personas must be built from evidence about real groups.',
    'Segment by task, need and context, not stereotypes.',
    'Use personas to test design decisions and keep validating them.',
  ],
  references: [
    { citation: 'Cooper, A. (1999). The Inmates Are Running the Asylum. Sams.', kind: 'book' },
    { citation: 'Rudolph, C. et al. (2021). Generations and generational differences: debunking myths in organizational science and practice. Journal of Business and Psychology.', kind: 'framework' },
  ],
};
