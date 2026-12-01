import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'business-analysis' as const;

export const businessNeeds: TopicInput = {
  id: 'tna-business-needs',
  pathId: 'p2-tna',
  title: 'Business Needs Analysis',
  description: 'Connect every learning request to a measurable business problem, goal or risk before analysing tasks or learners.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna'],
  learningObjectives: [
    'Distinguish a business need from a stakeholder\'s training request.',
    'Identify the business metrics, risks or strategic goals driving a request.',
    'Frame a business need statement that anchors the rest of a TNA.',
  ],
  plainEnglish:
    'When a manager asks for "a course on negotiation" or "communication training", that is a solution, not a business need. Business Needs Analysis asks: what business result is off-track, what is it costing, and what would success look like in numbers? Without this step, you can build a great course that solves the wrong problem.',
  sections: [
    {
      heading: 'Why start with the business, not the course',
      paragraphs: [
        'Stakeholders rarely come to L&D with a business problem statement; they come with a request for a workshop, eLearning module or video. In Robinson and Robinson\'s Performance Consulting model, the first step is always to uncover the business need behind the request.',
        'A business need is a gap between current organisational results and desired organisational results—expressed in operational, financial, customer or risk terms (for example: customer churn, error rate, cycle time, safety incidents or revenue per rep).',
      ],
      callout: { tone: 'framework', text: 'Robinson & Robinson (Performance Consulting) distinguish four levels of need: Business Need, Performance Need, Learning Need and Work Environment Need. Business need always comes first.' },
    },
    {
      heading: 'Questions that uncover the business need',
      paragraphs: [
        'Shift the conversation politely from "what should the course cover?" to "what business outcome are we trying to move?"',
      ],
      bullets: [
        'What specific business metric, goal or risk triggered this request?',
        'How is it measured today, and what is the target?',
        'What happens if we do nothing for the next six months?',
        'Is this tied to a wider strategic priority, product launch or regulatory deadline?',
        'Who owns the business metric—and how will they judge whether this worked?',
      ],
    },
    {
      heading: 'Four types of business drivers',
      paragraphs: [],
      table: [
        ['Driver', 'Example metric', 'Typical urgency'],
        ['Revenue & growth', 'Win rate, average deal size, renewal rate', 'High—linked to quarterly targets'],
        ['Cost & efficiency', 'Handle time, rework rate, onboarding time to productivity', 'Medium–High—margin pressure'],
        ['Quality & customer experience', 'CSAT, NPS, first-contact resolution, defect rate', 'High—churn or brand risk'],
        ['Risk & compliance', 'Audit findings, safety incidents, regulatory fines', 'Non-negotiable—legal or safety mandate'],
      ],
    },
  ],
  steps: [
    { title: 'Pause the solution request', detail: 'Acknowledge the request without promising a course yet.' },
    { title: 'Identify the business sponsor', detail: 'Find the leader who owns the underlying business KPI or risk.' },
    { title: 'Define current vs target business results', detail: 'Get baseline numbers and the target state with a timeframe.' },
    { title: 'Estimate the cost of the gap', detail: 'Quantify lost revenue, rework, risk or time so effort is proportionate.' },
    { title: 'Write a one-sentence business need statement', detail: 'State the metric, current state, target state and deadline.' },
    { title: 'Confirm alignment before moving to performance analysis', detail: 'Have the sponsor sign off on the business goal.' },
  ],
  examples: [
    {
      title: 'Reframing a "presentation skills" request',
      body: 'A VP of Sales asked for "presentation skills training for 80 account executives". Business Needs Analysis revealed that Q2 enterprise win rates had dropped from 28% to 19%, specifically at the post-demo proposal stage. The business need was to recover win rate at the proposal stage—not generic slide-deck polish. That changed the entire investigation.',
    },
  ],
  templateIds: ['tpl-stakeholder-interview', 'tpl-tna-report'],
  mistakes: [
    { mistake: 'Accepting "we need a course on X" as the project goal.', fix: 'Ask what business metric X is supposed to improve and by how much.' },
    { mistake: 'Treating vague wishes ("better culture", "stronger leadership") as measurable needs.', fix: 'Ask what observable results would prove culture or leadership improved.' },
    { mistake: 'Measuring L&D success only by course completions.', fix: 'Anchor evaluation to the business metric agreed at the start.' },
  ],
  bestPractices: [
    'Use the sponsor\'s own business language and KPIs rather than L&D jargon.',
    'Check whether the business metric already exists in dashboards before creating new surveys.',
    'Verify the cost of the problem so you do not spend $100k fixing a $20k issue.',
  ],
  interviewQuestions: [
    { q: 'How do you handle a stakeholder who insists they just need a 1-hour eLearning module?', a: 'I validate their urgency, then ask 2–3 business-focused questions: what metric or risk is driving this, what is happening today versus what they need, and how they will measure success. Once we agree on the business outcome, we can check whether eLearning alone will actually move it.' },
    { q: 'What is the difference between a business need and a learning need?', a: 'A business need is an organisational result gap—like high defect rates or slow onboarding. A learning need is a gap in what people must know or be able to do to close that business gap. You cannot define the learning need until the business need is clear.' },
  ],
  assignmentId: 'asg-tna-support',
  questions: [
    mc('q-tna-bn-1', 'beginner', C, 'What is a business need in the context of TNA?', ['A request for a workshop', 'A gap between current and desired organisational results', 'A list of LMS features', 'A learner satisfaction score'], 1, 'A business need is an organisational result gap expressed in operational, financial, customer or risk terms.'),
    tf('q-tna-bn-2', 'beginner', C, 'In Performance Consulting, you should identify the learning need before clarifying the business need.', false, 'Robinson & Robinson\'s model starts with the business need, then moves to performance, learning and work environment needs.'),
    mc('q-tna-bn-3', 'intermediate', C, 'A manager asks for "time management training for customer support". Which question best uncovers the business need?', ['"Do you prefer classroom or eLearning?"', '"What support metric—such as backlog, SLA breaches or handle time—is off-track?"', '"How many slides should we include?"', '"Who is your favourite trainer?"'], 1, 'Asking which business metric is off-track shifts the conversation from solution to business need.'),
    match('q-tna-bn-4', 'intermediate', C, 'Match each business driver to its example metric.', [['Revenue & growth', 'Proposal-stage win rate'], ['Cost & efficiency', 'Rework rate and cycle time'], ['Quality & CX', 'First-contact resolution and CSAT'], ['Risk & compliance', 'Audit findings and safety incidents']], 'Each business driver maps to concrete operational or financial metrics.'),
    multi('q-tna-bn-5', 'intermediate', C, 'Which THREE elements belong in a strong business need statement?', ['The current baseline metric', 'The target state and timeframe', 'The chosen LMS authoring tool', 'The business impact or cost of the gap'], [0, 1, 3], 'A business need statement specifies baseline, target/timeframe and business impact—not the delivery tool.'),
    fill('q-tna-bn-6', 'beginner', C, 'A stakeholder asking for "a course on negotiation" is stating a ______, not a business need.', ['solution', 'request'], 'Course requests are proposed solutions; the business need is the underlying result gap.'),
    order('q-tna-bn-7', 'intermediate', C, 'Order the steps of a Business Needs Analysis.', ['Pause the solution request', 'Identify the business sponsor', 'Define current vs target business results', 'Estimate the cost of the gap', 'Confirm sponsor sign-off on the business goal'], 'Start by pausing the premature solution, then engage the sponsor, quantify the gap and align on the goal.'),
    dec('q-tna-bn-8', 'decision', 'advanced', C, 'An HR director asks for a 2-day communication workshop for 200 engineers because "collaboration feels slow." No metrics are provided.', 'What should you do first?', ['Book a facilitator for 10 cohorts', 'Meet the engineering VP to identify measurable symptoms such as cross-team handoff delays or rework', 'Send a survey asking engineers if they want a workshop', 'Write learning objectives for active listening'], 1, 'Before designing anything, anchor "feels slow" to concrete operational indicators with the business owner.'),
    tf('q-tna-bn-9', 'intermediate', C, 'Estimating the cost of the business gap helps ensure the TNA and solution stay proportionate to the problem.', true, 'Knowing the size of the problem prevents spending more on training than the problem is worth.'),
    dec('q-tna-bn-10', 'document-review', 'advanced', C, 'Draft business need: "Deliver 4 hours of compliance eLearning to all staff by Q3."', 'What is missing from this statement?', ['The name of the instructional designer', 'The measurable business or risk outcome the training is meant to achieve', 'The SCORM version', 'The number of quiz questions'], 1, 'Delivering hours of eLearning is an output, not a business outcome or risk reduction target.'),
  ],
  caseStudyReferences: ['cs-customer-support', 'cs-sales-enablement'],
  keyTakeaways: [
    'A training request is a proposed solution, not a business need.',
    'Anchor every TNA to a measurable business metric, risk or strategic goal.',
    'Quantify baseline, target and cost of the gap before analysing performance or learners.',
  ],
  references: [
    { citation: 'Robinson, D. G., Robinson, J. C., Phillips, J. J. & Phillips, P. P. (2015). Performance Consulting (3rd ed.). Berrett-Koehler.', kind: 'framework' },
    { citation: 'Rummler, G. & Brache, A. (2012). Improving Performance: How to Manage the White Space on the Organization Chart (3rd ed.). Jossey-Bass.', kind: 'book' },
  ],
};
