import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const personAnalysis: TopicInput = {
  id: 'tna-person-analysis',
  pathId: 'p2-tna',
  title: 'Person Analysis',
  description: 'Identify who actually needs training, what their current capability is, and how to segment audiences instead of training everyone identically.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-task-analysis'],
  learningObjectives: [
    'Explain the purpose of Person Analysis in McGehee and Thayer\'s three-level model.',
    'Use performance data, assessments and manager input to segment learners.',
    'Avoid blanket "sheep-dip" training when only specific groups have a gap.',
  ],
  plainEnglish:
    'Even when a skill gap is real, rarely does every single person in the company have the exact same gap. Person Analysis asks: "Who actually needs this, and what do they already know?" It saves skilled people from sitting through basics and targets help to the people who need it most.',
  sections: [
    {
      heading: 'What Person Analysis answers',
      paragraphs: [
        'In McGehee and Thayer\'s (1961) framework, Person Analysis focuses on the individual performer: how well is each person (or cohort) currently performing against the required standard, and who needs development?',
        'Without Person Analysis, organisations default to "sheep-dip" training—putting all 500 staff through the exact same course regardless of tenure, role or existing skill.',
      ],
    },
    {
      heading: 'Reliable vs unreliable data sources',
      paragraphs: [],
      table: [
        ['Source', 'Strength', 'Watch-out'],
        ['Actual work output / QA scores', 'Objective evidence of on-the-job performance', 'May reflect tool/process issues unless paired with cause analysis'],
        ['Practical skill check / simulation', 'Directly tests ability to perform the task', 'Takes time to design; watch for test anxiety'],
        ['Manager observation', 'Captures context and day-to-day habits', 'Managers vary in strictness and may lack visibility'],
        ['Self-assessment survey', 'Fast and shows learner confidence', 'People often overestimate or underestimate their own skill (Dunning–Kruger / modesty bias)'],
      ],
      callout: { tone: 'tip', text: 'Never rely on self-assessment alone to decide who skips or takes training. Pair self-ratings with objective work data or a short scenario check.' },
    },
    {
      heading: 'Segmenting the audience',
      paragraphs: [
        'Once you have person-level data, group learners into meaningful segments so you can tailor the path:',
      ],
      bullets: [
        'New hires (0–90 days) → full foundational onboarding and guided practice.',
        'Experienced performers meeting target → exempt or fast-track via pre-assessment.',
        'Experienced performers below target → targeted coaching or specific module on the weak step.',
        'Adjacent roles (e.g. team leads) → awareness or coaching guide rather than practitioner drill.',
      ],
    },
  ],
  steps: [
    { title: 'Identify the target populations', detail: 'List every role, region, tenure band or team involved in the task.' },
    { title: 'Gather existing performance data', detail: 'Pull QA scores, error logs, sales metrics or audit results by segment.' },
    { title: 'Add diagnostic checks where data is thin', detail: 'Use short scenario-based pre-checks or manager rubrics.' },
    { title: 'Segment by actual gap', detail: 'Separate those who already perform to standard from those who do not.' },
    { title: 'Recommend targeted paths', detail: 'Specify who needs full training, who needs a refresher, and who can test out.' },
  ],
  examples: [
    {
      title: 'Saving 1,200 hours with Person Analysis',
      body: 'A bank planned a 4-hour anti-money-laundering workshop for all 400 branch staff. Person Analysis of QA exception logs showed 75% of errors came from staff with under 6 months tenure and one specific regional team using an older checklist. Experienced branches with clean audits completed a 15-minute scenario check-out, while new hires and the affected region received focused coaching—cutting training hours by 65% and halving exceptions.',
    },
  ],
  templateIds: ['tpl-skills-gap-matrix', 'tpl-tna-questionnaire'],
  mistakes: [
    { mistake: 'Sending everyone to the same 2-day course regardless of current skill.', fix: 'Use performance data or a diagnostic pre-check to segment and allow test-outs.' },
    { mistake: 'Treating self-reported confidence as proof of competence.', fix: 'Verify with QA data, observation or a practical scenario task.' },
    { mistake: 'Naming and shaming individuals in broad TNA reports.', fix: 'Report gaps by cohort/segment in summary reports and handle individual coaching privately with managers.' },
  ],
  bestPractices: [
    'Always disaggregate performance data by tenure, location, team and role.',
    'Use scenario-based pre-assessments rather than trivia quizzes to test readiness.',
    'Respect learners\' time: letting competent staff test out builds goodwill for L&D.',
  ],
  interviewQuestions: [
    { q: 'How do you avoid "sheep-dip" training when a stakeholder wants everyone trained?', a: 'I run a Person Analysis using existing QA or performance data segmented by tenure and team, or add a short scenario pre-check. Showing the sponsor how much time and productivity we save by letting high performers test out usually wins them over.' },
    { q: 'Why is self-assessment risky as the sole source for Person Analysis?', a: 'Self-ratings measure confidence, not competence—novices often overestimate their skill, while experts may underrate themselves. I pair self-assessment with objective output data or practical checks.' },
  ],
  questions: [
    mc('q-tna-pa-1', 'beginner', C, 'What question does Person Analysis answer in a TNA?', ['What is the company\'s 5-year strategy?', 'Who needs training, and on what specific gaps?', 'Which LMS vendor has the best pricing?', 'What steps are in the SOP?'], 1, 'Person Analysis identifies which individuals or groups have a performance gap and what they need.'),
    tf('q-tna-pa-2', 'beginner', C, 'Self-assessment surveys alone are a reliable way to decide who should skip training.', false, 'Self-assessments measure confidence rather than actual competence and should be paired with objective data or practical checks.'),
    mc('q-tna-pa-3', 'intermediate', C, 'What is "sheep-dip" training?', ['Training designed for agricultural workers', 'Putting every employee through the exact same training regardless of need or existing skill', 'A microlearning method using 2-minute videos', 'A coaching technique for senior leaders'], 1, '"Sheep-dip" training sends everyone through the same programme without checking who actually needs it.'),
    multi('q-tna-pa-4', 'intermediate', C, 'Which THREE ways are best for segmenting learners during Person Analysis?', ['By tenure (e.g. new hires vs experienced staff)', 'By objective QA or performance metrics', 'By team, region or role variation', 'By alphabetical order of last name'], [0, 1, 2], 'Tenure, performance data and role/region reveal meaningful differences in need.'),
    match('q-tna-pa-5', 'intermediate', C, 'Match each Person Analysis source to its main watch-out.', [['QA / output logs', 'May reflect tool or process issues'], ['Self-assessment', 'Measures confidence rather than skill'], ['Manager rating', 'Varies by manager strictness and visibility'], ['Practical simulation', 'Takes time to design fairly']], 'Every data source has limitations, which is why triangulation matters.'),
    fill('q-tna-pa-6', 'beginner', C, 'Allowing already-competent employees to demonstrate mastery and skip unnecessary modules is often called ______ out.', ['testing'], 'Testing out respects experienced staff and saves productive hours.'),
    order('q-tna-pa-7', 'intermediate', C, 'Order the steps of a Person Analysis.', ['Identify target roles and cohorts', 'Pull existing performance data by segment', 'Add diagnostic scenario checks where data is missing', 'Segment learners by actual gap', 'Recommend targeted paths and test-out options'], 'Start with cohorts, analyse existing data, fill gaps with checks, segment, then tailor paths.'),
    dec('q-tna-pa-8', 'decision', 'advanced', C, 'QA data shows 85% of billing errors occur among hires in their first 60 days, while tenured staff average 99% accuracy.', 'What should you recommend?', ['A mandatory 3-hour refresher for all 600 billing staff', 'Targeted onboarding practice and coaching for 0–60 day hires, with tenured staff exempt', 'A company-wide email about billing accuracy', 'Removing QA checks for new hires'], 1, 'Target the intervention to the cohort with the gap instead of pulling high-performing tenured staff off the floor.'),
    tf('q-tna-pa-9', 'intermediate', C, 'In a company-wide TNA report, you should publish a public table ranking individual employees by their weaknesses.', false, 'Company-wide reports should aggregate by cohort or segment; individual gaps belong in private manager coaching.'),
    dec('q-tna-pa-10', 'case', 'advanced', C, 'A manager insists all 120 engineers take a Python basics course, though 40 of them write Python daily.', 'What is the best Person Analysis approach?', ['Require all 120 to attend every session', 'Offer a brief practical coding pre-check so fluent engineers can test out into an optional advanced track', 'Ask engineers to raise their hand if they feel confident', 'Cancel the course for everyone'], 1, 'A practical pre-check verifies competence objectively and avoids wasting fluent engineers\' time.'),
  ],
  caseStudyReferences: ['cs-call-center-quality', 'cs-software-training'],
  keyTakeaways: [
    'Person Analysis prevents wasteful one-size-fits-all ("sheep-dip") training.',
    'Disaggregate performance data by tenure, team and role, and never rely on self-ratings alone.',
    'Use diagnostic pre-checks so competent staff can test out.',
  ],
  references: [
    { citation: 'McGehee, W. & Thayer, P. (1961). Training in Business and Industry. Wiley.', kind: 'framework' },
    { citation: 'Noe, R. A. (2020). Employee Training and Development (8th ed.). McGraw-Hill.', kind: 'book' },
  ],
};
