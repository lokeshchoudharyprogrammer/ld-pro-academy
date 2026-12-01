import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdMicrolearning: TopicInput = {
  id: 'sd-microlearning',
  pathId: 'p4-solution-design',
  title: 'Microlearning',
  description: 'Design focused 2–7 minute learning units for single tasks, just-in-time support and spaced reinforcement—and know when NOT to use it.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-solution-architecture'],
  learningObjectives: [
    'Define what makes microlearning effective (one clear outcome, 2–7 minutes, active or point-of-need).',
    'Identify ideal use cases (reinforcement, quick workflows, job aids) vs poor fits (deep complex skills).',
    'Avoid the common trap of simply chopping a 60-minute lecture into twelve 5-minute videos.',
  ],
  plainEnglish:
    'Microlearning is not "any short video". True microlearning is a self-contained 2–7 minute unit built around one specific outcome or decision—easy to find right when you need it on the job, or fast to complete as spaced practice. Chopping a boring 1-hour lecture into twelve 5-minute clips is just a chopped-up lecture, not good microlearning.',
  sections: [
    {
      heading: 'When microlearning works—and when it fails',
      paragraphs: [],
      table: [
        ['Great fit for microlearning', 'Poor fit for microlearning'],
        ['Spaced reinforcement after a workshop (2-min scenarios)', 'Teaching a brand-new complex skill from scratch (e.g. surgical or leadership mastery)'],
        ['Single software workflow or quick policy update', 'Deep multi-factor problem solving requiring coaching'],
        ['Just-in-time point-of-need lookup before a task', 'High-emotion interpersonal negotiation needing live role-play'],
        ['Daily/weekly habit nudges for frontline staff', 'Chopping a 60-minute slide deck into 12 passive videos'],
      ],
    },
    {
      heading: 'Anatomy of a high-impact microlearning unit',
      paragraphs: [],
      bullets: [
        '1. Single focus: One task, one rule or one decision—never five unrelated objectives.',
        '2. Fast entry: Open with the real trigger or problem in the first 10 seconds—no 30-second logo intro.',
        '3. Active or immediately usable: Include a quick decision, checklist or worked demo.',
        '4. Easy to search and mobile-friendly: Descriptive title ("How to process a split-tender refund") rather than "Module 4B".',
      ],
      callout: { tone: 'warning', text: 'Do not confuse microlearning with micro-lectures. Even a 3-minute unit should prompt a decision, demonstrate a real task or provide an actionable checklist.' },
    },
    {
      heading: 'Connecting microlearning into a bigger picture',
      paragraphs: [
        'Microlearning works best inside a clear Learning Journey or searchable knowledge base. Without structure, 80 standalone micro-modules become a chaotic content swamp where nobody knows what to take or in what order.',
      ],
    },
  ],
  steps: [
    { title: 'Confirm the skill fits a micro-unit', detail: 'Verify it is a single focused task, quick update, or spaced reinforcement—not deep foundational mastery.' },
    { title: 'Write one crisp outcome', detail: 'State the single decision or action the learner will handle.' },
    { title: 'Hook in the first 10 seconds', detail: 'Skip long intros and start with the real workplace trigger.' },
    { title: 'Include one active check or job aid', detail: 'End with a quick scenario decision or downloadable checklist.' },
    { title: 'Title for searchability and mobile', detail: 'Use task-based titles so performers find it in 5 seconds at the moment of need.' },
  ],
  examples: [
    {
      title: 'Two-minute pre-shift micro-drills in retail',
      body: 'A grocery chain struggled with produce-code errors at checkout. Instead of a 45-minute LMS course, L&D created six 3-minute mobile micro-drills—each focusing on one tricky seasonal category with 4 quick photo-identification decisions. Cashiers completed one per week before clocking in, cutting miscoded produce shrinkage noticeably.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Slicing a 60-minute PowerPoint into twelve 5-minute passive videos and calling it microlearning.', fix: 'Design each micro-unit around one standalone job task or decision.' },
    { mistake: 'Trying to teach complex interpersonal coaching solely through 3-minute videos.', fix: 'Use live/coached practice for complex skills and microlearning for prep or reinforcement.' },
    { mistake: 'Using vague titles like "Sales Part 3" that nobody can search later.', fix: 'Name units by the exact task ("Handle a price-match request").' },
  ],
  bestPractices: [
    'Keep each unit genuinely self-contained (2–7 minutes) with zero fluff or long intros.',
    'Pair microlearning with descriptive tags so it doubles as a just-in-time performance support library.',
    'Use microlearning for spaced follow-up (Weeks 2, 4, 6) after larger workshops.',
  ],
  interviewQuestions: [
    { q: 'When would you recommend microlearning, and when would you advise against it?', a: 'I recommend microlearning for single workflows, quick policy updates, just-in-time lookups and spaced reinforcement after workshops. I advise against it as the sole solution for complex, high-stakes or interpersonal skills that require deep practice and coaching.' },
    { q: 'Why is chopping an hour-long lecture into twelve 5-minute clips bad microlearning?', a: 'Because each clip still lacks a standalone purpose, active decision or searchability—it is just a fragmented lecture rather than a focused performance tool.' },
  ],
  questions: [
    mc('q-sd-ml-1', 'beginner', C, 'What defines effective microlearning?', ['Any video under 15 minutes', 'A self-contained 2–7 minute unit focused on one specific job task, decision or reinforcement prompt', 'A 60-minute course played at 2x speed', 'A PDF manual'], 1, 'Effective microlearning is focused on one clear outcome, concise and immediately usable.'),
    tf('q-sd-ml-2', 'beginner', C, 'Chopping a 60-minute slide lecture into twelve 5-minute passive videos is an example of strong microlearning design.', false, 'Fragmenting a passive lecture does not make each unit standalone, active or task-focused.'),
    mc('q-sd-ml-3', 'intermediate', C, 'Which learning need is the BEST fit for microlearning?', ['Mastering complex executive negotiation from scratch', 'Spaced 2-minute decision refreshers 3 weeks after a workshop', 'Building a 6-month leadership cohort culture', 'Deep clinical surgical training'], 1, 'Spaced reinforcement and single-task lookups are ideal microlearning use cases.'),
    multi('q-sd-ml-4', 'intermediate', C, 'Which THREE practices make a microlearning unit effective at the moment of need?', ['A descriptive, task-based title for fast search', 'Opening with the real problem in the first 10 seconds', 'Including a quick decision or actionable checklist', 'Adding a 45-second animated corporate logo intro'], [0, 1, 2], 'Searchable titles, fast hooks and active checks/checklists make microlearning useful on the job.'),
    match('q-sd-ml-5', 'intermediate', C, 'Match each scenario to whether microlearning fits.', [['2-minute weekly compliance scenario nudge', 'Strong fit (spaced reinforcement)'], ['How to run a 1-step CRM export', 'Strong fit (just-in-time workflow)'], ['Coaching a resistant direct report (first time)', 'Poor fit alone (needs live practice/feedback)']], 'Match modality depth to skill complexity.'),
    fill('q-sd-ml-6', 'beginner', C, 'Each microlearning unit should focus on ______ clear job outcome or decision.', ['one', '1'], 'Keeping one clear focus prevents cognitive overload and keeps units short.'),
    order('q-sd-ml-7', 'intermediate', C, 'Order the steps to design a microlearning unit.', ['Verify the need fits a single focused micro-unit', 'Define one crisp task or decision outcome', 'Hook the learner in the first 10 seconds', 'Include an active decision or job aid', 'Give it a searchable, task-based title'], 'Check fit, narrow to one outcome, hook fast, add action, and title for search.'),
    dec('q-sd-ml-8', 'decision', 'advanced', C, 'A stakeholder asks for "15 microlearning videos to teach new managers how to run difficult termination conversations."', 'What should you recommend?', ['Build 15 short videos and stop there', 'Use short micro-units for prep checklists and legal reminders, paired with live or coached role-play practice for the actual conversation', 'Combine all 15 into one 90-minute video', 'Use only a PDF'], 1, 'High-stakes interpersonal conversations require live practice and feedback, with microlearning as prep/support.'),
    tf('q-sd-ml-9', 'intermediate', C, 'Without an overarching journey or clear taxonomy, dozens of microlearning assets can become hard for learners to navigate.', true, 'Organise microlearning into clear pathways or searchable tags.'),
    dec('q-sd-ml-10', 'document-review', 'advanced', C, 'A 4-minute microlearning module is titled "Q3 Module 2B" and spends the first 90 seconds on welcome music and learning objectives.', 'What are the two biggest flaws?', ['It is too short and has music', 'An unsearchable title and a slow 90-second intro that wastes nearly 40% of the micro-unit', 'It has learning objectives', 'It is under 5 minutes'], 1, 'Microlearning needs searchable task titles and an immediate hook.'),
  ],
  caseStudyReferences: ['cs-retail-sales', 'cs-global-rollout'],
  keyTakeaways: [
    'True microlearning is 2–7 minutes built around one standalone task, decision or spaced nudge.',
    'Great for reinforcement, quick workflows and just-in-time support; poor as the sole fix for complex interpersonal skills.',
    'Skip long intros, include an active check or checklist, and use searchable task-based titles.',
  ],
  references: [
    { citation: 'Hug, T. (2005). Micro Learning and Narration. University of Innsbruck.', kind: 'framework' },
    { citation: 'Thalheimer, W. (2017). Definition of Microlearning. Work-Learning Research.', kind: 'recommendation' },
  ],
};
