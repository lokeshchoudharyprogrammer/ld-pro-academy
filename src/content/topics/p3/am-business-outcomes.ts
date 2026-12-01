import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amBusinessOutcomes: TopicInput = {
  id: 'am-business-outcomes',
  pathId: 'p3-action-mapping',
  title: 'Identifying Measurable Business Outcomes',
  description: 'Sharpen broad business goals into concrete, trackable outcomes with a baseline, target, metric and deadline.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-business-goals'],
  learningObjectives: [
    'Turn a broad business goal into a measurable outcome with baseline, target and timeframe.',
    'Choose realistic leading and lagging indicators that the organisation can actually measure.',
    'Spot unmeasurable or vanity metrics before committing to them.',
  ],
  plainEnglish:
    'Saying "improve customer service" points in a direction, not a destination. Identifying measurable business outcomes means pinning down the exact number you are starting from, where it needs to land, by when, and how it is tracked. That way, everyone knows whether the solution actually worked.',
  sections: [
    {
      heading: 'What makes a business outcome measurable',
      paragraphs: [
        'Cathy Moore stresses that a map goal must be measurable, otherwise you cannot tell whether your training—or your non-training fixes—succeeded.',
      ],
      table: [
        ['Component', 'Question', 'Example'],
        ['Metric', 'What exact count, rate, time or currency moves?', 'First-contact resolution (FCR) rate'],
        ['Baseline', 'Where is it right now?', '64% across Tier 1 support'],
        ['Target', 'Where does it need to reach?', '78% (a +14 percentage-point lift)'],
        ['Timeframe', 'By when should the change be visible?', 'Within 90 days of rollout'],
      ],
    },
    {
      heading: 'Leading vs Lagging outcomes',
      paragraphs: [
        'Some business outcomes (like annual customer churn or major safety incidents) take months to move. Pair lagging outcomes with faster leading indicators so you get early feedback without waiting a year.',
      ],
      bullets: [
        'Lagging outcome: Annual enterprise renewal rate rises from 82% to 88%.',
        'Leading indicator: QBR decks include a quantified value summary on >= 85% of accounts within 30 days.',
        'Watch out for vanity metrics: "LMS logins", "video views" or "smile-sheet 4.7/5" do not prove business impact.',
      ],
      callout: { tone: 'warning', text: 'Never invent a brand-new survey just to measure a business outcome if an operational metric (QA score, ticket reopen rate, rework hours) already exists.' },
    },
    {
      heading: 'What if no baseline exists?',
      paragraphs: [
        'If the stakeholder has no baseline number, do not guess. Either pull a 2-week sample (e.g. audit 30 recent tickets or calls) or build baseline capture into the first two weeks before rollout.',
      ],
    },
  ],
  steps: [
    { title: 'Check what the business already measures', detail: 'Review existing Ops, Sales, QA or Safety dashboards with the sponsor.' },
    { title: 'Establish the current baseline', detail: 'Use 3 months of historical data—or run a quick 30-case sample if none exists.' },
    { title: 'Set a realistic, meaningful target', detail: 'Agree what shift is worth the investment and realistic given other constraints.' },
    { title: 'Add a timeframe and data owner', detail: 'Specify when the metric will be checked and who owns the report.' },
    { title: 'Pair with a leading indicator if needed', detail: 'Add a 30-day early signal when the main KPI moves slowly.' },
  ],
  examples: [
    {
      title: 'Sampling 40 tickets when no baseline existed',
      body: 'An HR operations team wanted to "reduce payroll errors" but had no error-rate dashboard—only anecdotes. Before designing anything, the instructional designer and an HR lead audited 40 recent payroll adjustments and found 22% had missing tax-code verification. That gave a concrete baseline (22% error rate) and a clear target (< 5% within 60 days of launching a checklist and 15-minute practice).',
    },
  ],
  templateIds: ['tpl-action-map', 'tpl-evaluation-plan'],
  mistakes: [
    { mistake: 'Using "improve by X%" without stating the starting baseline.', fix: 'Always record the current baseline alongside the target.' },
    { mistake: 'Committing to a metric nobody in the company actually tracks or has time to pull.', fix: 'Use existing operational reports or a lightweight, repeatable audit.' },
    { mistake: 'Mistaking quiz scores for business outcomes.', fix: 'Quiz scores measure recall in training, not results on the job.' },
  ],
  bestPractices: [
    'Use absolute numbers or rates with denominators (e.g. "14% to 6%") so changes are unambiguous.',
    'Confirm with the sponsor *how* the metric will be pulled at 30, 60 and 90 days.',
    'Document any external factors (seasonality, pricing changes) that could also affect the metric.',
  ],
  interviewQuestions: [
    { q: 'How do you make a vague business goal measurable in Action Mapping?', a: 'I anchor it to four things: an existing operational metric, its current baseline, a realistic target, and a timeframe. If no baseline exists, I propose a quick sample audit—like reviewing 30–40 recent cases—so we have a real starting point.' },
    { q: 'What do you do when the main business KPI takes 6–12 months to move?', a: 'I keep the long-term KPI as the lagging business outcome, and pair it with a leading indicator we can observe in 30 days—such as QA rubric scores or error rates on sampled work.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    mc('q-am-bo-1', 'beginner', C, 'Which four elements turn a broad goal into a measurable business outcome?', ['Topic, slides, trainer, quiz', 'Metric, baseline, target, timeframe', 'LMS, SCORM, duration, budget', 'Objective, verb, noun, rubric'], 1, 'A measurable outcome specifies the metric, starting baseline, target and timeframe.'),
    tf('q-am-bo-2', 'beginner', C, 'If a company has no existing dashboard for an error rate, you must skip measuring outcomes altogether.', false, 'You can establish a baseline quickly by auditing a small representative sample (e.g. 30–40 recent cases).'),
    mc('q-am-bo-3', 'intermediate', C, 'Which is the best example of a measurable business outcome?', ['"Improve sales effectiveness"', '"Increase average deal size from $18k to $23k within two quarters"', '"85% of reps pass the product quiz"', '"Deliver 3 workshops in Q2"'], 1, 'It states a concrete business metric, baseline ($18k), target ($23k) and timeframe (two quarters).'),
    multi('q-am-bo-4', 'intermediate', C, 'Which THREE are vanity metrics that fail to prove business impact?', ['Total LMS logins', 'Course completion percentage', 'Learner satisfaction ("smile sheet") score', 'Reduction in customer refund errors'], [0, 1, 2], 'Logins, completions and satisfaction do not prove on-the-job behaviour or business results changed.'),
    match('q-am-bo-5', 'intermediate', C, 'Match each indicator type to its example.', [['Lagging business outcome', 'Annual customer churn drops from 14% to 10%'], ['Leading indicator', 'Audited onboarding calls hit >= 90% checklist adherence at 30 days'], ['Vanity metric', '96% of staff clicked through the eLearning module']], 'Leading indicators give early signals; lagging outcomes confirm business impact; vanity metrics only track activity.'),
    fill('q-am-bo-6', 'beginner', C, 'A fast, early-signal metric used when the main business KPI takes months to move is called a ______ indicator.', ['leading'], 'Leading indicators let you spot progress in weeks rather than waiting a year.'),
    order('q-am-bo-7', 'intermediate', C, 'Order the steps to define a measurable business outcome.', ['Check existing operational dashboards', 'Capture or sample the current baseline', 'Agree on a realistic target and timeframe', 'Pair with a leading indicator if the KPI moves slowly', 'Assign a data owner for post-launch tracking'], 'Start with existing data, lock the baseline, set target/timeframe, add leading signals if needed, and assign ownership.'),
    dec('q-am-bo-8', 'decision', 'advanced', C, 'A VP wants to measure success of a new-hire programme solely by "90% of hires rate the training 4.5/5".', 'What should you propose?', ['Accept 4.5/5 as the only goal', 'Keep 4.5/5 as a basic feedback check, and add a real outcome such as cutting time-to-full-productivity from 90 days to 65 days', 'Replace 4.5/5 with a 50-question trivia exam', 'Refuse to collect learner feedback'], 1, 'Pair learner feedback with an actual operational outcome like time-to-productivity.'),
    tf('q-am-bo-9', 'intermediate', C, 'Checking who will pull the post-launch metric data should happen during Action Mapping, not after launch.', true, 'Agreeing on the data owner upfront prevents the metric from being abandoned after launch.'),
    dec('q-am-bo-10', 'document-review', 'advanced', C, 'Draft outcome: "Reduce customer complaints by 30%."', 'What critical detail is missing?', ['The trainer\'s biography', 'The current baseline, exact complaint definition/source, and timeframe', 'The number of role-plays', 'The LMS vendor name'], 1, 'Without a baseline, clear definition and timeframe, "30%" cannot be verified or tracked.'),
  ],
  caseStudyReferences: ['cs-call-center-quality', 'cs-sales-enablement'],
  keyTakeaways: [
    'Every business outcome needs a metric, baseline, target and timeframe.',
    'Use existing operational data—or a quick 30–40 case sample—rather than inventing vanity metrics.',
    'Pair slow-moving lagging KPIs with 30-day leading indicators and a named data owner.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
    { citation: 'Kirkpatrick, J. D. & Kirkpatrick, W. K. (2016). Kirkpatrick\'s Four Levels of Training Evaluation. ATD Press.', kind: 'framework' },
  ],
};
