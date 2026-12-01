import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'business-analysis' as const;

export const prioritizing: TopicInput = {
  id: 'tna-prioritizing',
  pathId: 'p2-tna',
  title: 'Prioritizing Training Needs',
  description: 'Decide which gaps to tackle first when everything feels urgent—using business impact, risk, trainability and effort.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-performance-gap', 'tna-report'],
  learningObjectives: [
    'Score and rank competing training needs using transparent business criteria.',
    'Distinguish non-negotiable compliance/safety priorities from discretionary capability requests.',
    'Sequence quick wins alongside longer strategic programmes.',
  ],
  plainEnglish:
    'Every L&D team has more requests than hours. When three VPs all say their request is "number one priority", you need a fair, transparent way to rank them. Prioritising training needs means scoring each need on business impact, risk if ignored, whether training will actually fix it, and effort—so leaders see *why* X comes before Y.',
  sections: [
    {
      heading: 'A practical 4-criterion prioritisation rubric',
      paragraphs: [
        'Instead of deciding by who shouts loudest, score each validated need against four clear criteria:',
      ],
      table: [
        ['Criterion', 'Key question', 'High-priority signal'],
        ['1. Business impact', 'How much revenue, cost, quality or customer value is at stake?', 'Large, measurable gap tied to top company OKRs'],
        ['2. Risk & urgency', 'Are there safety, legal or regulatory consequences if delayed?', 'Safety hazard, audit deadline or legal mandate'],
        ['3. Trainability (Fit)', 'How much of the gap is actually caused by knowledge/skill vs system barriers?', 'Clear skill/knowledge gap (not blocked by broken tools)'],
        ['4. Effort & readiness', 'How fast can we ship, and are SMEs/systems ready?', 'Stable process, SMEs available, high ROI per design hour'],
      ],
      callout: { tone: 'tip', text: 'Watch out for "low-trainability, high-impact" items: if a problem is huge but caused by broken software, training is NOT the priority—escalate the software fix first.' },
    },
    {
      heading: 'Balancing the portfolio: quick wins vs strategic bets',
      paragraphs: [],
      bullets: [
        'Must-dos (Safety / Legal): Non-negotiable deadlines—keep them lean and effective.',
        'Quick wins (High impact, Low effort): e.g. a 1-page job aid or 20-minute targeted drill that cuts errors immediately.',
        'Strategic bets (High impact, Higher effort): e.g. redesigned role onboarding or manager coaching programme.',
        'Deprioritised / Deferred: Low business impact or unstable processes about to change.',
      ],
    },
    {
      heading: 'Communicating trade-offs transparently',
      paragraphs: [
        'When capacity is fixed, saying yes to a low-value workshop means saying no to a high-impact fix. Put all scored requests on a single roadmap view so sponsors can see capacity limits and align on what ships first, what waits, and why.',
      ],
    },
  ],
  steps: [
    { title: 'Filter out non-training requests first', detail: 'Route pure tool, policy or staffing issues to their operational owners.' },
    { title: 'Score remaining needs on Impact, Risk, Fit and Effort', detail: 'Use a simple 1–5 scale with plain definitions.' },
    { title: 'Plot on an Impact vs Effort (or Risk) grid', detail: 'Spot quick wins, must-dos and low-value requests visually.' },
    { title: 'Check dependencies and operational calendar', detail: 'Avoid launching during peak seasons or before system changes.' },
    { title: 'Review and agree the roadmap with sponsors', detail: 'Share what is in, what is next, and what is parked—with reasons.' },
  ],
  examples: [
    {
      title: 'Ranking 5 competing requests in Q3',
      body: 'An L&D team received 5 urgent requests: (1) safety lockout refresher before an OSHA audit, (2) a new CRM rollout training, (3) "executive presence" for all staff, (4) refund-error reduction for support, and (5) a tool-tips guide for a legacy app retiring in 4 months. Scoring on Risk, Impact, Trainability and Readiness put #1 (audit deadline) and #4 (quick win job aid + drill saving $25k/month) at the top, scheduled #2 after CRM UAT stabilised, and parked #3 and #5.',
    },
  ],
  templateIds: ['tpl-tna-report'],
  mistakes: [
    { mistake: 'Prioritising by whoever is loudest or most senior ("HIPPO" — highest-paid person\'s opinion).', fix: 'Use transparent scoring criteria agreed with leadership.' },
    { mistake: 'Building training for a system or process that is about to be replaced.', fix: 'Check the product/IT roadmap before committing design hours.' },
    { mistake: 'Saying yes to everything and delivering everything late or poorly.', fix: 'Show capacity limits clearly and ask sponsors to trade off.' },
  ],
  bestPractices: [
    'Never rank a need before checking whether training can actually solve it.',
    'Always pair a "no / not now" with a clear reason and an alternative (such as a quick job aid or deferring until after a system update).',
    'Re-score quarterly as business priorities shift.',
  ],
  interviewQuestions: [
    { q: 'How do you handle three VPs who all insist their training request is top priority?', a: 'I evaluate each request against transparent criteria: business impact, regulatory/safety risk, whether the cause is actually trainable, and effort/readiness. Then I put the scored options on one page so leadership can see the trade-offs and agree on the sequence together.' },
    { q: 'When should a high-impact problem still be deprioritised for L&D?', a: 'When the root cause is non-training—like a broken tool or misaligned KPI—or when the underlying process is about to change. In those cases, building training first wastes budget.' },
  ],
  questions: [
    mc('q-tna-pr-1', 'beginner', C, 'Which criterion checks whether training can actually fix the problem before you prioritise it?', ['Sponsor seniority', 'Trainability / Fit (knowledge or skill cause vs system barrier)', 'Slide count', 'LMS licence type'], 1, 'High-impact problems caused by broken tools or incentives have low trainability and should not be solved with a course.'),
    multi('q-tna-pr-2', 'intermediate', C, 'Which THREE criteria belong in a sound training prioritisation rubric?', ['Measurable business impact', 'Safety, legal or regulatory risk', 'Effort and operational readiness', 'Which requester emailed the most times'], [0, 1, 2], 'Impact, risk and effort/readiness provide an objective basis for ranking.'),
    tf('q-tna-pr-3', 'beginner', C, 'A request to train staff on a software tool that is being retired in 6 weeks should usually be deprioritised.', true, 'Investing design hours in a retiring tool yields minimal return unless there is an acute safety/compliance risk.'),
    match('q-tna-pr-4', 'intermediate', C, 'Match each portfolio category to its example.', [['Must-do (Risk/Compliance)', 'Mandatory safety procedure before an external audit'], ['Quick win', 'One-page job aid cutting a costly daily error immediately'], ['Strategic bet', 'Redesigned 90-day onboarding for a core revenue role'], ['Park / Defer', 'Nice-to-have workshop with no clear business metric']], 'Balancing must-dos, quick wins and strategic bets keeps L&D credible and effective.'),
    fill('q-tna-pr-5', 'beginner', C, 'Prioritising projects based on the Highest-Paid Person\'s Opinion rather than evidence is nicknamed ______.', ['HIPPO'], 'Objective scoring criteria counter HIPPO decision-making.'),
    order('q-tna-pr-6', 'intermediate', C, 'Order the steps for prioritising training needs.', ['Filter out pure non-training issues to operational owners', 'Score remaining needs on Impact, Risk, Fit and Effort', 'Plot on an Impact vs Effort grid', 'Check dependencies and business calendar', 'Align roadmap and trade-offs with sponsors'], 'Filter non-training issues first, score, plot, check timing, then align with sponsors.'),
    dec('q-tna-pr-7', 'decision', 'advanced', C, 'You have capacity for one project this month: (A) a 1-page job aid + 15-min drill that fixes a $30k/month billing error, or (B) a 2-day soft-skills workshop requested by a friendly manager with no metric.', 'Which should you prioritise first?', ['Project B to keep the friendly manager happy', 'Project A, because it has high measurable business impact and low effort', 'Split time and finish neither', 'Run a 6-month survey first'], 1, 'Project A is a high-impact quick win with clear financial value.'),
    tf('q-tna-pr-8', 'intermediate', C, 'When saying "not now" to a stakeholder request, you should simply send a one-line rejection email.', false, 'Explain the scoring rationale, show what IS prioritised, and offer a lightweight alternative or future slot.'),
    mc('q-tna-pr-9', 'intermediate', C, 'Why should you check the IT and operations calendar before locking training priorities?', ['To see when holidays are', 'To avoid launching training right before a system change or during a peak operational freeze', 'To pick lunch menus', 'To count total employees'], 1, 'Dependencies and peak freezes determine whether a solution can actually land.'),
    dec('q-tna-pr-10', 'case', 'advanced', C, 'A safety audit found an urgent compliance gap (fine risk in 30 days), while a sales VP wants a 6-week leadership programme launched next week.', 'How should you sequence them?', ['Start the 6-week leadership programme first because sales brings revenue', 'Prioritise the lean compliance fix to meet the 30-day audit deadline, then start the leadership programme discovery', 'Cancel the compliance fix', 'Promise both at full speed with zero extra resources'], 1, 'Imminent legal/safety risk takes immediate priority; keep it lean so the strategic programme can follow cleanly.'),
  ],
  caseStudyReferences: ['cs-digital-transformation', 'cs-banking-compliance'],
  keyTakeaways: [
    'Score competing requests on Business Impact, Risk, Trainability and Effort/Readiness.',
    'Filter out non-training issues and retiring processes before committing design hours.',
    'Use transparent trade-offs so sponsors see why priorities are sequenced the way they are.',
  ],
  references: [
    { citation: 'Robinson, D. G. et al. (2015). Performance Consulting (3rd ed.). Berrett-Koehler.', kind: 'framework' },
    { citation: 'Phillips, J. J. & Phillips, P. P. (2016). Handbook of Training Evaluation and Measurement Methods (4th ed.). Routledge.', kind: 'book' },
  ],
};
