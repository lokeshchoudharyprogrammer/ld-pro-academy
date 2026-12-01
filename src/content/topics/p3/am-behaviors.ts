import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amBehaviors: TopicInput = {
  id: 'am-behaviors',
  pathId: 'p3-action-mapping',
  title: 'Identifying Behaviors',
  description: 'List the specific, observable on-the-job actions people must perform to reach the business goal—using the "camera test".',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-business-goals'],
  learningObjectives: [
    'Write observable job actions that pass the "camera test" instead of vague knowledge statements.',
    'Collaborate with SMEs and high performers to uncover what people actually do differently.',
    'Prioritise the critical few behaviours with the highest leverage on the business goal.',
  ],
  plainEnglish:
    'In step 2 of Action Mapping, you ask: "What must people *do* on the job to achieve this goal?" Not "know", "understand" or "appreciate"—those happen invisibly inside someone\'s head. Use the camera test: if a camera followed a top performer through their day, what specific actions and decisions would it see or hear?',
  sections: [
    {
      heading: 'The camera test: observable vs invisible',
      paragraphs: [
        'SMEs naturally give you topics ("they need to know the product specs") or attitudes ("they should care about quality"). Your job is to translate those into concrete actions.',
      ],
      table: [
        ['Fails the camera test (Internal state)', 'Passes the camera test (Observable behaviour)'],
        ['"Understand the refund policy"', '"Check purchase date and item category against the refund matrix before approving credit"'],
        ['"Be proactive with customers"', '"Ask two open discovery questions before pitching a plan"'],
        ['"Know how to spot fraud"', '"Flag orders where billing country and IP mismatch and hold for manual review"'],
        ['"Appreciate safety rules"', '"Lock out and tag the breaker before opening the machine guard"'],
      ],
      callout: { tone: 'framework', text: 'The Camera Test (Cathy Moore): Could a video camera—or a screen recorder and microphone—capture someone doing this action? If not, rewrite it until it can.' },
    },
    {
      heading: 'Getting real behaviours out of SMEs',
      paragraphs: [],
      bullets: [
        'Ask: "Suppose someone already *knew* all the facts—what would we see them doing differently on Tuesday morning?"',
        'Ask: "What do your top 10% performers do at this moment that struggling performers skip?"',
        'Ask: "What specific mistake shows up most often in QA or customer complaints?"',
        'Keep the list lean: aim for the 5–10 highest-impact behaviours, not 50 micro-clicks.',
      ],
    },
    {
      heading: 'Prioritising by impact on the goal',
      paragraphs: [
        'Not all actions move the needle equally. Once you have a brainstormed list, ask the SME and sponsor: "If people only changed three of these behaviours, which three would move the business metric most?" Focus your map there.',
      ],
    },
  ],
  steps: [
    { title: 'Ask what top performers do differently', detail: 'Interview SMEs and observe high performers tied directly to the business goal.' },
    { title: 'Translate topics and attitudes into verbs', detail: 'Rewrite "know X" or "value Y" into what someone actually says, clicks, checks or decides.' },
    { title: 'Apply the camera test', detail: 'Verify every action on the map is observable in real work.' },
    { title: 'Group and deduplicate', detail: 'Combine overlapping micro-steps into meaningful job decisions or actions.' },
    { title: 'Rank by impact on the business goal', detail: 'Select the vital few behaviours (typically 5–10) to diagnose next.' },
  ],
  examples: [
    {
      title: 'Translating a compliance topic list into 4 actions',
      body: 'A legal SME sent 18 slides of "Privacy Principles" for customer-service agents. Using the camera test, the designer asked what an agent actually does differently on a call. The entire deck boiled down to 4 observable actions: (1) verify two security identifiers before sharing account details, (2) refuse requests from unverified third parties using the standard script, (3) redact card numbers in chat notes, and (4) report suspected phishing within 15 minutes.',
    },
  ],
  templateIds: ['tpl-action-map'],
  mistakes: [
    { mistake: 'Writing "understand", "know", "appreciate" or "be aware of" as actions.', fix: 'Ask "what does someone who understands X actually *do*?" and write that verb.' },
    { mistake: 'Listing 45 tiny UI clicks instead of meaningful decisions and actions.', fix: 'Focus on the actions where people actually make mistakes or judgements.' },
    { mistake: 'Including actions that have no clear link to the business goal.', fix: 'Trace every behaviour back to the goal in the centre of the map.' },
  ],
  bestPractices: [
    'Start every action with a strong, observable verb (verify, select, ask, flag, compare, escalate).',
    'Include decision-making actions ("decide whether to escalate or resolve"), not just mechanical clicks.',
    'Check every action against real error logs or top-performer habits.',
  ],
  interviewQuestions: [
    { q: 'How do you apply the "camera test" when identifying behaviours in Action Mapping?', a: 'I ask whether a camera or screen-and-voice recording could capture the person doing it. If an SME says "know the compliance rules", a camera cannot see "knowing"—so I ask what the person checks, says or flags when following the rule.' },
    { q: 'What do you do if your brainstormed action map has 35 actions?', a: 'I group overly granular clicks into meaningful decisions and ask the SME and sponsor to rank the top 5–7 behaviours with the biggest direct impact on the business goal.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    mc('q-am-bh-1', 'beginner', C, 'What does the "camera test" check in Action Mapping?', ['Whether learners look good on webcam', 'Whether an action is specific and observable rather than an invisible internal state', 'Whether the training video is in HD', 'Whether the SME is available for filming'], 1, 'An action passes the camera test if you can see or hear someone performing it on the job.'),
    mc('q-am-bh-2', 'beginner', C, 'Which action statement passes the camera test?', ['"Understand the importance of data security"', '"Know all five product tiers"', '"Verify two customer security questions before opening the billing screen"', '"Appreciate customer frustration"'], 2, 'Verifying two security questions before opening a screen is specific and observable.'),
    tf('q-am-bh-3', 'beginner', C, 'Words like "know", "understand" and "be aware of" are strong action verbs for step 2 of an action map.', false, 'Those describe internal mental states, not observable on-the-job behaviours.'),
    multi('q-am-bh-4', 'intermediate', C, 'Which THREE questions help SMEs identify real job behaviours instead of listing topics?', ['"What do top performers do at this moment that others skip?"', '"If they already knew the facts, what would we see them doing differently?"', '"Which specific mistake shows up most in QA?"', '"What chapters from the manual should we copy into slides?"'], [0, 1, 2], 'Comparing top performers, asking what changes in action, and checking QA mistakes surface real behaviours.'),
    match('q-am-bh-5', 'intermediate', C, 'Match each vague topic to an observable behaviour.', [['"Product knowledge"', 'Recommend the right plan based on three customer usage questions'], ['"Safety mindset"', 'Complete the pre-shift forklift inspection checklist before driving'], ['"Good communication"', 'Summarise agreed next steps and owners within 24 hours']], 'Each internal topic translates into a concrete job action.'),
    fill('q-am-bh-6', 'beginner', C, 'To verify that an action is observable, Cathy Moore recommends applying the ______ test.', ['camera'], 'If a camera could not record someone doing it, rewrite it as an observable action.'),
    order('q-am-bh-7', 'intermediate', C, 'Order the steps for identifying behaviours in Action Mapping.', ['Interview SMEs and observe top performers', 'Translate topics and attitudes into observable verbs', 'Verify each action passes the camera test', 'Group micro-steps into meaningful decisions', 'Prioritise the 5–10 highest-impact behaviours'], 'Gather real performance data, translate to verbs, apply the camera test, group, then prioritise.'),
    dec('q-am-bh-8', 'decision', 'advanced', C, 'An SME gives you a list of 40 software button clicks for a map aimed at cutting customer onboarding time.', 'What should you do?', ['Build 40 separate practice activities', 'Group routine clicks into a job aid and focus the map on the 6–8 decisions and error-prone actions that actually slow onboarding', 'Remove the software from the map', 'Ask the SME for 40 more clicks'], 1, 'Routine UI clicks belong in a job aid; the action map should focus on high-leverage decisions and error points.'),
    tf('q-am-bh-9', 'intermediate', C, 'Every behaviour on the action map should trace directly back to the central business goal.', true, 'If a behaviour does not move the business goal, it does not belong on the map.'),
    dec('q-am-bh-10', 'document-review', 'advanced', C, 'Action map behaviours: "1. Understand SLA tiers. 2. Value teamwork. 3. Know escalation contacts."', 'How should you revise this list?', ['Approve it and start building slides', 'Rewrite each as an observable action—e.g. "Assign the correct SLA tier based on severity", "Hand off tickets with all 4 required fields", and "Escalate P1 issues within 10 minutes"', 'Add "4. Be professional"', 'Delete all three and leave behaviours blank'], 1, 'Replace internal states ("understand", "value", "know") with observable actions and decisions.'),
  ],
  caseStudyReferences: ['cs-customer-support', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Every action on the map must pass the camera test—observable in real work.',
    'Translate SME topics ("know X") into what people actually check, decide, say or do.',
    'Prioritise the vital few behaviours with the biggest impact on the business goal.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
  ],
};
