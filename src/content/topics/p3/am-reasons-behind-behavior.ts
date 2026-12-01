import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amReasonsBehindBehavior: TopicInput = {
  id: 'am-reasons-behind-behavior',
  pathId: 'p3-action-mapping',
  title: 'Finding the Reasons Behind Behavior',
  description: 'Diagnose why people are not performing each target action today—separating skill/knowledge gaps from environment, process and motivation.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-behaviors', 'tna-root-cause'],
  learningObjectives: [
    'Diagnose why each priority behaviour on an action map is not happening today.',
    'Sort causes into Environment, Knowledge, Skill and Motivation so you only build training where it helps.',
    'Translate non-training causes into clear business recommendations.',
  ],
  plainEnglish:
    'Before you design practice for an action, pause and ask: "Why aren\'t people doing this already?" If they already know how, but the software takes 12 clicks or their manager tells them to skip it, a practice scenario will not fix anything. Action Mapping checks the reasons behind behaviour *before* designing a single activity.',
  sections: [
    {
      heading: 'Four categories of why an action is missing',
      paragraphs: [
        'Cathy Moore groups the reasons people fail to perform a desired action into four practical buckets (echoing Mager & Pipe and Gilbert):',
      ],
      table: [
        ['Reason', 'Diagnostic question', 'Right response'],
        ['Environment / Process', 'Do tools, time, forms, or conflicting KPIs block the action?', 'Fix the tool, process or KPI—not training'],
        ['Knowledge', 'Have they simply never been told, or is the rule too rare to remember?', 'Quick reference / job aid or brief announcement'],
        ['Skill', 'Do they know the rule, yet struggle to execute it smoothly or make judgement calls?', 'Realistic practice with feedback (Action Mapping step 3)'],
        ['Motivation / Consequences', 'Is the desired action punished (slows them down) or ignored by managers?', 'Align consequences, manager coaching and recognition'],
      ],
    },
    {
      heading: 'How to uncover the real reason',
      paragraphs: [],
      bullets: [
        'Ask performers directly in a safe, non-blaming way: "What gets in the way when you try to do this on a busy shift?"',
        'Check whether anyone *ever* does it right—and if not, suspect the environment first.',
        'Apply Mager & Pipe\'s test: "Could they do it if their life depended on it?" If yes, it is not a skill gap.',
      ],
      callout: { tone: 'warning', text: 'Do not accept "they are just lazy" or "bad attitude" as a root cause. Almost every "attitude" problem turns out to be unclear expectations, awkward tools or misaligned incentives.' },
    },
    {
      heading: 'What stays on the training list',
      paragraphs: [
        'Only actions blocked by a genuine **skill** or **complex judgement** gap move forward into practice-activity design. Pure environment/process causes are handed to business owners; simple lookup facts become job aids.',
      ],
    },
  ],
  steps: [
    { title: 'Take each priority action on the map', detail: 'Examine the 5–10 high-impact behaviours one by one.' },
    { title: 'Ask performers what gets in the way', detail: 'Combine brief conversations with live observation or ticket/QA logs.' },
    { title: 'Classify each barrier', detail: 'Tag as Environment/Process, Knowledge, Skill or Motivation/Consequences.' },
    { title: 'Route non-training causes to owners', detail: 'Document tool, process and incentive fixes for Ops, IT or Management.' },
    { title: 'Keep only skill/judgement gaps for practice design', detail: 'Focus L&D design hours where practice will actually change behaviour.' },
  ],
  examples: [
    {
      title: 'Why nurses skipped a bedside barcode scan',
      body: 'Hospital leadership wanted training because night-shift nurses scanned patient wristbands only 58% of the time. Asking nurses and shadowing a shift showed two reasons: (1) Wi-Fi dead zones in Wing C caused scanners to freeze for 40 seconds, and (2) the corded scanner could not reach beds near the window. Upgrading Wing C access points and switching to wireless scanners raised scan rates to 94% without a single training module.',
    },
  ],
  templateIds: ['tpl-action-map', 'tpl-root-cause'],
  mistakes: [
    { mistake: 'Jumping straight from listing behaviours to designing eLearning scenarios.', fix: 'Always diagnose *why* each behaviour is missing first.' },
    { mistake: 'Labelling environmental friction as a "motivation" or "attitude" problem.', fix: 'Check tools, time pressure and incentives before blaming people.' },
    { mistake: 'Ignoring non-training causes because "L&D can\'t fix IT".', fix: 'Flag non-training barriers clearly to the sponsor with evidence so they get fixed.' },
  ],
  bestPractices: [
    'Use colour-coding or tags directly on the action map to show Skill vs Environment vs Job-aid needs.',
    'Interview frontline performers—managers often guess wrong about why a step is skipped.',
    'If both a tool barrier and a skill gap exist, coordinate timing so the tool is fixed first.',
  ],
  interviewQuestions: [
    { q: 'Why does Action Mapping pause to ask "why aren\'t people doing this?" before designing practice?', a: 'Because practice only fixes skill and judgement gaps. If the real barrier is a broken tool, unclear metric or missing lookup table, building a branching scenario wastes time and frustrates learners.' },
    { q: 'What do you do when an action has both an environmental barrier and a skill gap?', a: 'I document both on the map: partner with Ops or IT to remove the environmental blocker, and design realistic practice for the skill/judgement part—launching training once the workflow is ready.' },
  ],
  questions: [
    mc('q-am-rb-1', 'beginner', C, 'After listing priority behaviours on an action map, what should you check before designing practice?', ['Which authoring tool to buy', 'Why people are not performing each behaviour today', 'What colours match the brand', 'How many slides to include'], 1, 'Diagnosing the cause prevents building training for environmental, tool or incentive problems.'),
    match('q-am-rb-2', 'intermediate', C, 'Match each barrier category to the right solution.', [['Skill / judgement gap', 'Realistic practice with feedback'], ['Rarely used lookup fact', 'Job aid or checklist'], ['Clunky software workflow', 'Tool or process fix by IT/Ops'], ['Conflicting KPIs', 'Incentive or management alignment']], 'Each cause maps to a different intervention.'),
    tf('q-am-rb-3', 'beginner', C, 'If employees could perform the action correctly "if their life depended on it", practice activities alone will fix the problem.', false, 'Passing Mager & Pipe\'s test means they already have the skill; look at environment, tools or consequences.'),
    multi('q-am-rb-4', 'intermediate', C, 'Which THREE reasons behind missing behaviour are NOT solved by training?', ['Wi-Fi dead zones freezing a handheld scanner', 'Bonuses that reward speed over accuracy', 'A 14-field form that duplicates existing data', 'Never having practised handling an angry customer objection'], [0, 1, 2], 'Broken infrastructure, misaligned bonuses and redundant forms are environmental/process barriers.'),
    fill('q-am-rb-5', 'beginner', C, 'Only actions blocked by a genuine knowledge or ______ gap should move forward into training/practice design.', ['skill'], 'Practice activities are built for skill and judgement gaps, not system barriers.'),
    order('q-am-rb-6', 'intermediate', C, 'Order the steps for diagnosing reasons behind behaviour.', ['Review each priority behaviour on the map', 'Observe and ask performers what gets in the way', 'Classify barriers (Environment, Knowledge, Skill, Motivation)', 'Hand off environmental/incentive fixes to business owners', 'Advance skill/judgement gaps to practice design'], 'Inspect each behaviour, gather frontline evidence, classify, route non-training fixes, then design practice.'),
    dec('q-am-rb-7', 'decision', 'advanced', C, 'Support agents skip tagging ticket categories. Interviews show the dropdown has 95 unalphabetised options and agents are measured on calls per hour.', 'What should you recommend?', ['A 30-minute course on why tagging matters', 'Simplify the dropdown to 10 clear categories with IT and adjust handle-time targets during rollout, plus a 2-minute guide', 'Send a stern email from the VP', 'Add a 20-question quiz on the 95 categories'], 1, 'A 95-item unalphabetised dropdown under time pressure is an obvious tool/incentive barrier.'),
    tf('q-am-rb-8', 'intermediate', C, 'Frontline performers are often a better source than senior managers for explaining why a specific step gets skipped.', true, 'Performers experience the daily tool friction, interruptions and trade-offs firsthand.'),
    mc('q-am-rb-9', 'intermediate', C, 'Which statement should make you suspicious during cause analysis?', ['"The system logs us out every 5 minutes"', '"They just have a bad attitude and don\'t care"', '"New hires never practised this exception"', '"The SOP contradicts last week\'s email"'], 1, '"Bad attitude" is rarely a root cause—dig for unclear standards, friction or conflicting consequences.'),
    dec('q-am-rb-10', 'case', 'advanced', C, 'Reps know the 4 discovery questions and the CRM works fine, yet on live calls they rush straight to a product demo because they feel awkward pausing to ask.', 'What is the primary cause?', ['An IT system bug', 'A skill and confidence gap needing realistic call practice and coaching', 'A missing PDF', 'Lack of CRM licences'], 1, 'Knowing the questions without being able to execute them smoothly in live conversation is a skill gap.'),
  ],
  caseStudyReferences: ['cs-customer-support', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Always ask "why isn\'t this behaviour happening?" before designing any practice.',
    'Sort causes into Environment/Process, Knowledge, Skill and Motivation/Consequences.',
    'Only skill and judgement gaps need practice activities; route system blockers to business owners.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
    { citation: 'Mager, R. F. & Pipe, P. (1997). Analyzing Performance Problems (3rd ed.). CEP Press.', kind: 'book' },
  ],
};
