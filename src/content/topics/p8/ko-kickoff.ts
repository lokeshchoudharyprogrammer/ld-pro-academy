import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'stakeholder-management' as const;

export const koKickoff: TopicInput = {
  id: 'ko-kickoff',
  pathId: 'p8-kickoff',
  title: 'Running a Kickoff Meeting',
  description: 'Starting a learning project with shared goals, clear roles, agreed ways of working and early risks surfaced.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['pm-scope-creep'],
  learningObjectives: [
    'State the purpose and outputs of a project kickoff.',
    'Plan an agenda, invite the right people and send pre-reads.',
    'Facilitate the meeting so decisions, roles and next steps are recorded.',
  ],
  plainEnglish:
    'A kickoff meeting is where everyone agrees what the project is for, who does what, how decisions are made and what happens next. A good one prevents weeks of confusion later. A bad one is a long slide presentation with no decisions.',
  sections: [
    {
      heading: 'Purpose and outputs',
      paragraphs: [
        'The kickoff aligns stakeholders on the business goal, scope, roles, timeline, communication and risks. It should leave behind agreed decisions: the goal and success measure, named owners, review and approval process, key dates, and the next three actions.',
      ],
    },
    {
      heading: 'Who to invite',
      bullets: [
        'The sponsor (to state why this matters and confirm authority).',
        'Business owner of the performance metric.',
        'Key SMEs and their managers (to confirm time commitment).',
        'IT, LMS or compliance contacts if needed.',
        'The core project team.',
      ],
      paragraphs: ['Keep it as small as possible while including every person whose decision or time the project depends on.'],
    },
    {
      heading: 'A sample 60-minute agenda',
      table: [
        ['Time', 'Item', 'Output'],
        ['0–5', 'Welcome and purpose (sponsor)', 'Why it matters'],
        ['5–15', 'Business goal and success measures', 'Agreed measure'],
        ['15–30', 'Scope, approach and timeline', 'Shared plan'],
        ['30–40', 'Roles (RACI) and decision rights', 'Named owners'],
        ['40–50', 'Risks, assumptions, dependencies', 'Risk list with owners'],
        ['50–60', 'Ways of working and next steps', 'Actions with dates'],
      ],
      paragraphs: [],
    },
    {
      heading: 'Facilitation',
      paragraphs: [
        'Send a pre-read, start on time, and invite quiet voices. Capture decisions and actions visibly. Ask directly, "Who owns this?" and "What could stop us?" Within 24 hours send a short summary with decisions, owners and dates.',
      ],
      callout: { tone: 'tip', text: 'If an SME\'s manager is not in the room, their time is not really committed. Ask for it explicitly.' },
    },
  ],
  steps: [
    { title: 'Define outputs', detail: 'List the decisions needed.' },
    { title: 'Invite the right people', detail: 'Sponsor, owner, SMEs, managers, IT.' },
    { title: 'Send agenda and pre-read', detail: 'At least two days ahead.' },
    { title: 'Facilitate for decisions', detail: 'Capture owners and dates.' },
    { title: 'Send summary within 24 hours', detail: 'Decisions, actions, risks.' },
    { title: 'Follow up on actions', detail: 'Check at the first status meeting.' },
  ],
  examples: [
    {
      title: 'Kickoff that found a blocker',
      body: 'At kickoff for a product-training project, IT revealed that the sandbox environment would not be ready for six weeks. Because IT was in the room, the team re-sequenced the plan to build conceptual modules first and avoided a mid-project stall.',
    },
  ],
  templateIds: ['tpl-kickoff-agenda', 'tpl-raci', 'tpl-project-charter'],
  mistakes: [
    { mistake: 'A one-way presentation.', fix: 'Plan decisions and discussion time.' },
    { mistake: 'Missing key decision makers.', fix: 'Confirm attendance and delegates beforehand.' },
    { mistake: 'No follow-up summary.', fix: 'Send decisions and actions within 24 hours.' },
  ],
  bestPractices: [
    'Have the sponsor open the meeting.',
    'Use a one-page charter as the pre-read.',
    'Agree communication cadence and escalation path.',
    'Record risks and owners in the room.',
  ],
  interviewQuestions: [
    { q: 'What makes a kickoff meeting effective?', a: 'The right people, a sponsor stating the why, agreed goals and measures, clear roles and decision rights, surfaced risks and recorded next steps, followed by a summary within a day.' },
    { q: 'What do you do if the sponsor does not attend?', a: 'I ask for a short recorded message or a brief pre-meeting to confirm the why and authority. Without sponsor backing, decisions and SME time are fragile, so I flag it as a risk.' },
  ],
  assignmentId: 'asg-kickoff',
  questions: [
    mc('q-ko1-1', 'beginner', C, 'The main purpose of a kickoff meeting is…', ['To present all content', 'To align on goals, roles, plan and risks', 'To celebrate', 'To test learners'], 1, 'Alignment and decisions.'),
    multi('q-ko1-2', 'beginner', C, 'Which TWO belong at a kickoff?', ['The sponsor', 'Key SMEs or their managers', 'Everyone in the company', 'Competitors'], [0, 1], 'Include decision makers and resource owners.'),
    order('q-ko1-3', 'intermediate', C, 'Order the kickoff process.', ['Define outputs', 'Invite and send pre-read', 'Facilitate for decisions', 'Send summary', 'Follow up'], 'Prepare, run, record, follow up.'),
    tf('q-ko1-4', 'beginner', C, 'A kickoff should end with named owners and dates.', true, 'Outputs are decisions and actions.'),
    fill('q-ko1-5', 'intermediate', C, 'A matrix that shows who is Responsible, Accountable, Consulted and Informed is a ______.', ['RACI'], 'RACI clarifies roles.'),
    mc('q-ko1-6', 'intermediate', C, 'Why have the sponsor open the meeting?', ['Tradition', 'It signals importance and authority', 'To save time', 'To avoid questions'], 1, 'Sponsor backing helps commitment.'),
    mc('q-ko1-7', 'advanced', C, 'An SME agrees but their manager is absent. Best action?', ['Assume fine', 'Confirm time commitment with the manager and record it', 'Cancel', 'Pay the SME'], 1, 'SME time depends on manager agreement.'),
    match('q-ko1-8', 'intermediate', C, 'Match agenda item to output.', [['Goal and measures', 'Agreed metric'], ['RACI', 'Named owners'], ['Risks', 'Owners and mitigations'], ['Next steps', 'Dated actions']], 'Each item produces something.'),
    dec('q-ko1-9', 'decision', 'advanced', C, 'The sponsor cancels an hour before kickoff.', 'Best response?', ['Hold it anyway and ignore', 'Reschedule or secure a short message and treat absence as a risk', 'Cancel the project', 'Send slides only'], 1, 'Sponsor presence matters.'),
    dec('q-ko1-10', 'case', 'advanced', C, 'After kickoff, two actions have no owner.', 'What do you do?', ['Assume someone will', 'Assign owners in the summary and confirm by reply', 'Drop them', 'Wait'], 1, 'Every action needs an owner.'),
    tf('q-ko1-11', 'intermediate', C, 'A kickoff summary should be sent within about 24 hours.', true, 'Speed keeps momentum.'),
    dec('q-ko1-12', 'document-review', 'advanced', C, 'An agenda is 12 slides of content overview with 5 minutes for Q&A.', 'Main problem?', ['Too short', 'No time for decisions, roles and risks', 'Too many questions', 'Nothing'], 1, 'A kickoff must leave time for decisions, roles and risks, not only a content overview.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Kickoffs produce decisions, owners and dates.',
    'Invite sponsor, owner, SMEs, managers and IT.',
    'Send a summary within a day.',
  ],
  references: [
    { citation: 'PMI. PMBOK Guide: Project kickoff and stakeholder engagement.', kind: 'standard' },
  ],
};
