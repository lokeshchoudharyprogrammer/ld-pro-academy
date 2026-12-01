import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'business-analysis' as const;

export const businessOutcomes: TopicInput = {
  id: 'tna-business-outcomes',
  pathId: 'p2-tna',
  title: 'Defining Business Outcomes',
  description: 'Translate TNA findings into sharp, measurable business and behaviour outcomes that guide design and prove impact later.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-business-needs', 'tna-performance-gap'],
  learningObjectives: [
    'Write measurable business outcome statements with baseline, target, metric and timeframe.',
    'Link business outcomes (Level 4) to the on-the-job behaviours (Level 3) that drive them.',
    'Distinguish activity outputs (completions, hours) from real business outcomes.',
  ],
  plainEnglish:
    'At the end of a TNA, before anyone opens an authoring tool, you lock down what success looks like. "Train 500 reps" is an activity output—it tells you nothing about whether anything improved. A Business Outcome says: "Reduce average onboarding time-to-first-sale from 65 days to 45 days within two quarters of launch." That single sentence guides design and makes evaluation possible.',
  sections: [
    {
      heading: 'Outputs vs Behaviours vs Business Outcomes',
      paragraphs: [
        'Borrowing from Kirkpatrick\'s evaluation levels (and Cathy Moore\'s Action Mapping), a TNA finishes by chaining three things together:',
      ],
      table: [
        ['Level', 'What it measures', 'Example'],
        ['Activity output (Not an outcome)', 'Volume of training delivered', '"95% of 400 agents completed the 45-minute module"'],
        ['Behaviour outcome (Kirkpatrick L3)', 'What people do differently on the job', '"Agents verify customer root cause before offering a credit on >= 85% of audited calls"'],
        ['Business outcome (Kirkpatrick L4)', 'Organisational result that moves', '"Reduce repeat-call rate from 24% to 16% within 90 days of rollout"'],
      ],
      callout: { tone: 'framework', text: 'A strong TNA defines both the Business Outcome (L4) and the critical Behaviours (L3) before solution design begins—not after the course is finished.' },
    },
    {
      heading: 'The 4-part Business Outcome formula',
      paragraphs: [
        'Every business outcome statement should specify four concrete elements:',
      ],
      bullets: [
        '1. Direction & metric: What exact operational, financial, customer or risk metric will move?',
        '2. Baseline: Where is that metric today?',
        '3. Target: Where does it need to be?',
        '4. Timeframe & scope: By when, and for which group?',
      ],
    },
    {
      heading: 'Agreeing attribution and confounding factors',
      paragraphs: [
        'Training rarely acts in a vacuum—pricing changes, staffing or software updates also move business metrics. During outcome definition, agree with the sponsor on what *other* initiatives are happening and how you will check behaviour change (Level 3) alongside the business KPI (Level 4).',
      ],
    },
  ],
  steps: [
    { title: 'Pick the primary business KPI from TNA', detail: 'Choose 1–2 existing operational or financial metrics—avoid inventing vanity metrics.' },
    { title: 'Lock in the current baseline', detail: 'Pull at least 3 months of pre-launch data so normal noise is visible.' },
    { title: 'Set a realistic target and timeframe', detail: 'Agree with the sponsor what improvement is meaningful and achievable.' },
    { title: 'Link to 2–4 observable job behaviours', detail: 'Define the specific on-the-job actions that will drive that KPI.' },
    { title: 'Document data owner and review date', detail: 'Name who pulls the 30/60/90-day post-launch data.' },
  ],
  examples: [
    {
      title: 'From vague goal to sharp outcome chain',
      body: 'Vague goal: "Improve warehouse safety." Sharpened Business Outcome: "Reduce recordable hand-injury incidents in Fulfilment Centers A and B from 14 per quarter to <= 6 per quarter within 6 months." Linked Behaviour Outcomes: "Operators wear cut-resistant gloves and use the safety-latch cutter on >= 95% of floor spot-checks." Every later design choice—short floor huddles, glove dispensers at stations, supervisor spot-checks—flowed directly from those two sentences.',
    },
  ],
  templateIds: ['tpl-tna-report', 'tpl-evaluation-plan'],
  mistakes: [
    { mistake: 'Treating "90% course completion" or "4.5/5 satisfaction" as a business outcome.', fix: 'Define operational, customer, financial or risk outcomes alongside behaviour targets.' },
    { mistake: 'Setting an arbitrary target ("improve by 50%") without checking the baseline.', fix: 'Pull historical baseline data first so targets are grounded in reality.' },
    { mistake: 'Waiting until after launch to decide how to measure success.', fix: 'Lock the baseline, target and data owner at the end of the TNA.' },
  ],
  bestPractices: [
    'Use metrics the business already tracks in weekly or monthly dashboards.',
    'Pair every Business Outcome (L4) with Leading Behaviour Indicators (L3) so you spot progress early.',
    'Note external factors (seasonality, staffing, tool changes) up front so post-launch evaluation is credible.',
  ],
  interviewQuestions: [
    { q: 'How do you define business outcomes at the end of a TNA?', a: 'I use existing business KPIs and write a 4-part statement: metric, current baseline, target, and timeframe/scope. Then I link that business outcome to the 2–4 observable on-the-job behaviours that drive it, and agree on who will pull the post-launch data.' },
    { q: 'What is the difference between a training output and a business outcome?', a: 'An output counts training activity—like hours delivered or 95% completion. A business outcome measures the organisational result—like lower defect rates, faster onboarding time-to-productivity, or higher retention.' },
  ],
  questions: [
    mc('q-tna-bo-1', 'beginner', C, 'Which of the following is a true Business Outcome rather than a training output?', ['"98% of staff completed the 30-minute module"', '"Average learner satisfaction was 4.6 out of 5"', '"Reduce invoice processing errors from 8% to under 2% within 90 days"', '"Delivered 12 instructor-led workshops"'], 2, 'Reducing invoice errors from 8% to under 2% within 90 days is a measurable organisational result.'),
    tf('q-tna-bo-2', 'beginner', C, 'Course completion rate is a reliable measure of business outcome.', false, 'Completion is an activity output; it shows people clicked through, not that job performance or business results improved.'),
    multi('q-tna-bo-3', 'intermediate', C, 'Which FOUR elements belong in a complete Business Outcome statement?', ['Specific metric', 'Current baseline', 'Target value', 'Timeframe and scope'], [0, 1, 2, 3], 'Metric, baseline, target and timeframe/scope make the outcome measurable and testable.'),
    match('q-tna-bo-4', 'intermediate', C, 'Match each statement to its level.', [['95% of reps finished the course', 'Activity output'], ['Reps ask 3 discovery questions on >= 80% of calls', 'Behaviour outcome (Level 3)'], ['Qualified pipeline conversion rises from 18% to 25% in Q3', 'Business outcome (Level 4)']], 'Distinguishing outputs, behaviours and business outcomes keeps evaluation honest.'),
    fill('q-tna-bo-5', 'beginner', C, 'Before setting a realistic target for a business outcome, you must first establish the current ______.', ['baseline'], 'Without a baseline, you cannot tell whether a target is ambitious or already achieved.'),
    order('q-tna-bo-6', 'intermediate', C, 'Order the steps for defining Business Outcomes at the end of a TNA.', ['Select 1–2 existing business KPIs tied to the gap', 'Pull historical baseline data', 'Agree on a realistic target and timeframe', 'Link to 2–4 observable job behaviours', 'Name the data owner and post-launch review date'], 'Pick existing KPIs, lock the baseline, set target/timeframe, link behaviours, then assign data ownership.'),
    dec('q-tna-bo-7', 'decision', 'advanced', C, 'A sponsor says: "Just measure success by whether 90% of managers finish the course."', 'How should you respond?', ['Agree—90% completion is easy to hit', 'Confirm you will track completion as a launch check, and propose pairing it with one existing business metric (e.g. 90-day new-hire retention) plus one behaviour check', 'Refuse to track completion', 'Ask for a 10-page essay from every manager'], 1, 'Keep completion as a hygiene metric while anchoring real success to behaviour and business results.'),
    tf('q-tna-bo-8', 'intermediate', C, 'Defining business outcomes at the end of TNA makes it much easier to design focused practice activities in the next phase.', true, 'Clear business and behaviour outcomes tell designers exactly what learners must be able to do.'),
    mc('q-tna-bo-9', 'intermediate', C, 'Why should you note seasonality or concurrent system changes when defining a business outcome?', ['To make the report longer', 'So post-launch evaluation accounts for confounding factors that also move the KPI', 'To avoid setting any target', 'Because LMS platforms require it'], 1, 'Acknowledging confounding factors upfront makes post-launch impact claims credible to executives.'),
    dec('q-tna-bo-10', 'document-review', 'advanced', C, 'Draft outcome: "Improve customer satisfaction significantly after the training."', 'What is missing from this outcome statement?', ['The colour of the slide deck', 'The exact metric (e.g. CSAT), current baseline, numeric target and timeframe', 'The trainer\'s name', 'The number of quiz questions'], 1, '"Significantly" is vague; specify the metric, baseline, numeric target and timeframe.'),
  ],
  caseStudyReferences: ['cs-sales-enablement', 'cs-call-center-quality'],
  keyTakeaways: [
    'Separate activity outputs (completions) from behaviour outcomes (L3) and business outcomes (L4).',
    'Every business outcome needs a metric, baseline, target and timeframe.',
    'Lock in outcomes, linked behaviours and data owners before solution design starts.',
  ],
  references: [
    { citation: 'Kirkpatrick, J. D. & Kirkpatrick, W. K. (2016). Kirkpatrick\'s Four Levels of Training Evaluation. ATD Press.', kind: 'framework' },
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
  ],
};
