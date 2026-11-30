import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'business-analysis' as const;

export const srConsulting: TopicInput = {
  id: 'sr-consulting',
  pathId: 'p11-senior',
  title: 'Strategic Learning Consulting',
  description: 'Moving from order-taker to trusted advisor: contracting, diagnosing and recommending solutions that serve the business, including saying "not training".',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 35,
  prerequisites: ['tna-what-is-tna', 'am-introduction'],
  learningObjectives: [
    'Contrast order-taking with consulting and explain why the shift matters.',
    'Contract with a stakeholder: clarify expectations, roles and success before work begins.',
    'Present a recommendation, including a non-training one, and handle resistance.',
  ],
  plainEnglish:
    'A learning consultant helps the business solve a performance problem, even when the best answer is not a course. Instead of "what training do you want?", they ask "what result do you need?" and then bring evidence, options and a recommendation. Credibility comes from understanding the business and being straight about what training can and cannot do.',
  sections: [
    {
      heading: 'Order-taker versus partner',
      table: [
        ['Order-taker', 'Consultant'],
        ['Receives a request and builds it', 'Explores the problem behind the request'],
        ['Measures completion', 'Measures business and behaviour change'],
        ['Talks about courses', 'Talks about results and options'],
        ['Avoids saying no', 'Offers alternatives with evidence'],
      ],
      paragraphs: [
        'Performance consulting, associated with work by Dana and James Robinson, shifts the conversation from training requests to performance gaps and their causes. Peter Block\'s "Flawless Consulting" provides a classic structure for contracting, discovery, feedback and implementation.',
      ],
    },
    {
      heading: 'Contracting',
      paragraphs: [
        'Before analysis, agree what you will deliver, what you need from the client, how decisions will be made and what success looks like. Clarify wants and offers: what the client needs from you, and what you need from them. Poor contracting causes most later conflict.',
      ],
      bullets: [
        'What result must change, by when, and who owns it?',
        'What access to people and data do I need?',
        'Who decides, and what happens if the evidence points elsewhere?',
      ],
    },
    {
      heading: 'Diagnosis and recommendation',
      paragraphs: [
        'Combine business data, interviews and observation to find causes. Present findings as a short story: the problem in numbers, the causes with evidence, options with cost and expected result, and your recommendation. Include non-training actions and the owner of each.',
      ],
      callout: { tone: 'tip', text: 'Lead with the business result, then the options. Executives want a decision, not a methodology tour.' },
    },
    {
      heading: 'Handling resistance',
      paragraphs: [
        'Resistance is often a sign of unspoken concern: fear of blame, loss of control or doubt about the evidence. Name it neutrally ("It sounds like you are worried about…"), listen, and return to shared goals. Do not argue the data; ask what evidence would be convincing.',
      ],
    },
  ],
  steps: [
    { title: 'Contract', detail: 'Agree outcomes, roles, access and decision-making.' },
    { title: 'Discover', detail: 'Gather data, interview, observe.' },
    { title: 'Diagnose', detail: 'Identify causes and what training can affect.' },
    { title: 'Recommend', detail: 'Present options with costs, benefits and risks.' },
    { title: 'Implement and support', detail: 'Plan roles, change and measures.' },
    { title: 'Review', detail: 'Check results and learn.' },
  ],
  examples: [
    {
      title: 'Saying "not training" with evidence',
      body: 'A VP requested negotiation training because discounting was rising. Data showed discounts clustered where the approval limit was unclear and a new quota rule rewarded volume. The consultant presented the data, recommended clarifying the discount policy and reviewing the quota rule, and offered a small negotiation clinic for two weak teams. The VP agreed; discounting fell 30% without a large course.',
    },
  ],
  templateIds: ['tpl-tna-report', 'tpl-project-charter'],
  mistakes: [
    { mistake: 'Starting design before contracting.', fix: 'Agree outcomes, roles and decision rights first.' },
    { mistake: 'Delivering a methodology presentation.', fix: 'Lead with results, evidence and a recommendation.' },
    { mistake: 'Avoiding bad news.', fix: 'Present it constructively with options.' },
  ],
  bestPractices: [
    'Learn the business: metrics, customers, constraints.',
    'Build relationships before you need them.',
    'Bring options with costs, not just problems.',
    'Follow up on results to build credibility.',
  ],
  interviewQuestions: [
    { q: 'How do you move from order-taker to strategic partner?', a: 'I learn the business, ask about the result behind each request, gather evidence, and present options, including non-training ones, with expected results and costs. I contract clearly and follow up on outcomes so credibility accumulates.' },
    { q: 'How do you tell a senior stakeholder that training will not solve their problem?', a: 'Privately first, using their own data. I explain which parts of the problem training can and cannot affect, propose the right fixes with owners, and offer a smaller learning component where it helps, so they leave with a plan rather than a refusal.' },
  ],
  assignmentId: 'asg-exec-presentation',
  questions: [
    mc('q-sr1-1', 'beginner', C, 'A consultant differs from an order-taker mainly by…', ['Charging more', 'Exploring the problem behind the request', 'Building faster', 'Avoiding stakeholders'], 1, 'Consultants diagnose.'),
    tf('q-sr1-2', 'beginner', C, 'A good consulting recommendation may include non-training actions.', true, 'Recommend what will fix the problem.'),
    mc('q-sr1-3', 'intermediate', C, 'Which is a contracting question?', ['What font do you prefer?', 'Who decides, and what happens if evidence points elsewhere?', 'How many slides?', 'What colour theme?'], 1, 'Contracting agrees roles and decisions.'),
    order('q-sr1-4', 'intermediate', C, 'Order the consulting cycle.', ['Contract', 'Discover', 'Diagnose', 'Recommend', 'Implement and review'], 'Contract before analysis; diagnosis and recommendation follow, then implementation and review.'),
    match('q-sr1-5', 'intermediate', C, 'Match approach to type.', [['Builds what is asked', 'Order-taker'], ['Explores the result needed', 'Consultant'], ['Measures completion only', 'Order-taker'], ['Offers options with evidence', 'Consultant']], 'Order-takers build what is requested; consultants explore the result and offer options.'),
    fill('q-sr1-6', 'intermediate', C, '"Flawless Consulting" was written by Peter ______.', ['Block'], 'Peter Block wrote "Flawless Consulting", a classic framework for contracting and discovery.'),
    dec('q-sr1-7', 'decision', 'advanced', C, 'A VP demands a course, but data shows a policy conflict drives the problem.', 'Best first step?', ['Build it', 'Show the data privately, explain what training can and cannot affect and offer options', 'Refuse', 'Escalate publicly'], 1, 'Use their data and offer a path.'),
    mc('q-sr1-8', 'advanced', C, 'A stakeholder resists your findings. Best response?', ['Repeat the data louder', 'Name the concern, listen and ask what evidence would convince them', 'Withdraw', 'Go around them'], 1, 'Resistance usually hides concerns.'),
    multi('q-sr1-9', 'intermediate', C, 'Which TWO belong in a recommendation?', ['Options with costs and expected results', 'A non-training action with an owner', 'A lecture on theory', 'A long appendix only'], [0, 1], 'A decision-ready recommendation gives options with costs and expected results, including owners of non-training actions.'),
    dec('q-sr1-10', 'case', 'advanced', C, 'The sponsor has already announced a launch date for a course that your analysis shows will not help.', 'What do you do?', ['Stay silent', 'Raise the evidence promptly with options to adjust scope or add enabling fixes', 'Build quietly', 'Resign'], 1, 'Raise the evidence early, with options, rather than staying silent or building something that will not help.'),
    tf('q-sr1-11', 'intermediate', C, 'Performance consulting focuses on performance gaps and their causes.', true, 'It goes beyond training requests.'),
    dec('q-sr1-12', 'document-review', 'advanced', C, 'A proposal begins with six slides on instructional design theory.', 'What would improve it?', ['More theory', 'Open with the business result, evidence and options', 'Remove numbers', 'Add jokes'], 1, 'Executives want the business result, evidence and options first, not a tour of theory.'),
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Consult on results, not just requests.',
    'Contract clearly before work begins.',
    'Present options, including non-training ones.',
  ],
  references: [
    { citation: 'Block, P. (2011). Flawless Consulting (3rd ed.). Pfeiffer.', kind: 'book' },
    { citation: 'Robinson, D. & Robinson, J. (2008). Performance Consulting (2nd ed.). Berrett-Koehler.', kind: 'book' },
  ],
};
