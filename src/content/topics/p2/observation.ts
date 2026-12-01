import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const observation: TopicInput = {
  id: 'tna-observation',
  pathId: 'p2-tna',
  title: 'Observation',
  description: 'Watch real work happen—in person, on screen or via recorded calls—to see what people actually do rather than what they say they do.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-task-analysis'],
  learningObjectives: [
    'Explain why direct observation reveals gaps that interviews and surveys miss.',
    'Choose between live shadowing, screen/call recording review and structured checklists.',
    'Minimise the Hawthorne effect so observed work reflects normal conditions.',
  ],
  plainEnglish:
    'People do not always do what they think they do—or what the SOP says they do. Observation means watching real work as it happens: sitting beside a support agent, shadowing a technician, or listening to recorded sales calls. Five hours of observation often reveals more than five weeks of meetings.',
  sections: [
    {
      heading: 'Why observation is the truth-teller of TNA',
      paragraphs: [
        'In interviews, people describe the ideal process or the parts they remember. In surveys, they report perceptions. Observation shows actual sequence, tool friction, interruptions, workarounds (like sticky notes on monitors) and tacit shortcuts.',
      ],
      table: [
        ['Method', 'Best for', 'Watch-out'],
        ['Live job shadowing', 'Physical tasks, multi-tool workflows, workplace environment', 'Observer presence can alter behaviour initially'],
        ['Recorded calls / screen captures', 'Customer service, sales, software workflows', 'Need consent and privacy compliance; misses physical desk context'],
        ['Structured checklist observation', 'Comparing multiple performers against a standard', 'Keep checklist simple so you do not miss unexpected causes'],
        ['Contextual inquiry (watch + ask)', 'Understanding *why* someone clicked or paused at a step', 'Save deep questions for natural pauses so you do not break flow'],
      ],
    },
    {
      heading: 'Handling the Hawthorne effect',
      paragraphs: [
        'People often work more carefully when they know they are being watched (commonly referred to as the Hawthorne effect). Reduce distortion by:',
      ],
      bullets: [
        'Explaining clearly that you are studying the *process and tools*, not grading the individual.',
        'Observing long enough (or across multiple sessions) for normal habits to return.',
        'Observing both top performers and typical/newer performers to see what distinguishes excellence.',
        'Reviewing existing recorded calls or system logs alongside live shadowing.',
      ],
      callout: { tone: 'tip', text: 'Look at the desk and screen edges: laminated cheat sheets, personal spreadsheets and handwritten sticky notes are giant neon signs pointing to missing job aids or broken systems.' },
    },
    {
      heading: 'Sampling across shifts and performers',
      paragraphs: [
        'Do not watch only one top performer on a quiet Tuesday morning. Observe across different shifts, peak hours and experience levels so you see how stress, interruptions and system load affect real execution.',
      ],
    },
  ],
  steps: [
    { title: 'Agree on scope, consent and privacy', detail: 'Clear observation with managers, staff and any customer-privacy rules.' },
    { title: 'Build a light observation guide', detail: 'Note key steps, tools, handoffs, interruptions and error points to watch for.' },
    { title: 'Put the performer at ease', detail: 'Clarify this is confidential process discovery, not a performance appraisal.' },
    { title: 'Observe silently, then ask at natural pauses', detail: 'Note workarounds, delays and tool friction without interrupting live work.' },
    { title: 'Compare top vs average performers', detail: 'Identify the specific behaviours and cues that make top performers faster or more accurate.' },
  ],
  examples: [
    {
      title: 'Sticky notes on the monitor',
      body: 'An L&D analyst shadowed 6 hospital intake coordinators after managers reported "slow patient check-in". Interviews had blamed "lack of software training". Observation showed every coordinator had 4–5 sticky notes around their monitor with insurance plan codes because the software dropdown only showed cryptic 3-letter abbreviations. Adding plain-English labels in the dropdown and a one-page desk card cut check-in time by 35%.',
    },
  ],
  templateIds: ['tpl-skills-gap-matrix', 'tpl-root-cause'],
  mistakes: [
    { mistake: 'Jumping in to correct the employee mid-task.', fix: 'Stay in discovery mode unless there is an immediate safety risk.' },
    { mistake: 'Observing only one star performer.', fix: 'Observe a mix of high, average and newer performers across different shifts.' },
    { mistake: 'Treating observation as a surprise audit.', fix: 'Be transparent about purpose and keep individual observations confidential.' },
  ],
  bestPractices: [
    'Always look for informal workarounds (spreadsheets, sticky notes, Slack pings to peers).',
    'Pair live observation with a brief debrief: "I noticed you opened Excel there—what was missing in the main system?"',
    'Respect customer PII and recording policies when observing live calls or screens.',
  ],
  interviewQuestions: [
    { q: 'Why do you include observation in a TNA if you already interviewed managers and SMEs?', a: 'Managers and SMEs describe how the job is supposed to work or what they assume happens. Observation shows what actually happens—including tool friction, interruptions and informal workarounds that nobody mentions in a meeting.' },
    { q: 'How do you reduce observer bias or the Hawthorne effect?', a: 'I reassure performers that I am evaluating the process and tools rather than grading them, observe across multiple shifts and performers, and combine live shadowing with existing recorded calls or system logs.' },
  ],
  questions: [
    mc('q-tna-ob-1', 'beginner', C, 'What unique value does observation add to a TNA compared with interviews and surveys?', ['It is always faster than sending a survey', 'It shows actual on-the-job behaviour, tool friction and workarounds rather than just perceptions', 'It eliminates the need for business metrics', 'It guarantees 100% statistical significance'], 1, 'Observation reveals what people actually do in real conditions, including unspoken workarounds.'),
    tf('q-tna-ob-2', 'beginner', C, 'During TNA observation, you should immediately interrupt and coach the employee every time they make a mistake.', false, 'Interrupting turns discovery into an audit and alters natural behaviour; stay in observation mode unless safety is at risk.'),
    mc('q-tna-ob-3', 'intermediate', C, 'You notice three employees keeping personal Excel trackers alongside the official ERP system. What does this usually signal?', ['They love spreadsheets', 'A tool, process or information gap in the official system', 'A need for advanced Excel macros training', 'An attitude problem'], 1, 'Shadow spreadsheets and sticky notes almost always signal friction or missing info in the primary tool.'),
    multi('q-tna-ob-4', 'intermediate', C, 'Which THREE steps help minimise the Hawthorne effect during observation?', ['Clarifying you are studying the process, not grading the individual', 'Observing long enough for normal routines to settle', 'Supplementing live shadowing with recorded calls or logs', 'Telling staff their bonus depends on the observation'], [0, 1, 2], 'Reassurance, sufficient duration and recorded samples reduce performance distortion.'),
    match('q-tna-ob-5', 'intermediate', C, 'Match each observation method to its best use case.', [['Live job shadowing', 'Physical tasks and desk/environment context'], ['Recorded call review', 'Sales or support conversations at scale'], ['Contextual inquiry', 'Asking why a step happened right after a pause'], ['Top vs average comparison', 'Spotting what high performers do differently']], 'Each observation approach fits different work contexts.'),
    fill('q-tna-ob-6', 'beginner', C, 'The tendency of people to change their behaviour when they know they are being watched is commonly called the ______ effect.', ['Hawthorne'], 'The Hawthorne effect is reduced by building trust and observing over realistic periods.'),
    order('q-tna-ob-7', 'intermediate', C, 'Order the steps for a TNA observation.', ['Agree on scope, consent and privacy rules', 'Prepare a light observation guide', 'Reassure the performer that it is process discovery', 'Observe silently and note workarounds/friction', 'Debrief at natural pauses and compare across performers'], 'Align on consent, prepare a guide, build trust, observe, then debrief and compare.'),
    dec('q-tna-ob-8', 'decision', 'advanced', C, 'You have budget to observe 4 people for a TNA of a 200-person support team.', 'Who should you select?', ['4 managers', '2 top performers and 2 average or newer performers across different shifts', 'The 4 longest-tenured friends of the sponsor', '4 people from HR'], 1, 'Comparing top performers with average/newer performers across shifts reveals both excellence and common stumbling blocks.'),
    tf('q-tna-ob-9', 'intermediate', C, 'You do not need consent or privacy checks before reviewing recorded customer calls for a TNA.', false, 'Always follow privacy, PII and recording-consent rules.'),
    dec('q-tna-ob-10', 'case', 'advanced', C, 'During shadowing, a technician pauses for 3 minutes mid-repair to walk across the floor and ask a colleague for a torque spec.', 'What does this observation point to?', ['The technician lacks motivation', 'A point-of-need information / job-aid gap at the workstation', 'A need for a 2-hour lecture on teamwork', 'Too many breaks'], 1, 'Having to leave the workstation for a lookup spec is a classic point-of-need job aid opportunity.'),
  ],
  caseStudyReferences: ['cs-manufacturing-safety', 'cs-call-center-quality'],
  keyTakeaways: [
    'Observation uncovers real workflows, interruptions and workarounds that interviews miss.',
    'Watch for sticky notes, shadow spreadsheets and repeated peer questions—they signal system or job-aid gaps.',
    'Compare top and average performers while keeping observations confidential and non-punitive.',
  ],
  references: [
    { citation: 'Rossett, A. (2009). First Things Fast: A Handbook for Performance Analysis (2nd ed.). Pfeiffer.', kind: 'book' },
    { citation: 'Beyer, H. & Holtzblatt, K. (1998). Contextual Design: Defining Customer-Centered Systems. Morgan Kaufmann.', kind: 'book' },
  ],
};
