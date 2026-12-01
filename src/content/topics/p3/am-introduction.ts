import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amIntroduction: TopicInput = {
  id: 'am-introduction',
  pathId: 'p3-action-mapping',
  title: 'Introduction to Action Mapping',
  description: 'A goal-first design method that starts from a measurable business result and builds only the practice and information people need to change what they do.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['tna-root-cause'],
  learningObjectives: [
    'Explain the four steps of action mapping and why it starts from a business goal.',
    'Turn a request for "a course" into a measurable goal and a list of on-the-job actions.',
    'Decide which actions need practice, which need only a job aid, and which need no training.',
  ],
  plainEnglish:
    'Action mapping is a way to plan training by working backwards. First agree the business result you want to move. Then list what people must DO differently to move it. Then design practice for those actions. Only then add the smallest amount of information needed. It stops you building long courses full of "nice to know" content.',
  sections: [
    {
      heading: 'Where action mapping comes from',
      paragraphs: [
        'Action mapping is a design approach created by Cathy Moore and described in her book "Map It: The Hands-on Guide to Strategic Training Design" (2017). It is a published practitioner method, not an academic theory, and it is widely used in corporate L&D because it forces a conversation about business results before content.',
        'The method pairs well with performance-consulting approaches such as Gilbert\'s behaviour engineering model, which helps you check whether training is the right fix at all.',
      ],
    },
    {
      heading: 'The four steps',
      paragraphs: ['The map is built from the top down. Each step constrains the next, so content is only added when a behaviour justifies it.'],
      table: [
        ['Step', 'Question it answers', 'Example output'],
        ['1. Goal', 'What measurable result must change?', 'Reduce billing-related repeat calls from 14% to 9% in six months'],
        ['2. Actions', 'What must people do on the job to reach it?', 'Verify the customer\'s plan before quoting; explain proration in plain words'],
        ['3. Practice', 'What realistic activity lets them rehearse each action and its decision?', 'Branching scenario: three customer billing disputes with realistic data'],
        ['4. Information', 'What is the minimum people need to do the practice?', 'One-page proration job aid; link to the policy'],
      ],
      callout: { tone: 'framework', text: 'Goal → Actions → Practice → Information. If a piece of content does not support a practice activity, question whether it belongs.' },
    },
    {
      heading: 'Writing a good goal',
      paragraphs: [
        'A good goal is a business result, not a learning outcome. "Staff will understand the new policy" is a learning intention; "refund errors drop from 6% to 2%" is a goal. The goal needs a baseline, a target, a way to measure it and a timeframe, and it must be something the organisation already tracks or can start tracking.',
        'If the stakeholder cannot name a measure, treat that as a finding: either the problem is not yet understood (go back to TNA) or it is not a priority.',
      ],
    },
    {
      heading: 'Finding the right actions',
      paragraphs: [
        'List specific, observable behaviours — what a camera would see — and then ask why each is not happening today. Barriers fall into knowledge/skill, environment (tools, process, incentives) and motivation. Only the knowledge/skill barriers are fixed by training; the others become recommendations to the business.',
        'Prioritise the actions with the biggest effect on the goal. A map with 40 actions is a sign the goal is too broad or the actions are too abstract.',
      ],
      bullets: [
        'Good action: "Ask the customer to confirm their account number before discussing charges."',
        'Weak action: "Understand the importance of data privacy."',
        'Not a training action: "Managers recognise good work" — an incentive and management problem.',
      ],
    },
    {
      heading: 'When not to build training',
      paragraphs: [
        'Action mapping often ends with "no course". If people already know how, and the barrier is a clunky tool or conflicting targets, the right deliverable is a process fix, a job aid or a conversation with management. Saying so, with evidence, is a senior skill.',
      ],
      callout: { tone: 'warning', text: 'Do not use action mapping to justify a course the stakeholder has already decided on. Its value is that it can say "training will not fix this part".' },
    },
  ],
  steps: [
    { title: 'Agree the business goal', detail: 'Name the metric, baseline, target and date. Confirm who owns the metric.' },
    { title: 'Brainstorm on-the-job actions', detail: 'Ask experts and high performers what they do differently. Write each as an observable verb phrase.' },
    { title: 'Diagnose why each action is not happening', detail: 'Knowledge, skill, tools, process, incentive or motivation? Keep only the training-addressable ones for the learning design.' },
    { title: 'Design practice for each priority action', detail: 'Use realistic scenarios and decisions with feedback that shows consequences.' },
    { title: 'Add the minimum information', detail: 'Provide reference material as job aids or just-in-time content rather than a lecture.' },
    { title: 'Agree how you will measure the goal', detail: 'Decide before launch which data will show whether the actions changed.' },
  ],
  examples: [
    {
      title: 'From "compliance course" to a map',
      body: 'A bank requested a 60-minute anti-money-laundering (AML) course after an audit finding. Mapping showed the goal was "suspicious activity reports (SARs) filed within 24 hours of detection, up from 61% to 95%". The key actions were spotting three red-flag patterns and escalating through the right channel. Interviews showed analysts knew the patterns but the escalation form needed five approvals. The solution was a simplified form (process), a 20-minute scenario practice on red flags (training) and a one-page escalation job aid. The 60-minute course was not built.',
    },
    {
      title: 'A map that removed content',
      body: 'A retailer\'s 3-hour product knowledge deck covered 140 features. The sales goal was attach-rate for accessories. Mapping reduced the required actions to asking two discovery questions and recommending from a four-item matrix. The final intervention was a 15-minute practice and a pocket card.',
    },
  ],
  templateIds: ['tpl-action-map'],
  mistakes: [
    { mistake: 'Writing the goal as a learning outcome ("learners will understand…").', fix: 'State a business measure with baseline, target and timeframe.' },
    { mistake: 'Listing topics instead of behaviours on the map.', fix: 'Each action must be observable and begin with a verb a camera could see.' },
    { mistake: 'Skipping the "why isn\'t it happening?" analysis.', fix: 'Sort barriers into skill, environment and motivation before designing anything.' },
    { mistake: 'Adding information "just in case".', fix: 'Include only what a practice activity or the job requires; move the rest to a reference.' },
  ],
  bestPractices: [
    'Co-create the map with the stakeholder and a high performer in a single workshop.',
    'Keep the map on one page so it can be reviewed in minutes.',
    'Record the barriers you found that training cannot fix, and hand them to the owner with evidence.',
    'Re-check the map after pilot data to see which actions actually moved.',
  ],
  interviewQuestions: [
    { q: 'Walk me through how you would use action mapping on a request for a customer service course.', a: 'I would first ask what result is suffering and how it is measured — say CSAT or repeat contacts — and agree a baseline and target. Then I would list the specific behaviours that drive that result, using interviews with top performers and observation. For each I would diagnose whether the barrier is skill, tools, process or motivation. I would design realistic practice only for the skill barriers, add minimal job aids, and send the others back to the business as recommendations.' },
    { q: 'What do you do if the stakeholder insists on a full course regardless of the map?', a: 'I show the map and the evidence for which actions training can and cannot affect, and propose a smaller pilot with a measure. If they still want the course I document the risk and the success measure we agreed, so the decision is transparent. I do not pretend the course will fix a barrier it cannot reach.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    order('q-am1-1', 'beginner', C, 'Order the four steps of action mapping.', ['Identify the business goal', 'List the on-the-job actions', 'Design practice activities', 'Add the minimum information'], 'Goal → Actions → Practice → Information.'),
    mc('q-am1-2', 'beginner', C, 'Which is the best example of a goal for an action map?', ['Learners will understand the returns policy', 'Reduce return-processing errors from 8% to 3% by June', 'Complete a 45-minute course on returns', 'Increase learner satisfaction with the course'], 1, 'A goal is a measurable business result with a baseline, target and date, not a learning outcome or activity.'),
    tf('q-am1-3', 'beginner', C, 'In action mapping, you should add content first and then decide what practice to build.', false, 'Practice is designed before information; information is only the minimum needed to do the practice.'),
    mc('q-am1-4', 'intermediate', C, 'Which of these is a well-written action?', ['Appreciate the value of customer feedback', 'Know the escalation policy', 'Ask the customer to confirm their account number before discussing charges', 'Be aware of data privacy'], 2, 'Good actions are specific and observable. The other options describe attitudes or knowledge states.'),
    mc('q-am1-5', 'intermediate', C, 'Mapping shows agents know the process but the CRM needs eleven clicks to log a case, and many skip it. What is the best recommendation?', ['Build a refresher course on logging cases', 'Raise the issue with the CRM owner as a process/tool fix, perhaps with a shortcut job aid', 'Add a quiz on the case-logging policy', 'Make the course mandatory'], 1, 'The barrier is the environment, not knowledge. Training will not remove an eleven-click workflow.', 'A call centre request: "agents are not logging cases properly".'),
    multi('q-am1-6', 'intermediate', C, 'Which TWO belong in step 1 of an action map?', ['A baseline and target for a business metric', 'A list of slides for the course', 'The date by which the result should be achieved', 'The names of quiz questions'], [0, 2], 'The goal step needs a measurable result and timeframe. Slides and questions are design details for later steps.'),
    fill('q-am1-7', 'beginner', C, 'Action mapping was created by Cathy ______.', ['Moore'], 'Cathy Moore described action mapping in "Map It" (2017).'),
    match('q-am1-8', 'intermediate', C, 'Match each barrier to the best response.', [['Lack of skill', 'Practice with feedback'], ['Clunky tool', 'Process or system fix'], ['Conflicting incentives', 'Management or policy change'], ['Needs a rarely used fact', 'Job aid']], 'Only some barriers are solved by training; matching the response to the barrier is the core consulting skill.'),
    mc('q-am1-9', 'advanced', C, 'A VP says "we need a 2-hour course on the new pricing". Which first response is most aligned with action mapping?', ['Agree and start the storyboard', 'Ask what result should change if people know the pricing, how it is measured, and what people must do differently', 'Ask how many slides are wanted', 'Offer an eLearning vendor list'], 1, 'Action mapping starts by turning the request into a measurable goal and observable actions.', 'The VP of Sales makes the request after a price change.'),
    dec('q-am1-10', 'decision', 'advanced', C, 'Your map has 38 actions. The deadline is eight weeks. The goal metric is win-rate on new deals.', 'What do you do?', ['Design practice for all 38 to be safe', 'Prioritise the 5–7 actions with the biggest evidence-based effect on win-rate and cover those first', 'Cut the goal to something easier', 'Split into 38 microlearning videos'], 1, 'Prioritise by impact on the goal. A smaller, focused set of actions is more likely to change behaviour than coverage of everything.'),
    tf('q-am1-11', 'intermediate', C, 'An action map can legitimately conclude that training is not part of the solution.', true, 'Identifying non-training barriers and recommending the right fix is a core purpose of the method.'),
    dec('q-am1-12', 'document-review', 'advanced', C, 'Goal: "Employees will be aware of the new expense policy." Action 1: "Understand why the policy changed." Action 2: "Know the limits."', 'What is the main problem with this map?', ['Too many actions', 'The goal and actions are not measurable or observable', 'The policy is too complex', 'There are not enough slides'], 1, 'Awareness and understanding are not observable behaviours. A better goal might be "out-of-policy expense claims fall from 12% to 4%".'),
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Start from a measurable business goal, then list observable actions.',
    'Design practice before information; add only the minimum content.',
    'Diagnose barriers: only skill gaps are fixed by training.',
    'A good map can conclude that a course is not the answer.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-on Guide to Strategic Training Design. Montesino Press.', kind: 'book' },
    { citation: 'Gilbert, T. (1978). Human Competence: Engineering Worthy Performance.', kind: 'framework' },
  ],
};
