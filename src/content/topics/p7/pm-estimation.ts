import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'project-management' as const;

export const pmEstimation: TopicInput = {
  id: 'pm-estimation',
  pathId: 'p7-project-management',
  title: 'Project Estimation',
  description: 'Estimating the time, effort and cost of learning projects with transparent assumptions and appropriate ranges.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['doc-idd'],
  learningObjectives: [
    'Break a learning project into estimable work packages.',
    'Use ratios, three-point estimates and historical data, and state assumptions.',
    'Present an estimate as a range with risks, not a single number.',
  ],
  plainEnglish:
    'An estimate is an informed prediction, not a promise. To estimate a learning project, break it into pieces, estimate each from experience and data, add time for reviews and change, and say what you assumed. Showing a range and the assumptions keeps trust when reality differs.',
  sections: [
    {
      heading: 'Break down the work',
      paragraphs: [
        'Use a work breakdown structure: analysis, design, development, review cycles, media, translation, testing, pilot, deployment, evaluation and project management. Smaller pieces are easier to estimate and expose forgotten tasks, especially reviews and stakeholder waiting time.',
      ],
    },
    {
      heading: 'Estimation techniques',
      table: [
        ['Technique', 'How it works', 'Caution'],
        ['Ratio (hours of development per finished hour)', 'Multiply seat time by a development ratio from past projects', 'Industry ratios vary widely; calibrate to your team'],
        ['Three-point (optimistic, likely, pessimistic)', 'Estimate = (O + 4L + P) / 6 (PERT)', 'Needs honest pessimistic values'],
        ['Analogous', 'Compare to a similar finished project', 'Differences in context matter'],
        ['Bottom-up', 'Sum estimates of work packages', 'Can miss integration and waiting'],
      ],
      paragraphs: ['Published ratios, such as those from Chapman Alliance or the Association for Talent Development, are a starting point only. Use them as ranges and compare with your own history.'],
    },
    {
      heading: 'What commonly breaks estimates',
      bullets: [
        'SME availability and slow review cycles.',
        'Unclear or changing scope.',
        'Late-found complexity: legacy content, accessibility, translation, system integration.',
        'Parallel projects sharing the same people.',
      ],
      paragraphs: [],
      callout: { tone: 'warning', text: 'Review and approval time often exceeds production time. Estimate elapsed calendar time separately from effort hours.' },
    },
    {
      heading: 'Presenting the estimate',
      paragraphs: [
        'Give a range or a most-likely value with a contingency, list assumptions (for example "two review rounds, SME feedback within 3 working days"), and name the biggest risks. Offer options that trade scope, time and cost.',
      ],
    },
  ],
  steps: [
    { title: 'Clarify scope and quality bar', detail: 'Use the approved IDD or outline.' },
    { title: 'Build a work breakdown', detail: 'Include reviews, testing and project management.' },
    { title: 'Estimate each package', detail: 'Use history, ratios or three-point estimates.' },
    { title: 'Add contingency', detail: 'Based on risk and uncertainty.' },
    { title: 'Convert effort to calendar time', detail: 'Account for availability and review waits.' },
    { title: 'Document assumptions and options', detail: 'Share ranges and trade-offs.' },
  ],
  examples: [
    {
      title: 'Three-point estimate',
      body: 'Storyboarding for four modules: optimistic 20 days, most likely 30, pessimistic 50. PERT estimate = (20 + 4×30 + 50)/6 = 31.7 days. The team states the assumption of two SME review rounds and flags that a third round would add about 6 days.',
    },
  ],
  templateIds: ['tpl-project-plan', 'tpl-risk-register'],
  mistakes: [
    { mistake: 'Giving a single number with no assumptions.', fix: 'Provide a range and list assumptions.' },
    { mistake: 'Forgetting review and approval waits.', fix: 'Estimate calendar time and effort separately.' },
    { mistake: 'Using generic ratios without calibration.', fix: 'Compare with your own history.' },
  ],
  bestPractices: [
    'Keep a log of estimates versus actuals.',
    'Estimate with the people who will do the work.',
    'Offer scope options when the date is fixed.',
    'Re-estimate at milestones.',
  ],
  interviewQuestions: [
    { q: 'How do you estimate a new eLearning project?', a: 'I break it into work packages, estimate with historical data and three-point estimates, add contingency for risk, convert effort to calendar time including SME review waits, and present a range with explicit assumptions and options.' },
    { q: 'What do you do when the sponsor wants it in half the time?', a: 'I show what the estimate assumes and offer trade-offs: reduce scope, use existing content, accept fewer review rounds or add resources, with the risk of each. I do not silently compress.' },
  ],
  assignmentId: 'asg-timeline',
  questions: [
    mc('q-pm1-1', 'beginner', C, 'Why present an estimate as a range?', ['It looks more complex', 'It reflects uncertainty and builds trust', 'It is required', 'It saves time'], 1, 'Estimates are predictions with uncertainty.'),
    fill('q-pm1-2', 'intermediate', C, 'PERT estimate with O=10, L=16, P=40 is ______ days.', ['19', '19.0'], '(10 + 4×16 + 40)/6 = 114/6 = 19.'),
    mc('q-pm1-3', 'intermediate', C, 'Optimistic 6, likely 12, pessimistic 30. PERT estimate?', ['12', '14', '16', '18'], 1, '(6 + 48 + 30)/6 = 84/6 = 14.'),
    tf('q-pm1-4', 'beginner', C, 'Review and approval waits can exceed production time.', true, 'Estimate calendar time separately.'),
    order('q-pm1-5', 'intermediate', C, 'Order the estimation steps.', ['Clarify scope', 'Build a work breakdown', 'Estimate packages', 'Add contingency', 'Document assumptions'], 'Scope is clarified first; documenting assumptions last makes the estimate transparent.'),
    multi('q-pm1-6', 'intermediate', C, 'Which TWO commonly break estimates?', ['Slow SME reviews', 'Changing scope', 'Good weather', 'A clear baseline'], [0, 1], 'Unclear scope and review delays are common.'),
    mc('q-pm1-7', 'advanced', C, 'Published development ratios should be…', ['Used as exact', 'Used as a starting range and calibrated with your history', 'Ignored', 'Doubled'], 1, 'Calibrate published ratios against your own history of estimates versus actuals.'),
    match('q-pm1-8', 'intermediate', C, 'Match technique to description.', [['Bottom-up', 'Sum of work packages'], ['Analogous', 'Compare to a similar project'], ['Three-point', 'Optimistic, likely, pessimistic'], ['Ratio', 'Hours per finished hour']], 'Know the techniques.'),
    dec('q-pm1-9', 'decision', 'advanced', C, 'The sponsor wants delivery in half the estimated time.', 'Best response?', ['Say yes', 'Offer options trading scope, resources or risk', 'Quietly cut quality', 'Stop work'], 1, 'Be transparent about trade-offs.'),
    dec('q-pm1-10', 'case', 'advanced', C, 'A project has three SMEs who each take about a week to review, sequentially.', 'How should you plan?', ['Assume 1 day', 'Include sequential waits in calendar time or run reviews in parallel', 'Ignore', 'Skip reviews'], 1, 'Elapsed time matters.'),
    tf('q-pm1-11', 'intermediate', C, 'Keeping a log of estimates versus actuals improves future estimates.', true, 'Historical data calibrates.'),
    mc('q-pm1-12', 'advanced', C, 'Which best states an assumption?', ['The project will go well', 'Two review rounds with SME feedback within 3 working days', 'We will try hard', 'No risks exist'], 1, 'Assumptions are specific and testable.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Estimate by breaking work down and using data.',
    'Show ranges, assumptions and options.',
    'Separate effort from elapsed time.',
  ],
  references: [
    { citation: 'PMI. A Guide to the Project Management Body of Knowledge (PMBOK Guide).', kind: 'standard' },
    { citation: 'Malcolm, D. et al. (1959). Application of a technique for research and development program evaluation (PERT).', kind: 'framework' },
  ],
};
