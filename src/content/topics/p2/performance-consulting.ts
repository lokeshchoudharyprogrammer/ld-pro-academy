import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'business-analysis' as const;

export const performanceConsulting: TopicInput = {
  id: 'tna-performance-consulting',
  pathId: 'p2-tna',
  title: 'Performance Consulting',
  description: 'Shift from order-taker ("here is your course") to strategic partner who diagnoses performance and recommends the right mix of solutions.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['tna-business-needs', 'tna-environmental-barriers'],
  learningObjectives: [
    'Contrast the transactional order-taker role with the Performance Consulting approach.',
    'Apply Robinson and Robinson\'s four-level needs alignment (Business, Performance, Learning, Environment).',
    'Push back diplomatically on premature course requests without losing stakeholder trust.',
  ],
  plainEnglish:
    'An order-taker hears "we need a 2-hour workshop" and asks "when do you want it?" A Performance Consultant hears the same request and asks "what business result are we trying to change, and what is getting in the way?" Sometimes the answer includes training; often it also includes a job aid, a manager huddle, or fixing a process. That shift is what separates strategic L&D from a course factory.',
  sections: [
    {
      heading: 'Order-taker vs Performance Consultant',
      paragraphs: [],
      table: [
        ['Dimension', 'Order-taker', 'Performance Consultant'],
        ['Starting question', '"What topics should be in the course?"', '"What business outcome is off-track and why?"'],
        ['Diagnosis', 'Skips TNA or takes the request at face value', 'Checks business, performance, learning and environment needs'],
        ['Solution palette', 'Courses, workshops, eLearning', 'Training, job aids, coaching, process fixes, incentives, tools'],
        ['Success measure', 'Completions and smile-sheet ratings', 'On-the-job behaviour change and business KPI movement'],
      ],
    },
    {
      heading: 'The four-level alignment chain',
      paragraphs: [
        'Dana Gaines Robinson and James Robinson structured Performance Consulting around linking four levels of need:',
      ],
      bullets: [
        '1. Business need (Should): What organisational metric or goal must improve?',
        '2. Performance need (Do): What must people do differently on the job to achieve that metric?',
        '3. Learning need (Know/Skill): What knowledge or skill do they lack to perform that way?',
        '4. Work environment need (Support): What tools, processes, feedback or incentives must change so the behaviour sticks?',
      ],
      callout: { tone: 'tip', text: 'Never say "training won\'t work" as a flat rejection. Say: "To hit your Q3 target, we need people to do X. Half of that is a skill gap we can train, and half is a workflow issue—let\'s tackle both together."' },
    },
    {
      heading: 'Contracting for partnership',
      paragraphs: [
        'Performance Consulting requires a clear agreement ("contracting") with the sponsor: shared ownership of data access, SME time, manager follow-through and post-launch measurement. If L&D owns the course alone while managers ignore the behaviour, impact stalls.',
      ],
    },
  ],
  steps: [
    { title: 'Acknowledge urgency and build rapport', detail: 'Show you care about the stakeholder\'s business goal, not just process.' },
    { title: 'Reframe from course to outcome', detail: 'Ask what will look different in the business 90 days after launch.' },
    { title: 'Conduct rapid Performance & Cause Analysis', detail: 'Gather data on what top vs average performers do and what blocks them.' },
    { title: 'Present a holistic recommendation', detail: 'Combine learning and non-learning actions with clear owners.' },
    { title: 'Contract for shared accountability', detail: 'Agree on manager reinforcement and post-launch KPI tracking.' },
  ],
  examples: [
    {
      title: 'Turning a leadership workshop request into a performance partnership',
      body: 'A regional director asked for "a 3-day leadership academy for 40 store managers" to cut staff turnover (currently 48% per year). Performance Consulting revealed that managers already knew HR policies, but spent 80% of their week on stock admin and rarely held 1-on-1s. The agreed solution combined a 90-minute 1-on-1 coaching lab, a 5-question check-in card, and Operations automating two weekly stock reports. Turnover dropped to 34% over two quarters.',
    },
  ],
  templateIds: ['tpl-stakeholder-interview', 'tpl-tna-report'],
  mistakes: [
    { mistake: 'Being preachy or lecturing stakeholders about "best-practice L&D models".', fix: 'Ask practical business questions in plain language.' },
    { mistake: 'Refusing a training request without offering a constructive path forward.', fix: 'Propose a fast diagnostic step (e.g. a 5-day discovery sprint) that keeps momentum.' },
    { mistake: 'Letting L&D take 100% accountability for a business metric without manager involvement.', fix: 'Contract explicitly for manager coaching and environmental support.' },
  ],
  bestPractices: [
    'Frame discovery as "making sure we don\'t waste your team\'s time on the wrong fix."',
    'Always bring data or examples from the frontline—not just opinions.',
    'Track and share business outcomes after launch to earn a seat at the table earlier next time.',
  ],
  interviewQuestions: [
    { q: 'What is Performance Consulting and how does it differ from traditional TNA?', a: 'Performance Consulting treats training as just one possible lever. It starts with the business need, identifies required on-the-job performance, diagnoses both learning and work-environment gaps, and contracts with the business on a complete solution—not just a course.' },
    { q: 'How do you push back when a VP demands a course by Friday?', a: 'I respect the deadline and offer a rapid 48-hour check: "Let\'s spend 20 minutes with two top performers and check the error log so whatever we ship by Friday actually fixes the problem." Most VPs appreciate protecting their team from ineffective training.' },
  ],
  questions: [
    mc('q-tna-pc-1', 'beginner', C, 'What best distinguishes a Performance Consultant from a training order-taker?', ['Using more animations in eLearning', 'Starting from the business need and diagnosing both learning and work-environment causes before recommending solutions', 'Saying no to every workshop request', 'Measuring success only by LMS completions'], 1, 'Performance Consulting aligns business, performance, learning and environment needs before choosing solutions.'),
    order('q-tna-pc-2', 'intermediate', C, 'Order Robinson & Robinson\'s four levels of need from first to last.', ['Business need', 'Performance need', 'Learning need', 'Work environment need'], 'Start with the business goal, define required job performance, then diagnose learning and work-environment needs.'),
    tf('q-tna-pc-3', 'beginner', C, 'A Performance Consultant only recommends non-training solutions.', false, 'Performance Consultants recommend training when there is a knowledge/skill gap, often paired with environmental supports.'),
    mc('q-tna-pc-4', 'intermediate', C, 'A sponsor says: "I don\'t have time for a long study—just build the course." What is the best response?', ['Refuse to work with them', 'Build the course immediately with no questions', 'Propose a 2–3 day rapid discovery check with 2–3 performers and existing data so the solution hits the mark', 'Send them a textbook on TNA'], 2, 'A time-boxed rapid discovery keeps momentum while still verifying the real cause.'),
    multi('q-tna-pc-5', 'intermediate', C, 'Which THREE belong in a Performance Consulting "contract" with a business sponsor?', ['Agreed business success metrics', 'Access to data, SMEs and performers for diagnosis', 'Manager reinforcement after launch', 'Guaranteed 100% quiz pass without practice'], [0, 1, 2], 'Shared metrics, diagnostic access and manager reinforcement create joint accountability for results.'),
    fill('q-tna-pc-6', 'beginner', C, 'Taking a training request at face value and immediately building a course without diagnosis is called being an ______-taker.', ['order'], 'Moving from order-taker to Performance Consultant is a core shift in modern L&D.'),
    match('q-tna-pc-7', 'intermediate', C, 'Match each level of need to its core question.', [['Business need', 'What organisational metric must move?'], ['Performance need', 'What must people do differently on the job?'], ['Learning need', 'What knowledge or skill is missing?'], ['Work environment need', 'What tools, processes or incentives must support them?']], 'Each level answers a distinct question in the alignment chain.'),
    dec('q-tna-pc-8', 'decision', 'advanced', C, 'A Sales Director asks for a 2-day negotiation course because discounting has risen 12%. You discover reps have no clear discount approval rules and are paid purely on volume.', 'How should you present your recommendation?', ['Tell the director training is useless and walk away', 'Present a joint plan: clarify discount thresholds and margin-linked incentives with Sales Ops, plus a short negotiation practice lab on defending value', 'Run the 2-day course and ignore the commission plan', 'Survey reps on their favourite negotiation books'], 1, 'Pairing operational/incentive alignment with targeted skill practice solves the whole problem constructively.'),
    tf('q-tna-pc-9', 'intermediate', C, 'Using L&D academic jargon helps build credibility with sceptical business executives.', false, 'Use plain business language and the stakeholder\'s own KPIs.'),
    dec('q-tna-pc-10', 'case', 'advanced', C, 'After a workshop you designed, behaviour on the job did not change because supervisors told staff to skip the new process during busy hours.', 'What step was missed during Performance Consulting?', ['Adding more slides to the workshop', 'Contracting with leadership and supervisors for transfer climate and reinforcement', 'Using a brighter LMS theme', 'Making the final quiz longer'], 1, 'Without contracting for supervisor reinforcement, workplace pressure erases workshop gains.'),
  ],
  caseStudyReferences: ['cs-org-transformation', 'cs-sales-enablement'],
  keyTakeaways: [
    'Performance Consulting starts with business and job performance needs, not course formats.',
    'Combine learning and work-environment recommendations with named owners.',
    'Contract for shared accountability—L&D cannot own on-the-job transfer alone.',
  ],
  references: [
    { citation: 'Robinson, D. G., Robinson, J. C., Phillips, J. J. & Phillips, P. P. (2015). Performance Consulting (3rd ed.). Berrett-Koehler.', kind: 'framework' },
    { citation: 'Stolovitch, H. D. & Keeps, E. J. (2004). Training Ain\'t Performance. ASTD Press.', kind: 'book' },
  ],
};
