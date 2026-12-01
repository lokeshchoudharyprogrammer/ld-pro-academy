import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdLearningStrategy: TopicInput = {
  id: 'sd-learning-strategy',
  pathId: 'p4-solution-design',
  title: 'Learning Strategy',
  description: 'Align learning investments, capabilities and delivery models to multi-quarter business priorities instead of reacting ad hoc to requests.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['tna-business-outcomes', 'am-introduction'],
  learningObjectives: [
    'Define what a learning strategy is and how it differs from a single course plan.',
    'Connect capability priorities, build-vs-buy choices, governance and measurement to business strategy.',
    'Avoid common traps such as chasing trendy formats without a business problem.',
  ],
  plainEnglish:
    'A Learning Strategy is the big-picture plan for how an organisation builds the capabilities it needs over the next 6–24 months. Instead of saying yes to random course requests one by one, a learning strategy answers: which skills matter most to the business, how will we build or buy them, what systems and manager support are needed, and how will we know it worked?',
  sections: [
    {
      heading: 'What a Learning Strategy actually covers',
      paragraphs: [
        'A single course solves an immediate gap; a Learning Strategy aligns L&D capacity, budget and platforms with the company\'s multi-quarter direction.',
      ],
      table: [
        ['Pillar', 'Key question', 'Example decision'],
        ['Capability priorities', 'Which 3–5 roles or skills move business OKRs most?', 'Prioritise frontline manager coaching and enterprise sales discovery'],
        ['Build vs Buy vs Curate', 'What must be custom-built vs licensed off-the-shelf?', 'Custom-build proprietary sales/product labs; license generic Excel/Python'],
        ['Delivery & ecosystem', 'How do formal training, job aids, coaching and knowledge bases fit together?', 'Shift from 2-day workshops to blended cohorts + workflow checklists'],
        ['Governance & metrics', 'How are requests intake-filtered and measured?', 'Require TNA/Action Map for large requests; track L3/L4 impact quarterly'],
      ],
    },
    {
      heading: 'Build vs Buy vs Curate',
      paragraphs: [],
      bullets: [
        'Build custom: Proprietary processes, company-specific culture/leadership challenges, high-risk compliance decisions.',
        'Buy / License: Commodity technical or software skills where external content is current and well-produced.',
        'Curate / Reuse: Existing internal docs, recorded SME walkthroughs or trusted external articles—faster and cheaper than building from scratch.',
      ],
      callout: { tone: 'warning', text: 'A technology roadmap ("buy an AI-powered LXP") is NOT a learning strategy. Start from capability gaps and business constraints, then pick the lightest tools that support them.' },
    },
    {
      heading: 'Keeping strategy grounded in reality',
      paragraphs: [
        'A strategy that ignores budget, SME bandwidth, shift schedules and manager capacity is wishful thinking. Build in quarterly review checkpoints so priorities adapt when company strategy shifts.',
      ],
    },
  ],
  steps: [
    { title: 'Map business priorities for the next 12–18 months', detail: 'Interview executives and review company OKRs, product launches and workforce plans.' },
    { title: 'Identify critical capability gaps', detail: 'Separate strategic, enterprise-wide needs from local one-off requests.' },
    { title: 'Decide build vs buy vs curate', detail: 'Reserve custom design hours for proprietary, high-impact capabilities.' },
    { title: 'Define delivery principles and governance', detail: 'Set intake criteria, quality standards and manager-reinforcement expectations.' },
    { title: 'Agree success metrics and quarterly cadence', detail: 'Track capability readiness and business KPIs, not just course hours.' },
  ],
  examples: [
    {
      title: 'Shifting from a course catalogue to a 3-pillar strategy',
      body: 'A mid-size SaaS company had 180 unused eLearning courses and a 6-month backlog of custom requests. A new L&D lead established a 12-month Learning Strategy focused on three pillars: (1) cutting onboarding time-to-productivity, (2) manager coaching capability, and (3) product-launch readiness. Generic soft-skill and software requests moved to an off-the-shelf library, freeing 70% of custom design capacity for high-impact simulations and job aids.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Writing a 50-page vision statement full of buzzwords ("foster a culture of continuous learning") with no trade-offs.', fix: 'Name specific capabilities, what you will stop doing, and how impact will be measured.' },
    { mistake: 'Custom-building commodity topics like basic Excel or time management.', fix: 'License or curate commodity skills and save custom effort for proprietary work.' },
    { mistake: 'Treating a tool purchase as the strategy.', fix: 'Define capability needs and workflows first; select platforms to fit.' },
  ],
  bestPractices: [
    'Good strategy says what you will NOT do just as clearly as what you will do.',
    'Review the strategy quarterly with business sponsors as company priorities evolve.',
    'Anchor every strategic pillar to at least one measurable business outcome.',
  ],
  interviewQuestions: [
    { q: 'What is the difference between a Learning Strategy and a training calendar?', a: 'A training calendar is a schedule of courses. A Learning Strategy aligns multi-quarter capability priorities, build-vs-buy decisions, delivery ecosystem, governance and business impact metrics to the organisation\'s overall strategy.' },
    { q: 'How do you decide what to build custom versus buy off-the-shelf?', a: 'I custom-build where the context is proprietary, high-risk or a competitive differentiator—like internal sales workflows or company-specific leadership dilemmas. I buy or curate commodity skills like standard software tools.' },
  ],
  assignmentId: 'asg-solution-architecture',
  questions: [
    mc('q-sd-ls-1', 'beginner', C, 'What best describes a Learning Strategy?', ['A list of LMS features', 'A multi-quarter plan aligning capability priorities, delivery models, build-vs-buy choices and measurement to business goals', 'A calendar of Friday webinars', 'A single module storyboard'], 1, 'Learning Strategy connects capability building, resource choices and governance to organisational goals.'),
    tf('q-sd-ls-2', 'beginner', C, 'Buying a new learning platform (LMS or LXP) is, by itself, a complete Learning Strategy.', false, 'Tools enable strategy; they do not replace capability priorities, governance or business alignment.'),
    mc('q-sd-ls-3', 'intermediate', C, 'Which topic is the best candidate to BUY or curate off-the-shelf rather than custom-build?', ['Proprietary underwriting rules unique to your bank', 'Standard Python syntax or introductory Excel formulas', 'Your company\'s newly invented internal escalation workflow', 'Your specific product-launch objection handling'], 1, 'Commodity skills are cheaper and faster to license; reserve custom design for proprietary high-impact work.'),
    multi('q-sd-ls-4', 'intermediate', C, 'Which THREE elements belong in a credible Learning Strategy?', ['Top 3–5 business-aligned capability priorities', 'Clear build vs buy vs curate criteria', 'Governance and business-outcome metrics', 'A promise to say yes to every ad-hoc course request'], [0, 1, 2], 'Strategy requires clear priorities, resource criteria and governance—including saying no to low-value requests.'),
    match('q-sd-ls-5', 'intermediate', C, 'Match each sourcing approach to its best use.', [['Custom build', 'Proprietary sales process or company-specific judgement'], ['Buy / License', 'Generic technical or office software skills'], ['Curate / Reuse', 'Existing internal SOPs or recorded SME walkthroughs']], 'Matching sourcing to uniqueness protects custom design capacity.'),
    fill('q-sd-ls-6', 'beginner', C, 'A strong Learning Strategy defines not only what L&D will prioritise, but also what it will ______ doing.', ['stop'], 'Strategy requires explicit trade-offs so capacity goes to high-impact work.'),
    order('q-sd-ls-7', 'intermediate', C, 'Order the steps to create a Learning Strategy.', ['Map 12–18 month business priorities and OKRs', 'Identify critical enterprise capability gaps', 'Set build vs buy vs curate rules', 'Define delivery principles and intake governance', 'Agree outcome metrics and quarterly review cadence'], 'Start with business direction, identify gaps, set sourcing and governance, then lock metrics.'),
    dec('q-sd-ls-8', 'decision', 'advanced', C, 'Your small 3-person L&D team has 40 open requests, mostly generic software skills and two critical onboarding bottlenecks.', 'What strategic move helps most?', ['Hire 10 contractors immediately without a plan', 'License an off-the-shelf library for generic software skills and dedicate your 3-person team to fixing the two onboarding bottlenecks', 'Build custom courses for all 40 in order of arrival', 'Cancel onboarding work'], 1, 'Offloading commodity topics to licensed content frees scarce custom capacity for strategic bottlenecks.'),
    tf('q-sd-ls-9', 'intermediate', C, 'A Learning Strategy should be reviewed periodically as company priorities, products or market conditions shift.', true, 'Quarterly reviews keep L&D aligned with changing business realities.'),
    dec('q-sd-ls-10', 'document-review', 'advanced', C, 'Draft strategy: "Our strategy is to increase total learning hours per employee from 12 to 30 hours per year through gamified microlearning."', 'What is the core flaw?', ['It mentions microlearning', 'It optimises for hours consumed and a trendy format rather than business capability gaps and outcomes', '30 hours is too small', 'It lacks gamification badges'], 1, 'More learning hours is an input/vanity metric, not a business-aligned capability outcome.'),
  ],
  caseStudyReferences: ['cs-org-transformation', 'cs-digital-transformation'],
  keyTakeaways: [
    'Learning Strategy aligns capability priorities, build-vs-buy choices, ecosystem and governance to business OKRs.',
    'Reserve custom design for proprietary, high-impact gaps; buy or curate commodity skills.',
    'Make explicit trade-offs—and never mistake a platform purchase or learning-hours target for strategy.',
  ],
  references: [
    { citation: 'Rumelt, R. (2011). Good Strategy Bad Strategy. Crown Business.', kind: 'book' },
    { citation: 'Lancaster, A. (2019). Driving Performance Through Learning. Kogan Page.', kind: 'book' },
  ],
};
