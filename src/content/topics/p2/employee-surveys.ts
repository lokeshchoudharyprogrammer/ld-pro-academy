import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const employeeSurveys: TopicInput = {
  id: 'tna-employee-surveys',
  pathId: 'p2-tna',
  title: 'Employee Surveys',
  description: 'Design short, unbiased TNA surveys that measure frequency, confidence, barriers and context across large or distributed teams.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-stakeholder-interviews'],
  learningObjectives: [
    'Decide when an employee survey is appropriate (and when it is not) in a TNA.',
    'Write clear, unbiased survey items focused on tasks, frequency and barriers rather than wish lists.',
    'Avoid common survey pitfalls such as leading questions, double-barrelled items and low-response bias.',
  ],
  plainEnglish:
    'Surveys let you hear from hundreds of employees quickly—especially across regions or shifts. The trap is sending a generic "what courses do you want?" questionnaire, which produces a shopping list of buzzwords. Good TNA surveys ask how often people do specific tasks, where they get stuck, and what tools or support are missing.',
  sections: [
    {
      heading: 'When surveys help—and when they mislead',
      paragraphs: [
        'Surveys are best for quantifying patterns you already spotted in interviews or observation across a large, dispersed population. They are weak at uncovering root causes on their own because people report perceptions, not always what actually happens.',
      ],
      table: [
        ['Good use of a TNA survey', 'Poor use of a TNA survey'],
        ['Measuring how often tasks occur across 500 field reps', 'Replacing observation or QA data entirely'],
        ['Identifying which process steps or tools cause the most friction', 'Asking "Which of these 20 courses would you like?"'],
        ['Comparing confidence and barriers across regions or tenure bands', 'Sending a 45-question survey with no clear action'],
      ],
    },
    {
      heading: 'Writing clean survey items',
      paragraphs: [],
      bullets: [
        'Ask about behaviour and friction, not course titles: "How often do you handle escalated refunds?" instead of "Do you want customer service training?"',
        'Avoid double-barrelled questions: never ask "Is the CRM fast and easy to learn?" in one item—split speed and ease of learning.',
        'Avoid leading wording: use neutral anchors ("Never" to "Daily", or "Not at all confident" to "Very confident").',
        'Keep it under 10–12 questions (under 5 minutes) and pilot-test with 3–4 real employees first.',
        'Include one or two open-ended questions at the end: "What slows you down most when doing [task]?"',
      ],
      callout: { tone: 'warning', text: 'Watch for non-response bias: if only 18% respond, the busiest or most frustrated frontline staff may be missing. Always report response rate and segment breakdown.' },
    },
    {
      heading: 'Triangulating survey results',
      paragraphs: [
        'Treat survey responses as one signal among several. If 80% of respondents rate themselves "highly confident" in compliance, yet audit failures are rising, that gap between confidence and reality is itself a critical TNA finding.',
      ],
    },
  ],
  steps: [
    { title: 'Define what decisions the survey will inform', detail: 'Only include questions whose answers will actually change your recommendation.' },
    { title: 'Draft task, barrier and demographic items', detail: 'Include role, tenure and region so you can segment results.' },
    { title: 'Eliminate leading and double-barrelled items', detail: 'Check every question for clarity, single focus and neutral scale.' },
    { title: 'Pilot with 3–5 target employees', detail: 'Time it and fix any confusing terms before sending to everyone.' },
    { title: 'Launch with clear purpose and deadline', detail: 'Explain how data will be used, keep responses anonymous where possible, and send one reminder.' },
    { title: 'Cross-check against objective data', detail: 'Compare survey patterns with QA logs, interviews or observation.' },
  ],
  examples: [
    {
      title: 'Replacing a course wish-list with a task-friction survey',
      body: 'An L&D team initially drafted a survey asking 600 clinic coordinators to rate 15 course topics from 1 to 5. Instead, they redesigned it into an 8-question survey asking how often coordinators handled 6 core scheduling tasks, where errors occurred, and what slowed them down. Results showed 72% of delays came from a single insurance-verification screen—pointing to a 1-page job aid and an IT fix rather than a 15-topic curriculum.',
    },
  ],
  templateIds: ['tpl-tna-questionnaire'],
  mistakes: [
    { mistake: 'Asking "What training would you like?" as the main question.', fix: 'Ask about job tasks, frequency, difficulty and workplace barriers.' },
    { mistake: 'Writing double-barrelled items ("Is your manager supportive and knowledgeable?").', fix: 'Split into two separate items so answers are unambiguous.' },
    { mistake: 'Sending a 30-minute survey without piloting.', fix: 'Keep it under 5 minutes and test with 3–5 performers first.' },
  ],
  bestPractices: [
    'Always collect role, tenure and location/team (without identifying individuals) so you can segment.',
    'Explain why the survey matters and share back a summary of what you heard and what will change.',
    'Never treat self-reported skill as proof without checking performance data.',
  ],
  interviewQuestions: [
    { q: 'How do you design an employee survey for a TNA so it does not become a course wish-list?', a: 'I anchor questions to specific job tasks, frequency, confidence and environmental barriers rather than asking what courses people want. I keep it under 5 minutes, include segmentation fields like tenure and team, pilot it first, and triangulate results with QA data and interviews.' },
    { q: 'What are the biggest flaws you look for when reviewing a draft TNA survey?', a: 'Leading questions, double-barrelled items that ask two things at once, missing "not applicable" options, overly long questionnaires that cause drop-off, and failing to segment by role or tenure.' },
  ],
  questions: [
    mc('q-tna-es-1', 'beginner', C, 'When is an employee survey most useful in a TNA?', ['When you want to replace all interviews and observation', 'When you need to quantify task frequency, confidence and barriers across a large or dispersed group', 'When only 4 people do the job', 'When you already know the exact course title'], 1, 'Surveys scale well across large or distributed teams to quantify patterns and segment differences.'),
    tf('q-tna-es-2', 'beginner', C, 'Asking employees "Which of these 12 courses do you want?" is the best way to identify performance gaps.', false, 'Course wish-lists capture preferences, not root causes or actual performance gaps.'),
    mc('q-tna-es-3', 'intermediate', C, 'What is wrong with the survey item: "Is the new billing tool fast and easy to use?"', ['It is too short', 'It is double-barrelled—it asks about two separate things (speed and ease of use) at once', 'It uses a neutral scale', 'It is anonymous'], 1, 'A tool can be fast yet hard to use; double-barrelled items produce muddy data.'),
    multi('q-tna-es-4', 'intermediate', C, 'Which THREE practices improve TNA survey quality?', ['Piloting with 3–5 target employees before launch', 'Including role, tenure and team for segmentation', 'Keeping completion time under 5 minutes', 'Making every question mandatory including 10 long essays'], [0, 1, 2], 'Piloting, segmentation fields and brevity improve response rate and data quality.'),
    match('q-tna-es-5', 'intermediate', C, 'Match the survey flaw to its consequence.', [['Leading question', 'Pushes respondents toward the answer you want'], ['Double-barrelled item', 'Mixes two issues so you cannot tell which one failed'], ['Non-response bias', 'Busiest or most affected groups are missing from results'], ['No segmentation fields', 'Hides which teams or tenure bands actually have the gap']], 'Each flaw distorts interpretation in a specific way.'),
    fill('q-tna-es-6', 'beginner', C, 'Before launching a TNA survey to 500 employees, you should ______ it with 3–5 representative users to catch confusing wording.', ['pilot', 'test'], 'Piloting catches unclear jargon, broken logic and overly long completion times.'),
    order('q-tna-es-7', 'intermediate', C, 'Order the steps for running a TNA employee survey.', ['Define the decisions the survey will inform', 'Draft neutral task, barrier and segmentation items', 'Pilot-test with a small sample and refine', 'Launch with clear purpose and anonymity', 'Triangulate findings with objective performance data'], 'Start with purpose, draft clean items, pilot, launch, then triangulate.'),
    dec('q-tna-es-8', 'decision', 'advanced', C, 'A TNA survey gets an 18% response rate, mostly from headquarters staff, while field technicians barely replied.', 'How should you handle the results?', ['Present the 18% as representative of the whole company', 'Flag the response bias, avoid generalising to field technicians, and run quick shift-huddle interviews or observation with field teams', 'Delete the survey and guess', 'Force field technicians to retake it without explanation'], 1, 'Low, skewed response rates cannot represent missing groups; supplement with targeted field methods.'),
    tf('q-tna-es-9', 'intermediate', C, 'If survey respondents report high confidence in a task while audit errors are high, the survey was useless.', false, 'That mismatch—high confidence paired with high errors—is a valuable finding showing blind spots or unclear standards.'),
    dec('q-tna-es-10', 'document-review', 'advanced', C, 'Draft item: "Don\'t you agree that our outdated CRM makes onboarding harder than it should be?" (Strongly Agree – Strongly Disagree).', 'What is the main flaw in this item?', ['It is too specific', 'It is a leading question that biases respondents toward agreeing', 'It lacks a demographic field', 'It uses a 5-point scale'], 1, '"Don\'t you agree" and "outdated" push respondents toward agreement instead of measuring neutrally.'),
  ],
  caseStudyReferences: ['cs-global-rollout', 'cs-customer-support'],
  keyTakeaways: [
    'Use surveys to quantify task frequency, friction and barriers across large groups—not to collect course wish-lists.',
    'Write neutral, single-focus items, pilot-test them, and include segmentation fields.',
    'Always report response rates and triangulate perceptions against objective performance data.',
  ],
  references: [
    { citation: 'Fowler, F. J. (2014). Survey Research Methods (5th ed.). SAGE.', kind: 'book' },
    { citation: 'Phillips, P. P. & Phillips, J. J. (2016). Handbook of Training Evaluation and Measurement Methods (4th ed.). Routledge.', kind: 'book' },
  ],
};
