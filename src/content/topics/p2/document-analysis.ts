import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const documentAnalysis: TopicInput = {
  id: 'tna-document-analysis',
  pathId: 'p2-tna',
  title: 'Document Analysis',
  description: 'Extract hard evidence from SOPs, QA scorecards, support tickets, error logs and old training materials before booking anyone\'s calendar.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 15,
  prerequisites: ['tna-what-is-tna'],
  learningObjectives: [
    'Identify which existing workplace documents provide reliable TNA evidence.',
    'Spot discrepancies between documented procedures (SOPs) and actual work.',
    'Use document analysis to prepare sharper interview and observation questions.',
  ],
  plainEnglish:
    'Before you ask busy SMEs for their time, read what the organisation already has on file: SOPs, QA rubrics, customer complaint logs, audit findings, LMS completion data and old slide decks. Document Analysis gives you baseline facts quickly and stops you from asking basic questions that are already written down.',
  sections: [
    {
      heading: 'What documents to collect (and what each reveals)',
      paragraphs: [],
      table: [
        ['Document type', 'What it reveals', 'Watch-out'],
        ['SOPs & policy manuals', 'The official "desired" process and standards', 'Often outdated—check whether people actually follow them'],
        ['QA scorecards & audit logs', 'Exact error categories, frequency and affected teams', 'Verify scoring consistency across auditors'],
        ['Helpdesk / IT / customer tickets', 'Where users or customers get stuck repeatedly', 'Tickets show symptoms; still need root cause'],
        ['Existing training & job aids', 'What is currently taught and what is missing or bloated', 'Old decks may contain legacy rules'],
        ['HR / onboarding / attrition data', 'Time-to-productivity and early-tenure drop-off', 'Multiple causes affect attrition beyond training'],
      ],
    },
    {
      heading: 'The SOP vs reality gap',
      paragraphs: [
        'One of the highest-value checks in Document Analysis is comparing the official SOP against QA error logs and live work. Often the SOP itself is 40 pages long, buried in an intranet folder, or contradicts a recent policy email—making it unusable at the point of work.',
      ],
      callout: { tone: 'tip', text: 'Do Document Analysis *before* stakeholder and SME interviews. Walking into an interview having read the last quarter\'s error log builds instant credibility and lets you ask deeper questions.' },
    },
    {
      heading: 'Turning document findings into fieldwork questions',
      paragraphs: [
        'Use anomalies in the documents—such as a sudden spike in ticket volume after a policy update or a mismatch between two SOPs—as concrete prompts in interviews and observation rather than asking open-ended "what\'s wrong?" questions.',
      ],
    },
  ],
  steps: [
    { title: 'Request key artefacts early', detail: 'Ask the sponsor for SOPs, QA rubrics, error/ticket logs and existing training.' },
    { title: 'Check dates, owners and currency', detail: 'Flag outdated documents or conflicting versions immediately.' },
    { title: 'Quantify recurring error patterns', detail: 'Group audit findings or support tickets by category, team and tenure.' },
    { title: 'Audit existing training against job tasks', detail: 'Check whether current courses teach theory while ignoring common failure points.' },
    { title: 'List hypotheses for interviews and observation', detail: 'Turn document gaps and contradictions into targeted questions.' },
  ],
  examples: [
    {
      title: 'Finding the real culprit in QA logs and SOPs',
      body: 'Before interviewing any SMEs for a banking compliance TNA, an instructional designer reviewed 6 months of internal audit exceptions and the 35-page KYC SOP. Two findings jumped out: 62% of exceptions occurred on one specific beneficial-ownership check, and the SOP still referenced an old screen name retired 8 months earlier. That single 2-hour document review shaped the entire interview guide.',
    },
  ],
  templateIds: ['tpl-tna-report', 'tpl-root-cause'],
  mistakes: [
    { mistake: 'Assuming the written SOP reflects how the job is actually done.', fix: 'Verify SOPs against live observation and recent error logs.' },
    { mistake: 'Drowning in 500 pages of documentation without a focus.', fix: 'Skim for standards, decision rules and top error categories tied to the business goal.' },
    { mistake: 'Treating old training slides as authoritative truth.', fix: 'Cross-check old training against current policies and operational owners.' },
  ],
  bestPractices: [
    'Review performance/error documents before scheduling SME time.',
    'Check version dates and look for "shadow" policy updates sent via email or chat.',
    'Use document findings to formulate specific hypotheses to test in interviews.',
  ],
  interviewQuestions: [
    { q: 'Which documents do you ask for first at the start of a TNA?', a: 'I ask for three sets: performance evidence (QA scorecards, error logs, complaint tickets), standard definitions (SOPs, rubrics, job descriptions), and current learning materials. Reviewing them upfront saves SME time and grounds interviews in real data.' },
    { q: 'What is the main limitation of relying only on SOPs during a TNA?', a: 'SOPs describe the intended process, which is often outdated, overly dense or ignored in practice. You must verify SOPs against error logs and live observation.' },
  ],
  questions: [
    mc('q-tna-da-1', 'beginner', C, 'When in a TNA is Document Analysis best performed?', ['Only after the course is built', 'Early—before stakeholder and SME interviews', 'Instead of talking to any performers', 'Only during final evaluation'], 1, 'Doing Document Analysis early builds context, saves SME time and sharpens interview questions.'),
    tf('q-tna-da-2', 'beginner', C, 'Written SOPs can always be trusted as an accurate picture of how work is currently performed.', false, 'SOPs are frequently outdated or bypassed; verify them against actual work and error logs.'),
    mc('q-tna-da-3', 'intermediate', C, 'Which document is most useful for spotting the exact error categories and teams driving a quality problem?', ['The company mission statement', 'QA scorecards and audit exception logs', 'An LMS brochure', 'A generic job posting'], 1, 'QA scorecards and audit logs show concrete error types, frequencies and segments.'),
    multi('q-tna-da-4', 'intermediate', C, 'Which THREE things should you check when auditing an existing SOP or training deck?', ['Last updated date and document owner', 'Whether it matches current tools and policies', 'Whether it covers the top recurring error points', 'The designer\'s favourite font'], [0, 1, 2], 'Currency, alignment with real tools/policies and coverage of real errors are critical checks.'),
    match('q-tna-da-5', 'intermediate', C, 'Match each document type to what it mainly reveals in a TNA.', [['SOPs & policies', 'Official desired standards and steps'], ['QA / audit logs', 'Recurring error patterns and affected segments'], ['Support / IT tickets', 'Where users or customers repeatedly get stuck'], ['Existing training decks', 'What is currently taught and what is outdated']], 'Different documents illuminate desired state, actual errors, friction and current instruction.'),
    fill('q-tna-da-6', 'beginner', C, 'Reviewing existing SOPs, audit logs and support tickets as part of a TNA is called ______ analysis.', ['document'], 'Document analysis (or extant data analysis) mines existing records before primary fieldwork.'),
    order('q-tna-da-7', 'intermediate', C, 'Order the steps of Document Analysis.', ['Request SOPs, QA logs, tickets and existing training', 'Check version dates and currency', 'Quantify top recurring error or friction categories', 'Compare current training against real failure points', 'Turn gaps into targeted interview and observation questions'], 'Gather artefacts, verify currency, quantify patterns, audit existing training, then form fieldwork questions.'),
    dec('q-tna-da-8', 'decision', 'advanced', C, 'You discover three conflicting versions of a refund policy: one in the LMS, one on the intranet, and a newer one in an email from last month.', 'What is your most important TNA finding so far?', ['Learners are not paying attention', 'Version-control and single-source-of-truth confusion is causing inconsistent execution', 'You should add all three versions to a new quiz', 'Delete the intranet entirely'], 1, 'Conflicting official documents guarantee inconsistent performance until a single source of truth is established.'),
    tf('q-tna-da-9', 'intermediate', C, 'Helpdesk tickets show where people get stuck, though you may still need interviews or observation to confirm the root cause.', true, 'Tickets capture symptoms and frequency; pairing them with interviews or observation confirms why errors happen.'),
    dec('q-tna-da-10', 'case', 'advanced', C, 'An SME cancels your 1-hour interview twice because they are swamped. You have not yet reviewed the last 90 days of QA error logs or the current SOP.', 'What should you do while waiting?', ['Do nothing until the SME is free', 'Complete Document Analysis on the QA logs and SOP so you can send a focused 15-minute verification list instead', 'Guess the course outline from the job title', 'Escalate to the CEO immediately'], 1, 'Doing Document Analysis first respects SME time and turns a vague 60-minute meeting into a sharp 15-minute check.'),
  ],
  caseStudyReferences: ['cs-banking-compliance', 'cs-customer-support'],
  keyTakeaways: [
    'Mine SOPs, QA logs, support tickets and existing training early—before booking SMEs.',
    'Never assume the written SOP matches reality; check dates and compare with live work.',
    'Use document patterns to sharpen interview and observation questions.',
  ],
  references: [
    { citation: 'Rossett, A. (2009). First Things Fast: A Handbook for Performance Analysis (2nd ed.). Pfeiffer.', kind: 'book' },
    { citation: 'Bowen, G. A. (2009). Document analysis as a qualitative research method. Qualitative Research Journal, 9(2), 27–40.', kind: 'framework' },
  ],
};
