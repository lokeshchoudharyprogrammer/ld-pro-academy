import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amMeasuringBehavior: TopicInput = {
  id: 'am-measuring-behavior',
  pathId: 'p3-action-mapping',
  title: 'Measuring Behavior Change',
  description: 'Check whether people actually perform the mapped actions on the job—and whether those actions move the central business goal.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-mapping-actions', 'am-business-outcomes'],
  learningObjectives: [
    'Plan practical ways to measure on-the-job behaviour change (Kirkpatrick Level 3) after launch.',
    'Connect behaviour metrics back to the central business goal (Level 4) from the action map.',
    'Diagnose why behaviour failed to change even when learners liked the training.',
  ],
  plainEnglish:
    'Action Mapping does not end when you publish a course. Because your map named specific observable behaviours and a business goal, you already know exactly what to check 30–90 days later: are people actually doing those actions on the job, and did the business metric move? If not, you diagnose whether it is a skill issue or a workplace barrier.',
  sections: [
    {
      heading: 'Why behaviour measurement is built into Action Mapping',
      paragraphs: [
        'Traditional courses struggle to measure Level 3 (behaviour) because they started with vague objectives like "understand customer service". An action map starts with camera-test behaviours, making observation and QA checks straightforward.',
      ],
      table: [
        ['Method', 'Best for', 'Practical tip'],
        ['Existing QA / audit rubrics', 'Call centres, compliance, healthcare, finance', 'Add 1–2 items matching the mapped actions to existing QA forms'],
        ['System / CRM logs', 'Software adoption, ticketing, sales hygiene', 'Track actual field completion or error rates rather than logins'],
        ['Manager spot-check', 'Field work, retail, safety, leadership habits', 'Give managers a 3-question 5-minute observation checklist'],
        ['30/60/90-day pulse check', 'Distributed teams without QA logs', 'Ask specific behaviour-frequency questions, paired with manager view'],
      ],
    },
    {
      heading: 'What to do when behaviour does NOT change',
      paragraphs: [
        'If 90% of learners passed your scenario practice yet on-the-job behaviour stayed flat, do not immediately build more training. Check the transfer environment:',
      ],
      bullets: [
        'Did managers reinforce the new behaviour—or tell staff to go back to the old shortcut?',
        'Did the promised tool or process fix actually ship?',
        'Are learners forgetting a rare step because the job aid is hard to find at the moment of need?',
        'Was the practice too easy or disconnected from real job pressure?',
      ],
      callout: { tone: 'tip', text: 'Measure early (around 30 days) on a small sample so you can catch transfer blockers and adjust while momentum is still alive.' },
    },
    {
      heading: 'Closing the loop with the sponsor',
      paragraphs: [
        'Report both behaviour change (Level 3) and business outcome movement (Level 4) side by side, honestly noting any non-training fixes or external factors that contributed. That turns L&D into a trusted business partner.',
      ],
    },
  ],
  steps: [
    { title: 'Turn mapped actions into 2–4 observable indicators', detail: 'Pick the critical behaviours from your action map to track post-launch.' },
    { title: 'Embed into existing workflows where possible', detail: 'Piggyback on QA rubrics, CRM reports or safety walks instead of creating heavy new admin.' },
    { title: 'Check baseline vs 30/60/90-day behaviour', detail: 'Compare pre-launch and post-launch rates on the same sample rules.' },
    { title: 'Compare behaviour trends against the business KPI', detail: 'Verify whether doing the actions actually moved the central business goal.' },
    { title: 'Diagnose and iterate if flat', detail: 'Check manager coaching, job-aid access and environmental barriers before rebuilding training.' },
  ],
  examples: [
    {
      title: 'Piggybacking on QA to prove behaviour change',
      body: 'After launching a 20-minute scenario module and job aid on billing-dispute handling, L&D added two binary checks to the existing weekly QA scorecard: (1) verified plan tier before quoting, and (2) explained proration using the plain-English template. Within 45 days, adherence rose from 41% to 86% across audited calls, and billing-related repeat calls dropped from 14% to 9.5%.',
    },
  ],
  templateIds: ['tpl-evaluation-plan', 'tpl-action-map'],
  mistakes: [
    { mistake: 'Stopping measurement at LMS completions and smile sheets.', fix: 'Track at least one observable behaviour indicator and the business KPI.' },
    { mistake: 'Building a 40-question manager observation form nobody has time to use.', fix: 'Keep manager spot-checks to 3–5 concrete items taking under 5 minutes.' },
    { mistake: 'Waiting 12 months to check whether behaviour changed.', fix: 'Sample early at 30 days so you can fix transfer blockers quickly.' },
  ],
  bestPractices: [
    'Agree on behaviour metrics and data owners *before* launch, right when signing off the action map.',
    'Use existing QA, CRM or safety data first; only add lightweight spot-checks where gaps remain.',
    'Share honest results—including what did not stick and why—with sponsors.',
  ],
  interviewQuestions: [
    { q: 'How does Action Mapping make measuring behaviour change easier?', a: 'Because step 2 already defined specific, camera-test behaviours tied to a business goal. You simply convert the top 2–4 behaviours into checks on existing QA scorecards, system logs or short manager spot-checks.' },
    { q: 'What do you check first if learners performed well in training scenarios, but on-the-job behaviour did not change?', a: 'I check the work environment: manager reinforcement, competing KPIs, whether promised tool fixes shipped, and whether job aids are accessible right at the moment of need.' },
  ],
  assignmentId: 'asg-evaluation',
  questions: [
    mc('q-am-mb-1', 'beginner', C, 'Why does Action Mapping make Level 3 (behaviour) measurement more straightforward?', ['It adds longer final exams', 'Step 2 already defined specific, observable job behaviours rather than vague "understanding"', 'It requires 50-question surveys', 'It tracks LMS click counts'], 1, 'Observable camera-test actions translate directly into QA items, system logs or spot-checks.'),
    tf('q-am-mb-2', 'beginner', C, 'If learners score well in training scenarios but do not change behaviour on the job, the first step is always to double the length of the course.', false, 'Check transfer blockers first: manager reinforcement, incentives, tool fixes and job-aid accessibility.'),
    mc('q-am-mb-3', 'intermediate', C, 'What is usually the lowest-friction way to measure behaviour change in a call centre or compliance team?', ['Creating a separate 40-item weekly survey', 'Adding 2–3 specific behaviour checks to existing QA audit scorecards', 'Following every agent with a video camera all day', 'Counting LMS logins'], 1, 'Piggybacking on existing QA audits avoids extra admin and uses an established sampling process.'),
    multi('q-am-mb-4', 'intermediate', C, 'Which THREE are valid ways to measure on-the-job behaviour change?', ['Existing QA or safety audit checklists', 'CRM or software workflow completion logs', 'Short 3-item manager observation spot-checks', 'Course completion certificates'], [0, 1, 2], 'QA audits, system logs and manager spot-checks observe real work; certificates only track completion.'),
    match('q-am-mb-5', 'intermediate', C, 'Match each post-launch finding to the most likely action.', [['Behaviour up, business KPI flat', 'Check whether the mapped actions truly drive the KPI or if external factors shifted'], ['Behaviour flat, scenario scores high', 'Check manager reinforcement, incentives or tool blockers'], ['Behaviour up, KPI up', 'Document impact, share with sponsor, and maintain reinforcement']], 'Comparing Level 3 and Level 4 together guides smart iteration.'),
    fill('q-am-mb-6', 'beginner', C, 'In Kirkpatrick\'s model, measuring on-the-job behaviour change corresponds to Level ______.', ['3', 'three'], 'Level 3 measures whether learners apply trained behaviours on the job.'),
    order('q-am-mb-7', 'intermediate', C, 'Order the steps for measuring behaviour change after an Action-Mapped launch.', ['Convert priority mapped actions into 2–4 observable indicators', 'Embed indicators into QA, system logs or short spot-checks', 'Compare 30/60/90-day data against pre-launch baseline', 'Compare behaviour trends against the central business KPI', 'Diagnose transfer blockers if behaviour stays flat'], 'Define indicators, embed in workflows, compare to baseline, link to KPI, and diagnose gaps.'),
    dec('q-am-mb-8', 'decision', 'advanced', C, '30 days after launching a sales discovery lab, CRM logs show reps are still skipping discovery notes, even though role-play scores were strong.', 'What should you do first?', ['Rebuild the discovery lab with more slides', 'Interview 4 reps and 2 sales managers to see what is blocking note-taking (e.g. CRM friction or manager coaching focus)', 'Cancel the CRM', 'Send the same module again'], 1, 'Diagnose the transfer blocker in the real workflow before assuming more training is needed.'),
    tf('q-am-mb-9', 'intermediate', C, 'Checking behaviour at 30 days on a sample lets you catch and fix transfer blockers while momentum is still high.', true, 'Early sampling catches environmental or coaching gaps before habits harden.'),
    dec('q-am-mb-10', 'case', 'advanced', C, 'A hospital tracks hand-hygiene compliance via covert unit spot-checks (up from 62% to 88%) and central-line infection rates (down 30%) after a targeted campaign.', 'What do these two measures represent?', ['Level 1 reaction and Level 2 learning', 'Level 3 behaviour change (spot-checks) and Level 4 business/clinical outcome (infection rates)', 'Two vanity metrics', 'Activity outputs only'], 1, 'Spot-checks measure on-the-job behaviour (L3) and infection rates measure organisational impact (L4).'),
  ],
  caseStudyReferences: ['cs-call-center-quality', 'cs-healthcare-onboarding'],
  keyTakeaways: [
    'Convert your action map\'s camera-test behaviours into 2–4 practical post-launch checks.',
    'Use existing QA rubrics, system logs or short manager spot-checks rather than heavy new surveys.',
    'If behaviour stays flat despite good practice scores, investigate transfer climate and environmental blockers.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
    { citation: 'Kirkpatrick, J. D. & Kirkpatrick, W. K. (2016). Kirkpatrick\'s Four Levels of Training Evaluation. ATD Press.', kind: 'framework' },
  ],
};
