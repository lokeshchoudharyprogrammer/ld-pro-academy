import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const organizationalAnalysis: TopicInput = {
  id: 'tna-organizational-analysis',
  pathId: 'p2-tna',
  title: 'Organizational Analysis',
  description: 'Examine strategy, culture, resources, systems and constraints across the organisation so your learning solution fits reality.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-business-needs'],
  learningObjectives: [
    'Explain what Organizational Analysis examines in McGehee and Thayer\'s three-level TNA model.',
    'Identify organisational constraints such as budget, technology, shift patterns and manager support.',
    'Assess organisational readiness for training before recommending a solution.',
  ],
  plainEnglish:
    'Organizational Analysis zooms out to look at the whole company: where the business is heading, what resources exist, what technology people actually have, and whether managers will support new behaviours. A brilliant programme designed for laptops and quiet desks will fail if frontline staff only have shared tablets and 10-minute breaks.',
  sections: [
    {
      heading: 'What Organizational Analysis covers',
      paragraphs: [
        'In McGehee and Thayer\'s (1961) three-level framework, Organizational Analysis determines where in the organisation training is needed and under what conditions it will succeed. It prevents L&D from designing solutions that clash with strategy, budget, IT infrastructure or workplace culture.',
      ],
      table: [
        ['Dimension', 'Key questions', 'Evidence sources'],
        ['Strategic alignment', 'Which teams or capabilities matter most to the 12-month strategy?', 'Strategy decks, OKRs, executive interviews'],
        ['Culture & transfer climate', 'Do managers reinforce new skills, or punish people for slowing down?', 'Engagement data, manager interviews, attrition/transfer history'],
        ['Resources & constraints', 'What budget, SME time, and protected learning hours are realistic?', 'Finance, workforce planning, operations schedules'],
        ['Systems & infrastructure', 'What devices, LMS, bandwidth and work tools do learners actually use?', 'IT specs, site visits, LMS usage logs'],
      ],
    },
    {
      heading: 'Transfer climate: the silent killer of training',
      paragraphs: [
        'Research on learning transfer (such as Baldwin & Ford, 1988, and Rouiller & Goldstein, 1993) shows that organisational climate—especially supervisor support and opportunity to perform—strongly affects whether trained skills are used on the job.',
        'If an organisation rewards speed over accuracy, or managers tell new hires "forget what they taught you in training, here is how we really do it", training alone cannot stick.',
      ],
      callout: { tone: 'warning', text: 'Never skip checking operational constraints. Designing a 2-hour eLearning module for warehouse staff with no dedicated PCs or paid training time guarantees low completion and resentment.' },
    },
    {
      heading: 'Checking readiness before committing',
      paragraphs: [],
      bullets: [
        'Are upcoming system or process changes about to make current training obsolete?',
        'Do frontline managers have the time and skill to coach after training?',
        'Is there a competing initiative (like a peak season or ERP migration) competing for attention?',
        'Are legal, union or works-council rules governing when and how staff can be trained?',
      ],
    },
  ],
  steps: [
    { title: 'Review strategic priorities', detail: 'Check company goals, upcoming product/system changes and headcount plans.' },
    { title: 'Map operational constraints', detail: 'Document shift patterns, device access, languages, locations and budget.' },
    { title: 'Assess transfer climate', detail: 'Interview managers and recent trainees to see if new skills are reinforced on the job.' },
    { title: 'Check competing initiatives', detail: 'Look at the business calendar for peak seasons, audits or system rollouts.' },
    { title: 'Summarise constraints and risks', detail: 'Feed non-negotiable constraints directly into solution design and the TNA report.' },
  ],
  examples: [
    {
      title: 'Uncovering a scheduling and device constraint in retail',
      body: 'A retail chain planned a 4-module desktop eLearning curriculum for 3,000 store associates. Organizational Analysis revealed that stores had only one back-office PC shared by 15 staff, and store managers had zero payroll hours budgeted for off-floor training. The plan shifted to 5-minute mobile micro-drills on store handhelds and 10-minute manager huddles before shifts.',
    },
  ],
  templateIds: ['tpl-tna-report', 'tpl-stakeholder-interview'],
  mistakes: [
    { mistake: 'Assuming every employee has a laptop, quiet space and 60 minutes of uninterrupted time.', fix: 'Verify device access, bandwidth and shift schedules with operations.' },
    { mistake: 'Ignoring an upcoming system or policy change.', fix: 'Check the 6-month roadmap so you do not train people on a process about to be retired.' },
    { mistake: 'Treating manager support as guaranteed.', fix: 'Assess manager capacity and build manager briefing or coaching into the plan.' },
  ],
  bestPractices: [
    'Partner with Operations, IT and HR early to verify real-world constraints.',
    'Document constraints explicitly in the TNA report so stakeholders understand why certain formats are ruled out.',
    'Time launches away from peak operational periods whenever possible.',
  ],
  interviewQuestions: [
    { q: 'What do you look for during an Organizational Analysis?', a: 'I look at four things: strategic alignment (where capability matters most), operational constraints (budget, shift patterns, devices, languages), transfer climate (whether managers and incentives support new behaviour), and timing/competing changes.' },
    { q: 'Give an example of how Organizational Analysis changes a learning design.', a: 'If frontline staff have no dedicated PCs and only 10-minute pre-shift huddles, Organizational Analysis rules out long desktop eLearning and points toward mobile job aids and manager-led micro-practice.' },
  ],
  questions: [
    mc('q-tna-oa-1', 'beginner', C, 'In McGehee and Thayer\'s model, what is the main focus of Organizational Analysis?', ['Writing step-by-step task checklists', 'Testing individual employees\' software skills', 'Examining strategy, culture, resources and constraints across the organisation', 'Selecting quiz question types'], 2, 'Organizational Analysis looks at strategy, culture, resources and systems across the organisation.'),
    tf('q-tna-oa-2', 'beginner', C, 'Organizational Analysis should check whether upcoming system or process changes will affect the training.', true, 'Training people on a process or tool that is about to change wastes budget and credibility.'),
    mc('q-tna-oa-3', 'intermediate', C, 'Which factor is part of the "transfer climate" in an organisation?', ['Font size in the LMS', 'Whether supervisors encourage and allow time to apply new skills on the job', 'The number of slides in a deck', 'The vendor\'s hourly rate'], 1, 'Transfer climate includes supervisor support, peer norms and opportunity to apply skills on the job.'),
    multi('q-tna-oa-4', 'intermediate', C, 'Which THREE constraints are uncovered during Organizational Analysis?', ['Shift patterns and protected learning time', 'Device and bandwidth availability', 'Peak business seasons or competing rollouts', 'The exact Bloom\'s taxonomy verb for objective 3'], [0, 1, 2], 'Shift patterns, devices/bandwidth and competing rollouts are organisational constraints; Bloom\'s verbs belong to design.'),
    match('q-tna-oa-5', 'intermediate', C, 'Match the organisational dimension to its evidence source.', [['Strategic alignment', 'Company OKRs and executive interviews'], ['Systems & infrastructure', 'IT specs and site visits'], ['Transfer climate', 'Manager interviews and past rollout follow-up'], ['Operational capacity', 'Workforce schedules and peak calendar']], 'Each dimension has concrete organisational evidence sources.'),
    fill('q-tna-oa-6', 'beginner', C, 'The degree to which the workplace supports and reinforces applying trained skills on the job is called the ______ climate.', ['transfer'], 'Transfer climate captures whether supervisors, peers and systems support using new skills.'),
    order('q-tna-oa-7', 'intermediate', C, 'Order the steps of an Organizational Analysis.', ['Review strategic priorities and roadmaps', 'Map operational and technology constraints', 'Assess manager support and transfer climate', 'Check competing business initiatives', 'Document constraints and risks for design'], 'Start from strategy, map constraints and climate, check timing, then document risks for design.'),
    dec('q-tna-oa-8', 'decision', 'advanced', C, 'Operations warns that Q4 is peak season with a strict freeze on off-floor training, yet a sponsor wants a 3-hour workshop in November.', 'What is the best recommendation?', ['Run the 3-hour workshop anyway', 'Reschedule the workshop or split critical elements into 5-minute on-the-job huddles until after peak season', 'Cancel all training permanently', 'Make the workshop mandatory at weekends without pay'], 1, 'Respecting operational reality prevents non-compliance and protects stakeholder trust.'),
    tf('q-tna-oa-9', 'intermediate', C, 'If managers tell new hires to "forget training and do it the fast way", more eLearning will usually fix the problem.', false, 'That is a transfer climate and management alignment problem, not a lack of eLearning.'),
    dec('q-tna-oa-10', 'case', 'advanced', C, 'A hospital network wants to roll out a new EHR module, but 40% of night-shift nurses share workstations and have no quiet room for audio.', 'Which design constraint should Organizational Analysis flag?', ['Use high-definition video with narration only', 'Design for shared workstations with silent/captioned modes and short task-based bursts', 'Require nurses to complete training on personal phones at home unpaid', 'Delay the EHR launch by two years'], 1, 'Organizational Analysis translates real workplace constraints directly into viable design requirements.'),
  ],
  caseStudyReferences: ['cs-global-rollout', 'cs-healthcare-onboarding'],
  keyTakeaways: [
    'Organizational Analysis checks strategy, constraints, infrastructure and transfer climate.',
    'Operational reality (devices, shifts, peak seasons) dictates what solutions can actually work.',
    'Supervisor support and incentives often determine whether training transfers to the job.',
  ],
  references: [
    { citation: 'McGehee, W. & Thayer, P. (1961). Training in Business and Industry. Wiley.', kind: 'framework' },
    { citation: 'Baldwin, T. T. & Ford, J. K. (1988). Transfer of training: A review and directions for future research. Personnel Psychology, 41(1), 63–105.', kind: 'framework' },
    { citation: 'Rouiller, J. Z. & Goldstein, I. L. (1993). The relationship between organizational transfer climate and positive transfer of training. Human Resource Development Quarterly, 4(4), 377–390.', kind: 'framework' },
  ],
};
