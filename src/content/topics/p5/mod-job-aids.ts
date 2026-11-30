import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const modJobAids: TopicInput = {
  id: 'mod-job-aids',
  pathId: 'p5-modalities',
  title: 'Job Aids & Performance Support',
  description: 'Putting information in the workflow so people do not have to remember it: checklists, decision aids, quick-reference cards and embedded help.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['am-introduction'],
  learningObjectives: [
    'Decide when a job aid is better than training.',
    'Choose a job-aid format (checklist, decision table, flowchart, quick reference) for a task.',
    'Design, test and maintain a job aid so it is used.',
  ],
  plainEnglish:
    'A job aid is something people look at while doing the task — a checklist, a decision table, a one-page guide. If a task is rarely done, complex or has many details, it is usually cheaper and more reliable to put the information in the work than to try to make people remember it.',
  sections: [
    {
      heading: 'Training versus performance support',
      paragraphs: [
        'Training changes what people can do from memory. Performance support makes the right action easy at the moment of need. Gloria Gery\'s work on electronic performance support systems (1991) argued that, for many tasks, supporting performance directly beats teaching people to recall.',
        'Ask: how often is the task done, how risky are errors, how much must be remembered, and can the performer look something up? Infrequent, detail-heavy or high-change tasks favour job aids; frequent, fast, judgement-heavy tasks need practice as well.',
      ],
      callout: { tone: 'framework', text: 'Rule of thumb: if people can look it up without harm, do not make them memorise it.' },
    },
    {
      heading: 'Formats',
      table: [
        ['Format', 'Use when', 'Example'],
        ['Checklist', 'Steps must not be missed', 'Pre-flight or onboarding checklist'],
        ['Decision table / tree', 'Rules lead to different actions', 'Which refund approval level applies'],
        ['Flowchart', 'Branching process', 'Incident escalation'],
        ['Quick-reference card', 'Facts used often', 'Product comparison card'],
        ['Template with prompts', 'Producing a document', 'Customer email template'],
        ['Embedded help', 'Software workflow', 'Tooltip or in-app guide'],
      ],
      paragraphs: [],
    },
    {
      heading: 'Design principles',
      paragraphs: ['A job aid must be quick to scan under pressure.'],
      bullets: [
        'One task per aid; keep it to one page or one screen.',
        'Use action verbs, numbered steps and plain words.',
        'Show decision rules as tables or flowcharts, not paragraphs.',
        'Put it where the work happens: at the workstation, in the CRM, on the phone.',
        'Add owner, version and date so people know it is current.',
      ],
    },
    {
      heading: 'Test and maintain',
      paragraphs: [
        'Watch someone use the aid on a real task. Where they hesitate, revise. Assign an owner and review date; an out-of-date job aid is worse than none because people trust it.',
      ],
    },
  ],
  steps: [
    { title: 'Confirm a job aid is the right solution', detail: 'Check frequency, risk, complexity and the ability to look things up.' },
    { title: 'Analyse the task', detail: 'List steps and decisions with an expert.' },
    { title: 'Choose a format', detail: 'Match the format to the logic of the task.' },
    { title: 'Draft with plain language', detail: 'Short verbs, numbered steps, tables for rules.' },
    { title: 'Test on real tasks', detail: 'Observe use and revise.' },
    { title: 'Deploy and own', detail: 'Put it in the workflow; assign an owner and review date.' },
  ],
  examples: [
    {
      title: 'A refund decision table',
      body: 'Agents were completing a 40-minute course on refund rules and still misapplying them. A one-page table showing amount, product type and approval level cut approval errors from 9% to 3% in two months. The course was shortened to 15 minutes of practice using the table.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Dumping the policy into a PDF and calling it a job aid.', fix: 'Convert rules into steps, tables or flowcharts.' },
    { mistake: 'No owner or version.', fix: 'Add an owner and review date to every aid.' },
    { mistake: 'Hiding the aid in an intranet folder.', fix: 'Place it in the workflow.' },
  ],
  bestPractices: [
    'Co-design with the people who will use it.',
    'Test under realistic time pressure.',
    'Pair the aid with brief practice using it.',
    'Retire aids when the process changes.',
  ],
  interviewQuestions: [
    { q: 'When would you recommend a job aid instead of a course?', a: 'When the task is infrequent, detail-heavy, changes often or errors can be prevented by looking something up. I may still add short practice using the aid so people know when and how to use it.' },
    { q: 'How do you make sure a job aid is adopted?', a: 'Place it in the workflow, test it with real performers, get managers to reference it in huddles and give it an owner who keeps it current.' },
  ],
  assignmentId: 'asg-solution-architecture',
  questions: [
    mc('q-mod1-1', 'beginner', C, 'A job aid is best described as…', ['A course summary', 'A support used during the task to guide action', 'An exam', 'A certificate'], 1, 'Job aids are used while doing the work.'),
    tf('q-mod1-2', 'beginner', C, 'Infrequent, detail-heavy tasks are good candidates for job aids.', true, 'People cannot reliably recall rarely used details.'),
    mc('q-mod1-3', 'intermediate', C, 'Which format best supports a task where rules lead to different actions?', ['Poster', 'Decision table or flowchart', 'Video lecture', 'Newsletter'], 1, 'Rules and branches fit decision aids.'),
    match('q-mod1-4', 'intermediate', C, 'Match need to format.', [['Steps must not be missed', 'Checklist'], ['Branching process', 'Flowchart'], ['Frequently used facts', 'Quick-reference card'], ['Producing a document', 'Template with prompts']], 'Format follows task logic.'),
    multi('q-mod1-5', 'intermediate', C, 'Which TWO belong on a good job aid?', ['An owner and version date', 'Long paragraphs of policy', 'Numbered action steps', 'A 20-minute video'], [0, 2], 'Clear steps and currency metadata are essential.'),
    order('q-mod1-6', 'intermediate', C, 'Order the build process.', ['Confirm a job aid fits', 'Analyse the task', 'Choose a format', 'Draft', 'Test and revise'], 'Confirm need first; test before deploying.'),
    mc('q-mod1-7', 'advanced', C, 'Agents misapply refund rules even after training. Best next step?', ['Repeat the course', 'Analyse errors and provide a decision table in the workflow', 'Discipline agents', 'Print the policy'], 1, 'Rules-based errors are best addressed with decision support.'),
    fill('q-mod1-8', 'intermediate', C, 'An out-of-date job aid can be worse than none because people ______ it.', ['trust'], 'People rely on what they believe is current.'),
    tf('q-mod1-9', 'intermediate', C, 'If people can look something up without harm, it is usually better not to make them memorise it.', true, 'Reserve memory for what must be instant.'),
    dec('q-mod1-10', 'decision', 'advanced', C, 'A nurse must recognise sepsis signs in seconds; errors are high-risk and frequent.', 'What is the best approach?', ['Job aid only', 'Training with practice and a quick-reference aid', 'Newsletter', 'No action'], 1, 'High-risk, urgent tasks need practice plus support.'),
    dec('q-mod1-11', 'document-review', 'advanced', C, 'A job aid is a 6-page policy extract in 9pt font with no headings.', 'What is the main problem?', ['It is too short', 'It cannot be scanned quickly under pressure', 'It has colours', 'It is on paper'], 1, 'Job aids must be scannable and task-focused.'),
    mc('q-mod1-12', 'advanced', C, 'Who proposed the idea of electronic performance support as an alternative to remembering everything?', ['Gloria Gery', 'Malcolm Knowles', 'Donald Kirkpatrick', 'Benjamin Bloom'], 0, 'Gery wrote about electronic performance support systems in 1991.'),
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Put information in the workflow when memory is unnecessary.',
    'Match the format to the logic of the task.',
    'Test, own and maintain job aids.',
  ],
  references: [
    { citation: 'Gery, G. (1991). Electronic Performance Support Systems. Weingarten Publications.', kind: 'book' },
    { citation: 'Rossett, A. & Schafer, L. (2007). Job Aids and Performance Support. Pfeiffer.', kind: 'book' },
  ],
};
