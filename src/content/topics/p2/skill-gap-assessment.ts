import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const skillGapAssessment: TopicInput = {
  id: 'tna-skill-gap-assessment',
  pathId: 'p2-tna',
  title: 'Skill Gap Assessment',
  description: 'Measure current capability against required proficiency across teams to produce a clear, heat-mapped skill gap matrix.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-competency-mapping', 'tna-person-analysis'],
  learningObjectives: [
    'Combine multiple assessment methods (work samples, manager ratings, self-checks) to measure skill gaps accurately.',
    'Build and interpret a skills gap matrix by team, role and severity.',
    'Avoid common rating biases such as leniency, halo effect and self-rating inflation.',
  ],
  plainEnglish:
    'Once you know what skills a role needs (from Task Analysis and Competency Mapping), a Skill Gap Assessment measures where people actually stand today. Put the results in a simple matrix—rows for people or teams, columns for critical skills—and the biggest gaps jump right off the page.',
  sections: [
    {
      heading: 'Choosing the right assessment method',
      paragraphs: [
        'Different skills require different ways of measuring current capability:',
      ],
      table: [
        ['Method', 'Best for', 'Bias / limitation'],
        ['Work sample / simulation', 'Technical, software, writing, call-handling skills', 'Higher effort to score; use clear rubrics'],
        ['Manager rubric rating', 'Observable daily behaviours across a team', 'Leniency/strictness and halo bias across managers'],
        ['Scenario-based diagnostic quiz', 'Decision-making and policy application at scale', 'Tests knowing what to choose, not live execution fluency'],
        ['Self-assessment', 'Perceived confidence and spotting where staff *feel* stuck', 'Poor standalone indicator of actual competence'],
      ],
    },
    {
      heading: 'Reading a Skills Gap Matrix',
      paragraphs: [
        'For each cell, calculate the gap: Required Level minus Current Level. Pay attention to both the size of the gap and the criticality of the skill:',
      ],
      bullets: [
        'Widespread gap (e.g. 70% of team below target on a new tool) → cohort-wide training or workflow support.',
        'Localised gap (e.g. one region or 0–90 day hires) → targeted coaching or onboarding fix.',
        'Single-person gap → individual coaching or mentoring, not a course.',
        'Zero gap on a requested skill → push back with evidence and redirect budget elsewhere.',
      ],
      callout: { tone: 'tip', text: 'Calibrate manager ratings before trusting them: give managers 2 sample cases to score together so "Level 2" means the same thing in every region.' },
    },
    {
      heading: 'Turning assessment results into targeted action',
      paragraphs: [
        'Never stop at a colour-coded spreadsheet. For each high-priority gap, check whether the cause is missing knowledge, lack of practice, or a workplace barrier—then pair the matrix with a concrete recommendation and a 60–90 day follow-up check.',
      ],
    },
  ],
  steps: [
    { title: 'Select the critical skills to assess', detail: 'Use your DIF-prioritised task list or role competency map.' },
    { title: 'Choose objective + perceptual measures', detail: 'Pair work samples or scenario checks with manager/self ratings.' },
    { title: 'Calibrate raters with a clear rubric', detail: 'Share concrete examples of each proficiency level.' },
    { title: 'Compile the skills gap matrix', detail: 'Plot Required vs Current scores by team, role and tenure.' },
    { title: 'Identify patterns and root causes', detail: 'Check whether gaps are concentrated in specific cohorts before prescribing training.' },
  ],
  examples: [
    {
      title: 'Heat-mapping a 120-person analyst team',
      body: 'A finance operations team felt "everyone needed SQL and Excel training". A Skill Gap Assessment used a 30-minute practical data exercise plus manager ratings across 5 core skills. The matrix showed 85% of analysts were already strong in Excel, while 68% struggled specifically with data validation and SQL joins. L&D dropped the Excel module and built a focused SQL joins & validation lab.',
    },
  ],
  templateIds: ['tpl-skills-gap-matrix'],
  mistakes: [
    { mistake: 'Using self-assessment scores alone to build the skills gap matrix.', fix: 'Anchor the matrix with practical checks, QA scores or calibrated manager ratings.' },
    { mistake: 'Assessing 40 minor skills at once.', fix: 'Focus on the 6–10 high-impact skills tied to business outcomes.' },
    { mistake: 'Treating all gaps equally regardless of business criticality.', fix: 'Weight gaps by consequence of error and strategic importance.' },
  ],
  bestPractices: [
    'Visualise the matrix as a colour-coded heatmap so executives grasp priorities in 10 seconds.',
    'Keep individual diagnostic scores constructive and developmental—never punitive.',
    'Re-assess 60–90 days after the intervention to verify the gap actually closed.',
  ],
  interviewQuestions: [
    { q: 'How do you run a Skill Gap Assessment across a large team without taking weeks of everyone\'s time?', a: 'I focus on the 6–8 highest-impact skills, use existing QA or output metrics where available, and add a 15–20 minute scenario or practical check alongside calibrated manager ratings. That produces a reliable heatmap without heavy testing overhead.' },
    { q: 'What is the halo effect in manager skill ratings, and how do you reduce it?', a: 'The halo effect happens when a manager rates an employee high (or low) across every skill based on overall likability or one recent win. I reduce it with observable behavioural rubrics and brief rater calibration.' },
  ],
  questions: [
    mc('q-tna-sga-1', 'beginner', C, 'What does a Skills Gap Matrix compare?', ['Course prices across vendors', 'Required proficiency against current proficiency across skills and teams', 'Employee salaries against market rates', 'LMS logins by day of week'], 1, 'A skills gap matrix maps required vs current proficiency to reveal where gaps exist.'),
    tf('q-tna-sga-2', 'beginner', C, 'A Skill Gap Assessment should focus on the 6–10 highest-impact skills rather than trying to test 40 minor tasks.', true, 'Focusing on critical skills keeps assessment practical and tied to business outcomes.'),
    mc('q-tna-sga-3', 'intermediate', C, 'Why is manager calibration important before collecting manager skill ratings?', ['To make managers spend more time in meetings', 'To ensure different managers apply the proficiency levels consistently instead of being overly lenient or strict', 'To replace the need for a rubric', 'To hide low scores'], 1, 'Calibration aligns raters on what each level looks like in practice.'),
    multi('q-tna-sga-4', 'intermediate', C, 'Which THREE biases or errors commonly distort Skill Gap Assessments?', ['Self-rating inflation or underestimation', 'Manager halo effect', 'Uncalibrated leniency or strictness across teams', 'Using clear observable rubrics'], [0, 1, 2], 'Self-rating bias, halo effect and uncalibrated rater strictness distort results; clear rubrics reduce bias.'),
    match('q-tna-sga-5', 'intermediate', C, 'Match the matrix pattern to the right L&D action.', [['70% of staff below target on a new tool', 'Cohort-wide training and workflow job aids'], ['Gap only in 0–90 day hires', 'Improve onboarding practice and coaching'], ['Only 1 employee below target', 'Individual coaching or mentoring'], ['Zero gap on requested topic', 'Share evidence and redirect budget']], 'The pattern in the matrix determines whether to build a course, fix onboarding or coach individually.'),
    fill('q-tna-sga-6', 'beginner', C, 'When a manager lets one strong trait or overall impression colour all of an employee\'s skill ratings, it is called the ______ effect.', ['halo'], 'The halo effect blurs specific skill strengths and gaps.'),
    order('q-tna-sga-7', 'intermediate', C, 'Order the steps of a Skill Gap Assessment.', ['Select critical skills from task/competency data', 'Choose objective and perceptual assessment methods', 'Calibrate raters with a behavioural rubric', 'Compile the skills gap matrix by segment', 'Identify patterns and root causes'], 'Define critical skills, pick methods, calibrate, build the matrix, then interpret patterns.'),
    dec('q-tna-sga-8', 'decision', 'advanced', C, 'A skills gap matrix shows that "Negotiation" has a gap of 1.5 levels across 60% of reps, while "CRM Basics" has a 0.2 gap.', 'How should you allocate design effort?', ['Split budget 50/50 between Negotiation and CRM Basics', 'Focus training on Negotiation and address the minor CRM gap with a quick reference sheet', 'Train only CRM Basics because it is easier', 'Ignore both'], 1, 'Direct design effort toward the largest, highest-impact skill gaps.'),
    tf('q-tna-sga-9', 'intermediate', C, 'Re-running a light skill check 60–90 days after training helps verify whether the gap actually closed.', true, 'Post-training reassessment connects TNA directly to evaluation.'),
    dec('q-tna-sga-10', 'case', 'advanced', C, 'In a global team, Region A managers rate 90% of staff "Mastery" while Region B managers rate only 15% "Mastery", even though both regions have identical QA error rates.', 'What is the most likely explanation?', ['Region A is vastly more skilled despite identical errors', 'Uncalibrated manager rating standards (leniency vs strictness)', 'The QA system is broken only in Region A', 'Region B needs twice as much training'], 1, 'Identical QA errors with wildly different manager scores point to uncalibrated rating standards.'),
  ],
  caseStudyReferences: ['cs-technical-skills', 'cs-software-training'],
  keyTakeaways: [
    'Combine practical checks, QA data and calibrated manager ratings—never rely on self-ratings alone.',
    'Use a heat-mapped Skills Gap Matrix to spot whether gaps are widespread, cohort-specific or individual.',
    'Calibrate raters to prevent halo effect and leniency/strictness distortion.',
  ],
  references: [
    { citation: 'Noe, R. A. (2020). Employee Training and Development (8th ed.). McGraw-Hill.', kind: 'book' },
    { citation: 'Gupta, K., Sleezer, C. M. & Russ-Eft, D. F. (2007). A Practical Guide to Needs Assessment (2nd ed.). Pfeiffer.', kind: 'book' },
  ],
};
