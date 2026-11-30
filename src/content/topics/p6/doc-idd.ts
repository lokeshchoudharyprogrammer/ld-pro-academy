import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const docIdd: TopicInput = {
  id: 'doc-idd',
  pathId: 'p6-documentation',
  title: 'Instructional Design Document (IDD)',
  description: 'The central design blueprint that records audience, objectives, strategy, structure and assessment so stakeholders can approve and developers can build.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['am-introduction', 'sd-blended-learning'],
  learningObjectives: [
    'Describe the purpose and typical sections of an instructional design document.',
    'Write an IDD that a stakeholder can approve and a developer can build from.',
    'Use the IDD to control scope and manage change.',
  ],
  plainEnglish:
    'The instructional design document (IDD) is the blueprint for a learning solution. It states who it is for, what result it supports, what people will be able to do, how the learning is structured and how success is measured. It is written before development so everyone agrees on the plan.',
  sections: [
    {
      heading: 'Purpose',
      paragraphs: [
        'An IDD turns analysis into an agreed design. It gives stakeholders something to approve, SMEs something to validate, developers something to build and testers something to check against. It is also the baseline for scope: changes after approval are managed against it.',
      ],
    },
    {
      heading: 'Typical sections',
      table: [
        ['Section', 'What it contains'],
        ['Project summary', 'Background, business goal, success measures'],
        ['Audience analysis', 'Roles, prior knowledge, context, constraints, accessibility'],
        ['Performance objectives', 'Observable, measurable objectives aligned to actions'],
        ['Strategy and modalities', 'Blend, duration, rationale for choices'],
        ['Content outline', 'Modules, topics, sequence, SME sources'],
        ['Activities and assessment', 'Practice, scenarios, assessment approach and pass criteria'],
        ['Technical requirements', 'Platform, tracking standard, accessibility, languages'],
        ['Evaluation plan', 'Metrics, data sources and timing'],
        ['Roles, schedule, risks', 'Owners, milestones, approvals, risks and assumptions'],
      ],
      paragraphs: [],
    },
    {
      heading: 'Writing for two audiences',
      paragraphs: [
        'Stakeholders want to know what they get, what it costs and what result to expect: keep the summary and success measures prominent. Developers need precision about interactions, assets, branching and tracking: put detail in appendices or the storyboard. Avoid mixing the two so approvers do not have to read build detail.',
      ],
      callout: { tone: 'tip', text: 'Put a one-page summary at the front. Most senior reviewers will read only that.' },
    },
    {
      heading: 'Version control and sign-off',
      paragraphs: [
        'Record who approved what and when. Keep versions and a change log. Treat the signed IDD as the scope baseline; use a change request for anything that alters objectives, duration or deliverables.',
      ],
    },
  ],
  steps: [
    { title: 'Collect analysis outputs', detail: 'TNA report, action map, audience data, constraints.' },
    { title: 'Write the summary and objectives', detail: 'Link objectives to business goals and actions.' },
    { title: 'Design strategy and outline', detail: 'Blend, modules, sequence, activities.' },
    { title: 'Specify assessment and tracking', detail: 'Pass criteria, evidence and data.' },
    { title: 'Add plan, risks and assumptions', detail: 'Schedule, roles, dependencies.' },
    { title: 'Review and sign off', detail: 'SME accuracy review, stakeholder approval, log versions.' },
  ],
  examples: [
    {
      title: 'IDD that prevented a scope fight',
      body: 'A training team had a signed IDD stating three modules and one pilot group. Midway, a director requested two more modules. The team pointed to the baseline, estimated the effect on time and cost, and a change request let the director choose between adding modules and moving the date.',
    },
  ],
  templateIds: ['tpl-idd', 'tpl-lsd', 'tpl-storyboard'],
  mistakes: [
    { mistake: 'Writing a long document nobody reads.', fix: 'Lead with a one-page summary; move detail to appendices.' },
    { mistake: 'Objectives that are not measurable.', fix: 'Use observable verbs aligned to the action map.' },
    { mistake: 'No sign-off record.', fix: 'Capture approvals and keep a change log.' },
  ],
  bestPractices: [
    'Link every module to an objective and every objective to a business goal.',
    'State assumptions and risks explicitly.',
    'Review with SMEs for accuracy and with end users for relevance.',
    'Keep the IDD as the scope baseline.',
  ],
  interviewQuestions: [
    { q: 'What goes into an IDD and why does it matter?', a: 'It captures goal, audience, objectives, strategy, outline, assessment, technical needs, evaluation and plan. It aligns stakeholders before development and becomes the baseline against which scope changes are managed.' },
    { q: 'How do you keep an IDD useful to both executives and developers?', a: 'A one-page summary with the business goal and success measures for executives, and detailed appendices or storyboards for developers.' },
  ],
  assignmentId: 'asg-idd',
  questions: [
    mc('q-doc1-1', 'beginner', C, 'The main purpose of an IDD is to…', ['Replace the storyboard', 'Record an agreed design before development', 'Market the course', 'Collect feedback'], 1, 'It is the approved blueprint.'),
    multi('q-doc1-2', 'beginner', C, 'Which TWO are typical IDD sections?', ['Audience analysis', 'Performance objectives', 'Employee payroll', 'Office layout'], [0, 1], 'Audience and objectives are core.'),
    tf('q-doc1-3', 'beginner', C, 'A signed IDD can serve as a scope baseline.', true, 'Changes are managed against it.'),
    order('q-doc1-4', 'intermediate', C, 'Order the writing process.', ['Collect analysis outputs', 'Write summary and objectives', 'Design strategy and outline', 'Specify assessment', 'Review and sign off'], 'Analysis first, approval last.'),
    mc('q-doc1-5', 'intermediate', C, 'Why put a one-page summary first?', ['It looks neat', 'Senior reviewers may read only that', 'It is required by law', 'It saves paper'], 1, 'Senior reviewers often read only the first page, so the summary must carry the decision.'),
    fill('q-doc1-6', 'beginner', C, 'IDD stands for Instructional Design ______.', ['Document'], 'Instructional Design Document.'),
    match('q-doc1-7', 'intermediate', C, 'Match section to content.', [['Audience analysis', 'Prior knowledge and constraints'], ['Performance objectives', 'Observable outcomes'], ['Evaluation plan', 'Metrics and data sources'], ['Risks', 'Assumptions and dependencies']], 'Each IDD section has a distinct job; knowing them helps you check completeness.'),
    mc('q-doc1-8', 'intermediate', C, 'A director requests two extra modules after sign-off. First response?', ['Add them quietly', 'Use a change request showing effect on time and cost', 'Refuse', 'Delete the IDD'], 1, 'Manage changes against the baseline.'),
    dec('q-doc1-9', 'document-review', 'advanced', C, 'Objective in an IDD: "Learners will appreciate the importance of safety."', 'What is wrong?', ['Nothing', 'It is not observable or measurable', 'It is too long', 'It uses safety'], 1, 'Use observable performance verbs.'),
    dec('q-doc1-10', 'decision', 'advanced', C, 'SMEs want to add 30 more slides to the content outline after approval.', 'What do you do?', ['Add them', 'Check against objectives; add only content that supports them, via change control', 'Refuse all', 'Hide them'], 1, 'Tie content to objectives and use change control.'),
    tf('q-doc1-11', 'intermediate', C, 'Technical requirements such as tracking standard belong in the IDD.', true, 'Developers and IT need them early.'),
    mc('q-doc1-12', 'advanced', C, 'Which best shows alignment in an IDD?', ['A glossary', 'A matrix linking business goal, objectives, activities and assessment', 'A cover page', 'A logo'], 1, 'Alignment is traceability.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'The IDD is the agreed blueprint and scope baseline.',
    'Lead with a short summary; detail in appendices.',
    'Link goals, objectives, activities and assessment.',
  ],
  references: [
    { citation: 'Piskurich, G. (2015). Rapid Instructional Design. Wiley.', kind: 'book' },
  ],
};
