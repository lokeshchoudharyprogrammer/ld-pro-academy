import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'evaluation' as const;

export const evRoi: TopicInput = {
  id: 'ev-roi',
  pathId: 'p10-evaluation',
  title: 'Phillips ROI Methodology & ROI Calculation',
  description: 'Isolating the effect of a programme, converting results to money and calculating benefit–cost ratio and ROI credibly.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 35,
  prerequisites: ['ev-kirkpatrick'],
  learningObjectives: [
    'Calculate benefit–cost ratio (BCR) and ROI percentage from programme data.',
    'Explain the Phillips steps: isolate the effect, convert to money, include fully loaded costs.',
    'Present ROI conservatively and decide when it is worth calculating.',
  ],
  plainEnglish:
    'ROI asks: for each pound or dollar we spent on the programme, how much did we get back? To answer honestly you must count the real total cost, estimate what part of the improvement was due to the programme, and convert it to money. The result is only as credible as those estimates.',
  sections: [
    {
      heading: 'Phillips methodology',
      paragraphs: [
        'Jack Phillips added a fifth level, ROI, to the Kirkpatrick framework and developed a process for evaluating it. The steps are: collect data at levels 1–4, isolate the effects of the programme, convert data to monetary values, tabulate fully loaded costs, calculate ROI and BCR, and identify intangible benefits.',
      ],
    },
    {
      heading: 'The formulas',
      table: [
        ['Measure', 'Formula'],
        ['Net programme benefits', 'Programme benefits − Programme costs'],
        ['Benefit–cost ratio (BCR)', 'Programme benefits ÷ Programme costs'],
        ['ROI (%)', '(Net programme benefits ÷ Programme costs) × 100'],
      ],
      paragraphs: ['Example: benefits £150,000 and costs £100,000. BCR = 1.5. Net benefits = £50,000. ROI = 50%.'],
      callout: { tone: 'note', text: 'BCR of 1.5 means £1.50 returned per £1 spent; ROI of 50% means £0.50 net gain per £1 spent.' },
    },
    {
      heading: 'Isolating the effect',
      paragraphs: [
        'Business results change for many reasons. Methods to isolate the programme\'s contribution include control groups, trend-line analysis, forecasting and, where those are impractical, participant or manager estimates adjusted for confidence. Use the most credible method available and be explicit about it.',
      ],
    },
    {
      heading: 'Costs and conservatism',
      paragraphs: [
        'Include fully loaded costs: analysis, design, development, delivery, participant time, facilitators, technology, travel, evaluation and overhead. Use conservative benefit estimates and annualise only what is likely to continue. Report intangible benefits (such as morale) separately rather than monetising them without evidence.',
      ],
      bullets: [
        'Only calculate ROI for programmes that are important, visible or expensive.',
        'Agree the method with finance before you start.',
        'State assumptions and a confidence adjustment.',
      ],
    },
  ],
  steps: [
    { title: 'Define the measure', detail: 'Choose the KPI and baseline.' },
    { title: 'Collect data', detail: 'Before and after, including a comparison if possible.' },
    { title: 'Isolate the effect', detail: 'Control group, trend line or adjusted estimates.' },
    { title: 'Convert to money', detail: 'Use standard values agreed with finance.' },
    { title: 'Compute fully loaded costs', detail: 'Include participant time and overhead.' },
    { title: 'Calculate and report', detail: 'BCR, ROI, assumptions and intangibles.' },
  ],
  examples: [
    {
      title: 'Conservative ROI',
      body: 'After a service programme, repeat contacts fell by 2,000 a quarter. A comparison group showed 40% of the decline would have occurred anyway, so 60% (1,200 contacts) was credited. At £8 per contact, annual benefit is about £38,400 (1,200 × 4 × £8). With estimates reduced for confidence by 20%, benefit = £30,720. Fully loaded cost = £24,000. BCR = 1.28; ROI = (30,720 − 24,000)/24,000 = 28%.',
    },
  ],
  templateIds: ['tpl-evaluation-plan'],
  mistakes: [
    { mistake: 'Attributing the whole improvement to training.', fix: 'Isolate the effect and show the method.' },
    { mistake: 'Leaving out participant time.', fix: 'Use fully loaded costs.' },
    { mistake: 'Confusing BCR and ROI.', fix: 'ROI uses net benefits; BCR uses gross benefits.' },
  ],
  bestPractices: [
    'Plan ROI at the design stage so baselines are captured.',
    'Use finance-approved values for benefits.',
    'Be conservative and transparent.',
    'Show intangible benefits separately.',
  ],
  interviewQuestions: [
    { q: 'How would you calculate ROI for a training programme?', a: 'Collect before-and-after data for the target KPI, isolate the programme\'s effect using a comparison group or trend analysis, convert it to money with finance-agreed values, add fully loaded costs including participant time, and compute net benefits divided by costs. I report BCR too, state assumptions and keep estimates conservative.' },
    { q: 'When is ROI not worth calculating?', a: 'For low-cost, low-visibility or compliance-mandated programmes where the result is not in question. The analysis itself costs time and money; I reserve it for programmes that are strategic, expensive or being challenged.' },
  ],
  assignmentId: 'asg-evaluation',
  questions: [
    fill('q-ev2-1', 'intermediate', C, 'Benefits £150,000 and costs £100,000 give a BCR of ______.', ['1.5', '1.50'], '150,000 ÷ 100,000 = 1.5.'),
    mc('q-ev2-2', 'intermediate', C, 'Benefits £150,000, costs £100,000. What is the ROI?', ['150%', '50%', '33%', '1.5%'], 1, '(150,000 − 100,000)/100,000 × 100 = 50%.'),
    mc('q-ev2-3', 'beginner', C, 'Who developed the ROI methodology added as a fifth level?', ['Jack Phillips', 'Benjamin Bloom', 'Cathy Moore', 'Malcolm Knowles'], 0, 'Jack Phillips added ROI as a fifth level and a methodology to calculate it credibly.'),
    tf('q-ev2-4', 'beginner', C, 'Isolating the effect of training means separating its contribution from other factors.', true, 'Many factors affect results.'),
    multi('q-ev2-5', 'intermediate', C, 'Which TWO are methods to isolate programme effects?', ['Control group', 'Trend-line analysis', 'Guessing', 'Ignoring other factors'], [0, 1], 'Use credible methods.'),
    order('q-ev2-6', 'intermediate', C, 'Order the ROI process.', ['Define measure', 'Collect data', 'Isolate effect', 'Convert to money', 'Compute costs and ROI'], 'Isolate before converting.'),
    mc('q-ev2-7', 'advanced', C, 'Benefits £60,000, costs £80,000. ROI?', ['−25%', '25%', '−33%', '75%'], 0, '(60,000 − 80,000)/80,000 = −25%.'),
    mc('q-ev2-8', 'advanced', C, 'Which cost is often forgotten?', ['Participant time', 'Course title', 'Logo', 'Email'], 0, 'Fully loaded costs include learners\' time.'),
    dec('q-ev2-9', 'decision', 'advanced', C, 'A programme saw sales rise 10%, but a new product launched at the same time.', 'Best approach?', ['Claim 10%', 'Use a comparison group or trend and credit only the isolated portion', 'Cancel', 'Ignore'], 1, 'Isolate to stay credible.'),
    tf('q-ev2-10', 'intermediate', C, 'Intangible benefits should always be converted to money.', false, 'Report intangibles separately unless credible values exist.'),
    dec('q-ev2-11', 'case', 'advanced', C, 'Finance challenges your benefit values.', 'Best response?', ['Defend loudly', 'Use finance-approved values and show a conservative adjustment', 'Drop ROI', 'Raise numbers'], 1, 'Agree values with finance.'),
    dec('q-ev2-12', 'document-review', 'advanced', C, 'ROI report states: "Benefits £90k, costs £50k, ROI 180%."', 'What is wrong?', ['Nothing', 'ROI should be (90−50)/50 = 80%; 180% mixes BCR and ROI', 'Costs too low', 'No title'], 1, 'BCR is 1.8; ROI is 80%.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'ROI% = net benefits ÷ costs × 100; BCR = benefits ÷ costs.',
    'Isolate the effect and use fully loaded costs.',
    'Be conservative and transparent.',
  ],
  references: [
    { citation: 'Phillips, J. (1997). Return on Investment in Training and Performance Improvement Programs. Gulf Publishing.', kind: 'book' },
    { citation: 'Phillips, J. & Phillips, P. (2016). Handbook of Training Evaluation and Measurement Methods. Routledge.', kind: 'book' },
  ],
};
