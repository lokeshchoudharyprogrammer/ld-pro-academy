import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amBusinessGoals: TopicInput = {
  id: 'am-business-goals',
  pathId: 'p3-action-mapping',
  title: 'Identifying Business Goals',
  description: 'Turn vague training requests ("improve communication", "know the new tool") into concrete organisational goals before mapping a single action.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-introduction'],
  learningObjectives: [
    'Distinguish a true organisational business goal from a training output or topic.',
    'Guide a stakeholder from a course request to the underlying business problem.',
    'Validate that the business goal is worth solving with L&D effort.',
  ],
  plainEnglish:
    'Every action map starts with one big question at the centre: "What organisational goal are we trying to reach?" Not "finish the course", not "understand the policy", and not "score 80% on a quiz"—those are training goals. A business goal is something the organisation cares about even if training never existed, like fewer safety incidents, faster onboarding or higher renewal rates.',
  sections: [
    {
      heading: 'Training goals vs Business goals',
      paragraphs: [
        'In Cathy Moore\'s Action Mapping, the business goal is the anchor for every downstream decision. If the centre of the map is vague ("be more customer-focused"), every action you brainstorm will also be vague.',
      ],
      table: [
        ['Weak / Training goal', 'Why it fails', 'Strong Business goal'],
        ['"Staff understand the new CRM"', 'Understanding is invisible and does not guarantee use', '"Sales reps log 95% of qualified opportunities accurately within 24 hours of discovery calls by Q3"'],
        ['"Complete 2 hours of safety eLearning"', 'Counts seats/clicks, not safety', '"Reduce warehouse hand-injury incidents from 12 per quarter to <= 4 per quarter within 6 months"'],
        ['"Improve leadership skills"', 'No clear symptom or target', '"Reduce voluntary 6-month attrition on new-manager teams from 26% to 15% by year-end"'],
      ],
    },
    {
      heading: 'Questions that uncover the real goal',
      paragraphs: [],
      bullets: [
        '"If this training works brilliantly, what will look different in the business 90 days later?"',
        '"What metric, customer complaint or operational risk made this urgent right now?"',
        '"What is happening today, and what number or standard would mean success?"',
        '"If we fixed nothing else, which single change would make this project a win?"',
      ],
      callout: { tone: 'tip', text: 'If a stakeholder says "there is no metric, we just want people to be aware", ask what happens if people remain unaware. The answer usually reveals the real risk or cost.' },
    },
    {
      heading: 'Checking whether the goal belongs to L&D',
      paragraphs: [
        'Sometimes the stakeholder\'s goal is genuinely a business goal ("cut cloud hosting spend by 20%"), yet people\'s behaviour is only a tiny piece of it. Clarify early what portion of the goal depends on human performance versus pricing, tooling or staffing.',
      ],
    },
  ],
  steps: [
    { title: 'Listen to the initial request', detail: 'Note the requested format or topic without arguing yet.' },
    { title: 'Ask the 90-day business question', detail: 'Ask what business problem will shrink or what metric will move.' },
    { title: 'Check for existing tracking', detail: 'Identify which dashboard, audit or operational report already tracks this.' },
    { title: 'Write the goal in plain business terms', detail: 'Keep it to one sentence focused on the organisational result.' },
    { title: 'Confirm with the sponsor', detail: 'Put the goal in the centre of the action map and get explicit sign-off.' },
  ],
  examples: [
    {
      title: 'Reframing a "GDPR awareness" request',
      body: 'Legal asked for an annual "GDPR awareness course" for 800 support staff. By asking what triggered the request, the designer learned that support agents had sent customer spreadsheets to external email addresses 19 times in six months. The business goal became: "Reduce misdirected external data attachments in Support from 19 incidents per 6 months to 0." That immediately focused the action map on checking recipients and using the secure portal.',
    },
  ],
  templateIds: ['tpl-action-map'],
  mistakes: [
    { mistake: 'Putting "Learners will be able to..." in the centre of the action map.', fix: 'Put the organisational result in the centre; learning objectives come later if needed.' },
    { mistake: 'Accepting "because compliance requires it" without checking the underlying risk.', fix: 'Ask what audit finding, fine or incident the compliance rule is meant to prevent.' },
    { mistake: 'Cramming five unrelated business goals onto one action map.', fix: 'Build one map per primary goal so priorities stay sharp.' },
  ],
  bestPractices: [
    'Keep the goal statement free of L&D jargon ("competency", "module", "learners").',
    'Verify who owns the business metric so you have a partner for post-launch tracking.',
    'Use the business goal as a filter: if an idea does not move this goal, cut it.',
  ],
  interviewQuestions: [
    { q: 'How do you identify the business goal when a stakeholder only gives you a topic?', a: 'I ask what triggered the request right now and what will be measurably different in the organisation 90 days after launch if it succeeds. That shifts the focus from "cover topic X" to a concrete business result.' },
    { q: 'Why is "complete the course with 80% on the quiz" a bad action-map goal?', a: 'It measures training activity and recall, not organisational impact. People can pass a quiz and still make the exact same costly mistakes on the job.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    mc('q-am-bg-1', 'beginner', C, 'In Action Mapping, what sits at the centre of the map?', ['A list of course modules', 'A measurable organisational business goal', 'The LMS completion target', 'A list of Bloom\'s verbs'], 1, 'Action Mapping starts from a concrete organisational goal at the centre of the map.'),
    tf('q-am-bg-2', 'beginner', C, '"Learners will understand the new pricing tiers" is a strong business goal for an action map.', false, 'Understanding is an invisible internal state, not an organisational business result.'),
    mc('q-am-bg-3', 'intermediate', C, 'Which question best helps a stakeholder move from a course request to a business goal?', ['"How many slides do you envision?"', '"If this succeeds, what business metric or operational problem will look different 90 days after launch?"', '"Do you want voiceover?"', '"Should the quiz be 10 or 15 questions?"'], 1, 'Asking what changes in the business 90 days later uncovers the real organisational goal.'),
    multi('q-am-bg-4', 'intermediate', C, 'Which THREE are genuine business goals rather than training outputs?', ['Cut onboarding time-to-first-sale from 60 to 40 days', 'Reduce billing credit errors from 9% to 3%', 'Lower support repeat-call rate from 22% to 14%', 'Achieve 95% LMS course completion'], [0, 1, 2], 'Time-to-productivity, error rate and repeat calls are business results; LMS completion is a training output.'),
    match('q-am-bg-5', 'intermediate', C, 'Match each weak request to the sharper business goal behind it.', [['"We need Excel training"', 'Cut weekly reporting rework from 12 hours to 2 hours'], ['"We need safety awareness"', 'Reduce near-miss incidents by 50% in Q3'], ['"We need negotiation training"', 'Protect average deal margin above 32%']], 'Each topic request maps to an underlying operational or financial goal.'),
    fill('q-am-bg-6', 'beginner', C, 'In Action Mapping, if an idea or topic does not help achieve the central business ______, you leave it out.', ['goal'], 'The business goal acts as the filter for every action, practice activity and piece of content.'),
    order('q-am-bg-7', 'intermediate', C, 'Order the steps for identifying a business goal in Action Mapping.', ['Listen to the stakeholder\'s initial request', 'Ask what business problem or metric triggered it', 'Identify how the organisation currently tracks it', 'Write a concise business-result statement', 'Get sponsor sign-off on the goal before brainstorming actions'], 'Start by listening, probe for the business driver, find the metric, draft the statement, then align.'),
    dec('q-am-bg-8', 'decision', 'advanced', C, 'A stakeholder insists: "We have three different problems—new-hire churn, slow CRM adoption and low upsell rates. Put them all in one action map."', 'What should you recommend?', ['Put all three goals on one giant map', 'Separate them into distinct goals/maps and prioritise which single goal to tackle first', 'Pick upsell rates without telling the stakeholder', 'Skip the goal step and list CRM features'], 1, 'Combining three unrelated goals creates a bloated, unfocused map; separate and prioritise them.'),
    tf('q-am-bg-9', 'intermediate', C, 'Business goals in an action map should avoid L&D terms like "learners" and "modules".', true, 'Using plain business language keeps the focus on organisational results rather than courses.'),
    dec('q-am-bg-10', 'document-review', 'advanced', C, 'Action map centre: "Achieve 100% completion of the 45-minute Anti-Bribery module by 30 November."', 'What is wrong with this goal?', ['It has a date', 'It measures course completion rather than the compliance behaviour or risk reduction the business actually needs', 'It mentions a module length', 'It is too specific'], 1, 'Completion is a compliance tracking output; the real goal is preventing policy breaches or audit exceptions.'),
  ],
  caseStudyReferences: ['cs-sales-enablement', 'cs-customer-support'],
  keyTakeaways: [
    'Start every action map with a business goal, never a learning objective or course completion target.',
    'Use the 90-day business impact question to translate topic requests into organisational results.',
    'One sharp goal per map keeps downstream actions and practice focused.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
  ],
};
