import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdSelfPaced: TopicInput = {
  id: 'sd-self-paced',
  pathId: 'p4-solution-design',
  title: 'Self-Paced Learning',
  description: 'Design asynchronous eLearning, interactive guides and self-directed pathways that respect adults\' schedules and still drive real mastery.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-course-design', 'sd-lxd'],
  learningObjectives: [
    'Identify when self-paced learning is the strongest choice (scale, varied schedules, consistent baseline, just-in-time).',
    'Design self-paced modules with strong hooks, frequent decisions, clear feedback and realistic completion times.',
    'Address the two biggest risks of self-paced learning: procrastination/drop-off and lack of live coaching.',
  ],
  plainEnglish:
    'Self-Paced Learning lets people learn whenever and wherever fits their schedule—without waiting for a live cohort or trainer. It is unbeatable for scaling consistent training across thousands of employees or different time zones. The catch? Without a facilitator in the room, boring or bloated self-paced courses get clicked through on autopilot or abandoned halfway.',
  sections: [
    {
      heading: 'Strengths and limits of Self-Paced Learning',
      paragraphs: [],
      table: [
        ['Where Self-Paced excels', 'Where Self-Paced struggles'],
        ['Large, distributed or shift-based audiences', 'Nuanced interpersonal role-play requiring live reaction'],
        ['Consistent compliance, product or workflow baselines', 'Building team norms or psychological safety across peers'],
        ['Letting fast learners move quickly and novices replay', 'Zero-accountability optional courses that busy staff never finish'],
        ['Always-on onboarding for new hires starting every Monday', 'Complex open-ended problems without coach feedback'],
      ],
    },
    {
      heading: 'Keeping self-paced learners actively thinking',
      paragraphs: [],
      bullets: [
        'Lead with a realistic decision or diagnostic question within the first 60 seconds.',
        'Keep modules crisp (10–20 minutes max) with visible progress and clear checkpoints.',
        'Use rich explanatory feedback after every choice—since no instructor is present to explain why.',
        'Avoid artificial friction (locked Next buttons, forced audio timers) while making practice choices meaningful.',
      ],
      callout: { tone: 'tip', text: 'When self-paced learning is mandatory or critical, pair it with a clear deadline, manager visibility and—for skill topics—one live or manager-checked application task.' },
    },
    {
      heading: 'Preventing "click-next-to-finish" syndrome',
      paragraphs: [
        'If a self-paced module lets learners click Next 30 times and pass an obvious 5-question quiz by guessing, they will treat it as an admin chore. Make every core screen a meaningful choice or real-world problem.',
      ],
    },
  ],
  steps: [
    { title: 'Confirm self-paced fits the skill and audience', detail: 'Check scale, time zones, and whether live human coaching is required.' },
    { title: 'Scope into 10–20 minute focused modules', detail: 'Break large topics into clean, resumable units.' },
    { title: 'Design active decisions on most screens', detail: 'Replace passive reading with scenarios, sorting and document checks.' },
    { title: 'Write thorough self-contained feedback', detail: 'Explain the "why" clearly since no facilitator is in the room.' },
    { title: 'Add accountability and transfer support', detail: 'Provide a downloadable job aid and a manager or peer check-in.' },
  ],
  examples: [
    {
      title: 'Transforming a 60-minute click-through onboarding module',
      body: 'New hires starting every week took a 60-minute self-paced compliance & systems module, and support leads reported they still asked basic questions on Day 1. Replacing the 45 informational screens with three 12-minute interactive scenario modules—plus a downloadable "First Week Desk Card"—cut seat time to 36 minutes and reduced Day-1 repeat questions.',
    },
  ],
  templateIds: ['tpl-idd', 'tpl-storyboard'],
  mistakes: [
    { mistake: 'Building a 90-minute self-paced monolith with no breaks or checkpoints.', fix: 'Break into 10–20 minute standalone modules.' },
    { mistake: 'Relying on "Click Next" slides with zero meaningful decisions until a final quiz.', fix: 'Put active scenarios and checks throughout the module.' },
    { mistake: 'Using self-paced eLearning alone for complex interpersonal coaching.', fix: 'Pair self-paced prep with a live role-play or manager observation.' },
  ],
  bestPractices: [
    'Show realistic time estimates ("12 min") up front so busy employees know when they can fit it in.',
    'Ensure every self-paced module works smoothly if interrupted and resumed.',
    'Track drop-off by screen in analytics so you spot exactly where learners quit.',
  ],
  interviewQuestions: [
    { q: 'What are the biggest risks of Self-Paced Learning, and how do you design against them?', a: 'The two biggest risks are passive "click-through" fatigue/drop-off and lack of live human feedback. I counter them by keeping modules to 10–20 minutes, putting realistic decisions within the first minute, writing rich explanatory feedback, and pairing self-paced modules with job aids or manager check-ins.' },
    { q: 'When would you choose Self-Paced over VILT?', a: 'When onboarding happens continuously for small batches, when learners span many time zones or shifts, when consistent baseline messaging matters, or when learners benefit from pausing and replaying at their own pace.' },
  ],
  questions: [
    mc('q-sd-sp-1', 'beginner', C, 'When is Self-Paced Learning the strongest modality choice?', ['Practising high-emotion live negotiation with instant body-language coaching', 'Scaling consistent baseline training across continuous new hires, shifts and global time zones', 'Building cross-team trust in a leadership retreat', 'Practising heavy physical machinery'], 1, 'Self-paced learning excels at scale, continuous onboarding and flexible scheduling.'),
    tf('q-sd-sp-2', 'beginner', C, 'A 90-minute continuous self-paced module is generally better than four 15-minute focused modules.', false, 'Shorter 10–20 minute modules fit real workdays, reduce fatigue and allow clean resume points.'),
    mc('q-sd-sp-3', 'intermediate', C, 'Why is rich, explanatory feedback especially critical in Self-Paced Learning?', ['Because SCORM requires long text', 'Because there is no live facilitator in the room to explain why a choice worked or failed', 'To make the module take longer', 'To replace all job aids'], 1, 'Self-paced modules must be self-contained, so feedback carries the coaching explanation.'),
    multi('q-sd-sp-4', 'intermediate', C, 'Which THREE practices prevent "click-next-to-finish" syndrome in self-paced modules?', ['Opening with a realistic decision in the first 60 seconds', 'Making most screens active choices or document checks', 'Keeping modules concise (10–20 minutes) with clear progress', 'Locking every slide for 60 seconds with a countdown timer'], [0, 1, 2], 'Early hooks, active decisions and concise pacing drive real engagement; forced timers create resentment.'),
    match('q-sd-sp-5', 'intermediate', C, 'Match each self-paced risk to its design mitigation.', [['Drop-off halfway through a long course', 'Split into 10–20 minute resumable modules'], ['No live trainer to answer "why?"', 'Write thorough consequence-based feedback'], ['Busy staff never start optional modules', 'Set clear time estimates, deadlines and manager cues'], ['Skill requires live conversation practice', 'Pair self-paced prep with a short live role-play']], 'Each limitation of self-paced learning has a clear architectural fix.'),
    fill('q-sd-sp-6', 'beginner', C, 'Because self-paced learners can start and finish at different times on their own schedule, it is an ______ learning format.', ['asynchronous'], 'Asynchronous delivery removes scheduling bottlenecks across shifts and time zones.'),
    order('q-sd-sp-7', 'intermediate', C, 'Order the steps to design a Self-Paced module.', ['Confirm self-paced fits the skill and audience', 'Scope into a 10–20 minute focused unit', 'Hook with a realistic decision in the first minute', 'Build active scenarios with self-contained feedback', 'Add a downloadable job aid and track screen drop-off'], 'Confirm fit, scope small, hook early, build active feedback, and support transfer.'),
    dec('q-sd-sp-8', 'decision', 'advanced', C, 'Analytics show 45% of learners quit a self-paced module at Slide 8 (a 6-paragraph policy wall of text).', 'What should you do?', ['Add a mandatory warning popup on Slide 8', 'Replace the 6-paragraph wall with a 2-decision realistic scenario and link the full policy as a downloadable reference', 'Hide the analytics', 'Lock Slide 8 for 2 minutes'], 1, 'Screen-level drop-off data pinpoints friction—replace dense reading with active application and a reference link.'),
    tf('q-sd-sp-9', 'intermediate', C, 'Displaying an honest time estimate (e.g. "12 minutes") at the start helps busy employees plan when to complete self-paced modules.', true, 'Clear time expectations reduce friction and abandonment.'),
    dec('q-sd-sp-10', 'case', 'advanced', C, 'A company hires 5–10 support agents every single Monday across 4 countries and needs consistent Day-1 tool and policy readiness.', 'Why is Self-Paced (plus a quick buddy check) better than a monthly live cohort?', ['Monthly live cohorts are always cheaper', 'New hires cannot wait up to 3 weeks for a live class—self-paced modules give immediate Day-1 consistency across time zones', 'Self-paced requires no design effort', 'Buddy checks are illegal'], 1, 'Continuous weekly hiring across time zones is a textbook fit for self-paced baseline + local buddy support.'),
  ],
  caseStudyReferences: ['cs-onboarding-transformation', 'cs-global-rollout'],
  keyTakeaways: [
    'Use Self-Paced Learning for scale, continuous onboarding, varied schedules and consistent baselines.',
    'Keep modules to 10–20 minutes, lead with a decision, and write thorough self-contained feedback.',
    'Pair with job aids, deadlines or live/manager checks when the skill requires coaching.',
  ],
  references: [
    { citation: 'Clark, R. C. & Mayer, R. E. (2016). e-Learning and the Science of Instruction (4th ed.). Wiley.', kind: 'framework' },
    { citation: 'Thalheimer, W. (2018). Does eLearning Work? What the Scientific Research Says! Work-Learning Research.', kind: 'framework' },
  ],
};
