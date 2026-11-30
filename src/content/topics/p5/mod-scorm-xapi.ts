import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const modScormXapi: TopicInput = {
  id: 'mod-scorm-xapi',
  pathId: 'p5-modalities',
  title: 'SCORM, xAPI and cmi5',
  description: 'The technical standards that let learning content talk to a learning management system, and how to choose between them.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['sd-blended-learning'],
  learningObjectives: [
    'Explain what SCORM, xAPI and cmi5 are and what each can and cannot record.',
    'Choose a standard for a given tracking requirement.',
    'Ask the right questions of an LMS or vendor before committing to a standard.',
  ],
  plainEnglish:
    'These are agreements about how a piece of learning content reports back to a system: "this person started", "finished", "scored 80%". SCORM is the older, course-focused standard. xAPI can record almost any learning activity. cmi5 combines the two for modern LMS launch and tracking.',
  sections: [
    {
      heading: 'SCORM',
      paragraphs: [
        'SCORM (Sharable Content Object Reference Model) was developed by ADL in the early 2000s. Versions 1.2 and 2004 are still widely supported. A SCORM package is a zip that runs inside a browser and communicates with the LMS through a JavaScript API. It reliably reports completion, success status, score and time, but it needs to run within an LMS session and was designed for course-based tracking.',
        'Strengths: wide LMS support and simple. Limits: tracks little detail, depends on a browser session and does not suit mobile apps or real-world activity.',
      ],
    },
    {
      heading: 'xAPI (Experience API)',
      paragraphs: [
        'xAPI, also called Tin Can, records learning as statements of the form actor–verb–object ("Ana completed Safety Scenario 3"), with optional result, context and extensions. Statements are sent to a Learning Record Store (LRS), which can be separate from the LMS. xAPI can track simulations, mobile use, coaching and on-the-job activity.',
        'Strengths: flexible and rich. Limits: you must define which statements to send; without a consistent profile, data is hard to analyse; launch and session rules are not defined by xAPI itself.',
      ],
    },
    {
      heading: 'cmi5',
      paragraphs: [
        'cmi5 is an xAPI profile that defines how an LMS launches content and how the content reports, giving xAPI-based tracking with standard launch behaviour. It aims to replace SCORM for most course use cases while allowing mobile and offline scenarios.',
      ],
      callout: { tone: 'note', text: 'LMS support varies. Always confirm which standards a platform actually supports, and test a sample package, before choosing.' },
    },
    {
      heading: 'Choosing',
      table: [
        ['Requirement', 'Likely choice'],
        ['Simple completion and score in any LMS', 'SCORM 1.2 or 2004'],
        ['Track simulations, mobile or offline activity', 'xAPI with an LRS'],
        ['Standard launch plus rich tracking', 'cmi5, if the LMS supports it'],
        ['Track real-world performance data', 'xAPI plus business-system data'],
      ],
      paragraphs: [],
    },
  ],
  steps: [
    { title: 'List tracking needs', detail: 'What must be recorded — completion, scores, attempts, decisions, offline activity?' },
    { title: 'Check platform support', detail: 'Which standards does the LMS support? Test a sample.' },
    { title: 'Select the standard', detail: 'Pick the simplest that meets the need.' },
    { title: 'Define the data', detail: 'For xAPI, agree a statement profile (verbs, activity ids).' },
    { title: 'Test end to end', detail: 'Launch, interrupt, resume and report.' },
    { title: 'Plan reporting', detail: 'Decide who sees what data and how privacy is protected.' },
  ],
  examples: [
    {
      title: 'Choosing for a field simulation',
      body: 'A mobile simulation for technicians needed offline use and decision-level data. SCORM could not support offline or detailed events, so the team used xAPI statements stored locally and synced to an LRS, with completion also reported to the LMS through a lightweight record.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Choosing xAPI because it is modern without a reporting need.', fix: 'Choose the simplest standard that meets the requirement.' },
    { mistake: 'Not testing a sample on the actual LMS.', fix: 'Pilot a package before building at scale.' },
    { mistake: 'Collecting detailed data with no analysis plan.', fix: 'Define the questions the data will answer.' },
  ],
  bestPractices: [
    'Document tracking requirements in the design document.',
    'Involve IT and the LMS administrator early.',
    'Respect privacy and data-protection requirements.',
    'Keep a consistent verb and activity-id vocabulary.',
  ],
  interviewQuestions: [
    { q: 'How do you choose between SCORM and xAPI?', a: 'I start from what must be tracked and where learning happens. If the need is completion and score in an LMS, SCORM is fine. If I need decision-level data, mobile or offline use, or activity outside the LMS, I use xAPI with an LRS, or cmi5 where supported. I always test with the actual platform.' },
    { q: 'What are the risks of rich xAPI tracking?', a: 'Inconsistent statements make data unusable, and detailed personal data raises privacy and governance issues. I define a profile and an analysis plan first.' },
  ],
  assignmentId: 'asg-solution-architecture',
  questions: [
    mc('q-mod2-1', 'beginner', C, 'What does SCORM mainly standardise?', ['Course design', 'Communication between course content and an LMS', 'Facilitator skills', 'Budgeting'], 1, 'SCORM defines how content reports to an LMS.'),
    mc('q-mod2-2', 'beginner', C, 'xAPI statements follow which basic structure?', ['Question–answer', 'Actor–verb–object', 'Start–middle–end', 'Plan–do–check'], 1, 'xAPI records who did what to what.'),
    fill('q-mod2-3', 'intermediate', C, 'xAPI statements are sent to a Learning ______ Store.', ['Record'], 'A Learning Record Store (LRS) holds statements.'),
    tf('q-mod2-4', 'intermediate', C, 'SCORM is well suited to tracking offline mobile activity.', false, 'SCORM depends on a browser session with an LMS.'),
    match('q-mod2-5', 'intermediate', C, 'Match standard to description.', [['SCORM', 'Course tracking inside an LMS'], ['xAPI', 'Flexible statements to an LRS'], ['cmi5', 'xAPI profile defining LMS launch'], ['LRS', 'Stores xAPI statements']], 'Know what each does.'),
    mc('q-mod2-6', 'intermediate', C, 'You only need completion and quiz score in a standard LMS. Best choice?', ['xAPI with custom LRS', 'SCORM', 'No tracking', 'Spreadsheet'], 1, 'Choose the simplest standard that meets the need.'),
    multi('q-mod2-7', 'advanced', C, 'Which TWO should you do before selecting a standard?', ['Check which standards the LMS supports', 'Pick the newest one', 'List tracking requirements', 'Choose by vendor brochure'], [0, 2], 'Requirements and platform support drive the choice.'),
    mc('q-mod2-8', 'advanced', C, 'Why is a statement profile important for xAPI?', ['It reduces file size', 'It keeps verbs and activity ids consistent so data can be analysed', 'It is required by law', 'It chooses the LMS'], 1, 'Inconsistent statements are hard to analyse.'),
    tf('q-mod2-9', 'advanced', C, 'cmi5 aims to define standard launch behaviour on top of xAPI.', true, 'cmi5 is an xAPI profile for LMS launch and tracking.'),
    dec('q-mod2-10', 'decision', 'advanced', C, 'A vendor says their platform supports "xAPI" but cannot show launch or resume behaviour.', 'What do you do?', ['Accept the claim', 'Pilot a sample package end to end before committing', 'Buy anyway', 'Switch to PDF'], 1, 'Support varies; test.'),
    dec('q-mod2-11', 'case', 'advanced', C, 'Compliance requires a record of completion and score per employee, retained for 7 years.', 'What matters most?', ['Fancy statements', 'Reliable completion/score records and retention in the LMS or LRS', 'Mobile', 'Animations'], 1, 'Evidence and retention are the requirement.'),
    mc('q-mod2-12', 'intermediate', C, 'Who maintains SCORM and the Experience API specifications?', ['ADL (Advanced Distributed Learning)', 'FIFA', 'ISO only', 'Google'], 0, 'ADL developed SCORM and sponsored xAPI.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'SCORM: simple course tracking in an LMS.',
    'xAPI: flexible statements stored in an LRS.',
    'cmi5: xAPI plus standard LMS launch.',
    'Choose by requirement and test on your platform.',
  ],
  references: [
    { citation: 'ADL Initiative. SCORM 2004 and Experience API (xAPI) specifications.', kind: 'standard' },
    { citation: 'cmi5 specification (AICC / ADL).', kind: 'standard' },
  ],
};
