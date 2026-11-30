import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'leadership' as const;

export const ldDelegation: TopicInput = {
  id: 'ld-delegation',
  pathId: 'p12-leadership',
  title: 'Delegation',
  description: 'Handing over work and authority in a way that develops people, protects quality and frees you for work only you can do.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['pm-scope-creep'],
  learningObjectives: [
    'Decide what to delegate and to whom.',
    'Set the level of authority and write a clear delegation brief.',
    'Monitor appropriately without micromanaging.',
  ],
  plainEnglish:
    'Delegating is giving someone a piece of work along with the authority and information to do it. Done well it builds capability and capacity. Done badly it is dumping — or it is a task you keep hovering over. The skill is matching the task, the person and the amount of freedom.',
  sections: [
    {
      heading: 'What to delegate',
      paragraphs: [
        'Consider tasks others can do at 80% of your quality, recurring tasks, tasks that develop someone, and tasks where you are the bottleneck. Keep work that needs your unique authority, such as sensitive people decisions, strategic stakeholder relationships and final accountability.',
      ],
    },
    {
      heading: 'Levels of delegation',
      paragraphs: ['Clarity about the level of authority prevents both over- and under-reach. A commonly used range goes from "do exactly as I say" to "act and tell me later", sometimes drawn from Tannenbaum and Schmidt\'s continuum of leadership behaviour.'],
      table: [
        ['Level', 'Meaning'],
        ['1 Tell', 'I decide and tell you'],
        ['2 Sell', 'I decide and explain why'],
        ['3 Consult', 'I ask for input, then decide'],
        ['4 Agree', 'We decide together'],
        ['5 Advise', 'I advise; you decide'],
        ['6 Inquire', 'You decide; you tell me afterwards'],
        ['7 Delegate', 'You decide and act'],
      ],
    },
    {
      heading: 'Match to the person',
      paragraphs: [
        'Situational Leadership (Hersey and Blanchard) suggests adjusting direction and support to the person\'s competence and commitment for the specific task. A capable but new-to-this-task designer needs clear guidance, not absence. Increase autonomy as they show success.',
      ],
    },
    {
      heading: 'The delegation brief',
      bullets: [
        'Outcome: what good looks like and why it matters.',
        'Authority: what they may decide and spend.',
        'Boundaries: constraints, risks and non-negotiables.',
        'Check-ins: when and how you will review.',
        'Deadline and resources.',
      ],
      paragraphs: [],
      callout: { tone: 'tip', text: 'Ask the person to repeat back the outcome and boundaries in their own words.' },
    },
  ],
  steps: [
    { title: 'Choose the task', detail: 'Development value, recurring or bottleneck work.' },
    { title: 'Choose the person', detail: 'Match skills, workload and growth goals.' },
    { title: 'Set the level of authority', detail: 'Explicitly state it.' },
    { title: 'Brief clearly', detail: 'Outcome, boundaries, check-ins.' },
    { title: 'Support and monitor', detail: 'Check at agreed points.' },
    { title: 'Review and recognise', detail: 'Give feedback and credit.' },
  ],
  examples: [
    {
      title: 'Delegating a kickoff',
      body: 'A team lead asked a mid-level designer to run the next kickoff. Level: advise. The lead shared the agenda template, agreed a 15-minute rehearsal and attended silently. Afterwards they gave feedback and moved the designer to "inquire" level for the next project.',
    },
  ],
  templateIds: ['tpl-raci'],
  mistakes: [
    { mistake: 'Delegating tasks but not authority.', fix: 'State what they may decide.' },
    { mistake: 'Vague outcomes.', fix: 'Describe what good looks like.' },
    { mistake: 'Taking the task back at the first mistake.', fix: 'Coach and reset expectations.' },
  ],
  bestPractices: [
    'Delegate outcomes, not step-by-step instructions, where competence allows.',
    'Agree check-ins in advance.',
    'Give credit publicly and own accountability.',
    'Increase autonomy gradually.',
  ],
  interviewQuestions: [
    { q: 'How do you decide what to delegate?', a: 'I delegate tasks that others can do well enough, that develop them or that I bottleneck. I keep decisions that need my authority. I then set the level of authority explicitly and match support to the person\'s experience with that task.' },
    { q: 'What do you do if delegated work comes back poor?', a: 'I check whether my brief was clear, then coach with specific feedback and agree what to change. I avoid taking it back unless risk requires it, and I adjust the level of support for next time.' },
  ],
  questions: [
    mc('q-ld1-1', 'beginner', C, 'Delegation involves giving…', ['Only tasks', 'Tasks plus the authority and information to do them', 'Blame', 'Only deadlines'], 1, 'Authority is part of delegation.'),
    tf('q-ld1-2', 'beginner', C, 'You remain accountable for delegated work.', true, 'Accountability stays with you.'),
    order('q-ld1-3', 'intermediate', C, 'Order the steps.', ['Choose task', 'Choose person', 'Set authority level', 'Brief', 'Monitor and review'], 'Define authority before briefing.'),
    match('q-ld1-4', 'intermediate', C, 'Match level to meaning.', [['Tell', 'I decide and tell you'], ['Consult', 'I ask input then decide'], ['Advise', 'I advise, you decide'], ['Delegate', 'You decide and act']], 'Authority increases.'),
    multi('q-ld1-5', 'intermediate', C, 'Which TWO belong in a delegation brief?', ['Outcome and why it matters', 'Check-in points', 'Vague expectations', 'A secret'], [0, 1], 'Clear outcome and checkpoints.'),
    mc('q-ld1-6', 'intermediate', C, 'A capable designer is new to leading kickoffs. Best approach?', ['Leave alone', 'Higher support with clear guidance, then increase autonomy', 'Do it yourself', 'Reassign'], 1, 'Match support to task readiness.'),
    fill('q-ld1-7', 'intermediate', C, 'Situational Leadership was developed by Hersey and ______.', ['Blanchard'], 'Hersey and Blanchard.'),
    dec('q-ld1-8', 'decision', 'advanced', C, 'A delegate makes a minor error; you are tempted to take back the task.', 'Best action?', ['Take it back', 'Coach, clarify and let them continue', 'Criticise publicly', 'Ignore'], 1, 'Development requires room to learn.'),
    tf('q-ld1-9', 'intermediate', C, 'Micromanaging is a sign of effective delegation.', false, 'Micromanaging undermines trust and development; effective delegation sets outcomes and agreed check-ins.'),
    mc('q-ld1-10', 'advanced', C, 'Which task should a manager usually keep?', ['A routine weekly report', 'A sensitive performance conversation', 'Formatting slides', 'Booking rooms'], 1, 'Sensitive people decisions need your authority.'),
    dec('q-ld1-11', 'case', 'advanced', C, 'You delegate a project but never state the budget limit; the delegate overspends.', 'What was the main failure?', ['The delegate', 'An unclear brief on authority and boundaries', 'The budget', 'Bad luck'], 1, 'Boundaries belong in the brief.'),
    dec('q-ld1-12', 'document-review', 'advanced', C, 'Brief says: "Handle the vendor stuff by next month. Let me know if there are problems."', 'What is missing?', ['Nothing', 'Outcome, authority, boundaries and check-ins', 'A signature', 'A title'], 1, 'A good brief states the outcome, authority, boundaries, check-ins and deadline.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Delegate tasks with authority, outcome and boundaries.',
    'Match support to the person\'s readiness for the task.',
    'Stay accountable; coach rather than take back.',
  ],
  references: [
    { citation: 'Tannenbaum, R. & Schmidt, W. (1958). How to choose a leadership pattern. Harvard Business Review.', kind: 'framework' },
    { citation: 'Hersey, P. & Blanchard, K. (1969). Management of Organizational Behavior.', kind: 'framework' },
  ],
};
