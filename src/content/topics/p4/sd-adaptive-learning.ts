import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdAdaptiveLearning: TopicInput = {
  id: 'sd-adaptive-learning',
  pathId: 'p4-solution-design',
  title: 'Adaptive Learning',
  description: 'Tailor learning paths to what each learner already knows—using diagnostic pre-checks, branching and confidence-based routing.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-person-analysis', 'sd-instructional-strategy'],
  learningObjectives: [
    'Distinguish practical diagnostic branching (pre-assessments, role routing) from complex algorithmic adaptive platforms.',
    'Design fair, reliable pre-assessments that let competent staff test out safely.',
    'Evaluate when adaptive complexity is worth the authoring and maintenance cost.',
  ],
  plainEnglish:
    'In most corporate training, a 10-year veteran and a Day-1 graduate sit through the exact same 60-minute course. Adaptive Learning adjusts the path to the learner: at its simplest, a 5-minute diagnostic pre-check lets experienced people skip what they already master and focuses them on their actual gaps—saving huge amounts of productive work time.',
  sections: [
    {
      heading: 'Three practical levels of adaptivity',
      paragraphs: [
        'You do not need an expensive AI engine to deliver adaptive learning. Most corporate impact comes from Level 1 and Level 2:',
      ],
      table: [
        ['Level', 'How it works', 'Effort & best fit'],
        ['1. Role / self-selected branching', 'Learner picks their role, region or experience track at the start', 'Low effort; great for multi-role curricula'],
        ['2. Diagnostic pre-assessment ("Test-out")', 'Short scenario check per module; mastery unlocks skip, gaps route to targeted practice', 'Moderate effort; huge ROI for compliance and mixed-tenure teams'],
        ['3. Algorithmic / confidence-based adaptive', 'Platform dynamically adjusts difficulty and spacing item-by-item', 'High cost/content volume; fits large scale compliance or technical prep'],
      ],
    },
    {
      heading: 'Designing a fair test-out pre-assessment',
      paragraphs: [],
      bullets: [
        'Test *application*, not trivia: use realistic mini-scenarios so lucky guesses do not let someone skip a critical safety or compliance rule.',
        'Set a high mastery bar (e.g. 85–100% on critical items) for testing out.',
        'Keep the pre-assessment modular (by topic/skill) so someone strong in Module 1–2 but weak in Module 3 only takes Module 3.',
        'Include a confidence check ("How sure are you?") if you want to spot dangerous high-confidence misconceptions.',
      ],
      callout: { tone: 'warning', text: 'If a pre-assessment is too easy or allows random guessing, incompetent learners will test out of critical training. Always validate pre-test items against real job errors.' },
    },
    {
      heading: 'When adaptivity is NOT worth the cost',
      paragraphs: [
        'If a module is only 8 minutes long and brand new to everyone (e.g. a brand-new internal tool launched yesterday), building complex adaptive branching adds authoring and QA cost for almost zero time saved.',
      ],
    },
  ],
  steps: [
    { title: 'Check audience variance', detail: 'Verify whether learners actually differ widely in prior skill (mixed tenure, lateral hires).' },
    { title: 'Choose the simplest effective level', detail: 'Use role routing or modular pre-checks before buying heavy adaptive software.' },
    { title: 'Write scenario-based diagnostic items', detail: 'Map 2–3 realistic items directly to each module\'s core decision.' },
    { title: 'Set clear skip rules and remediation paths', detail: 'Route learners only to the modules where they missed items.' },
    { title: 'Pilot and audit pass-out rates', detail: 'Check that skilled staff test out smoothly while genuine gaps get caught.' },
  ],
  examples: [
    {
      title: 'Cutting annual compliance seat time by 48%',
      body: 'A 4,000-person financial firm replaced its annual 90-minute mandatory compliance refresher with 6 modular 10-minute units, each preceded by 2 realistic scenario questions. Staff who answered both correctly—with high confidence—skipped straight past that unit. Experienced staff finished in 18 minutes instead of 90, while anyone with a genuine blind spot got targeted practice, saving thousands of work hours.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Using trivial true/false questions for a test-out pre-assessment.', fix: 'Use realistic, multi-option scenario decisions with high pass thresholds.' },
    { mistake: 'Making test-out "all or nothing" for a 2-hour course.', fix: 'Break into modular pre-checks so learners only take the specific sections they missed.' },
    { mistake: 'Building complex branching for a brand-new policy nobody knows yet.', fix: 'Skip pre-testing when everyone is starting from zero.' },
  ],
  bestPractices: [
    'Frame pre-assessments positively: "Show what you already know to fast-track your path."',
    'Track *which* diagnostic items people miss most—it gives L&D free TNA data across the company.',
    'Keep remediation paths modular so LMS tracking and maintenance stay clean.',
  ],
  interviewQuestions: [
    { q: 'How can you implement Adaptive Learning without buying an expensive AI adaptive platform?', a: 'With modular diagnostic pre-assessments ("test-outs") and role-based branching. Each module starts with 2–3 realistic scenario questions; learners who demonstrate mastery skip that module, and everyone else gets targeted practice.' },
    { q: 'When would you skip building an adaptive pre-test?', a: 'When the content is brand new to the entire audience (such as a newly invented process) or when the module is already very short (under 10 minutes), because testing takes nearly as long as the module itself.' },
  ],
  questions: [
    mc('q-sd-al-1', 'beginner', C, 'What is the main goal of Adaptive Learning in corporate training?', ['Giving every learner the exact same 60-minute path', 'Adjusting the learning path to each learner\'s existing skill, role or gaps so time goes where it is needed', 'Replacing all facilitators with chatbots', 'Making courses harder for everyone'], 1, 'Adaptive learning tailors content and pacing to prior knowledge and role needs.'),
    tf('q-sd-al-2', 'beginner', C, 'A diagnostic test-out pre-assessment is most useful when the entire audience is learning a brand-new, never-seen-before internal tool.', false, 'When everyone starts from zero, pre-testing wastes time; adaptivity shines with mixed-experience audiences or refreshers.'),
    mc('q-sd-al-3', 'intermediate', C, 'What type of question is best for a test-out pre-assessment in a compliance refresher?', ['True/false trivia about policy dates', 'Realistic job-based scenario decisions where guessing is hard', 'Self-rating confidence ("I feel confident")', 'Drag-and-drop vocabulary'], 1, 'Scenario decisions verify applied judgement rather than lucky guesses or confidence.'),
    multi('q-sd-al-4', 'intermediate', C, 'Which THREE benefits come from modular diagnostic pre-checks?', ['Saves productive work hours for already-competent staff', 'Focuses learners on their actual weak spots', 'Generates company-wide data on where gaps truly sit', 'Forces experts to sit through introductory slides'], [0, 1, 2], 'Modular test-outs save time, target gaps and surface diagnostic analytics.'),
    match('q-sd-al-5', 'intermediate', C, 'Match each adaptive level to its best use case.', [['Role-based branching', 'Shared core plus distinct paths for Sales vs Support'], ['Modular pre-assessment', 'Annual refreshers or mixed-tenure cohorts'], ['Algorithmic adaptive engine', 'High-volume certification prep with large item banks']], 'Pick the simplest adaptive level that fits the problem.'),
    fill('q-sd-al-6', 'beginner', C, 'Letting competent staff demonstrate mastery in a diagnostic pre-check to skip redundant modules is called ______ out.', ['testing'], 'Testing out respects experienced employees\' time.'),
    order('q-sd-al-7', 'intermediate', C, 'Order the steps to design a diagnostic test-out path.', ['Verify wide variance in learner prior knowledge', 'Break content into standalone skill modules', 'Write 2–3 realistic scenario questions per module', 'Route misses to targeted practice and passes to skip', 'Pilot and audit test-out rates against job errors'], 'Check variance, modularise, write scenario checks, set routing, and validate.'),
    dec('q-sd-al-8', 'decision', 'advanced', C, 'A 5-module course has a single 10-question pre-test at the start: if you score < 90%, you must take all 5 modules.', 'How should you improve this design?', ['Keep it all-or-nothing', 'Link 2–3 diagnostic items to each individual module so learners only take the specific modules they missed', 'Lower the pass bar to 50%', 'Remove the pre-test'], 1, 'Module-level routing prevents forcing someone who missed 1 topic to sit through all 5.'),
    tf('q-sd-al-9', 'intermediate', C, 'Adding a "How confident are you?" rating alongside diagnostic answers helps spot high-confidence misconceptions.', true, 'Confidently wrong answers signal dangerous blind spots that need clear feedback.'),
    dec('q-sd-al-10', 'case', 'advanced', C, 'In a pilot of a new test-out module, 90% of new hires with zero experience passed the pre-test and skipped the training.', 'What does this indicate?', ['New hires are already experts', 'The pre-test questions are too easy or obvious, allowing novices to guess their way out', 'The LMS is too fast', 'The module should be longer'], 1, 'If novices easily pass a pre-test, the diagnostic items are flawed and need realistic distractors.'),
  ],
  caseStudyReferences: ['cs-banking-compliance', 'cs-technical-skills'],
  keyTakeaways: [
    'Use simple role routing and modular scenario pre-checks before investing in heavy adaptive engines.',
    'Test real job decisions—never trivia or self-ratings—when letting learners test out.',
    'Skip adaptivity when a module is very short or everyone is starting from zero.',
  ],
  references: [
    { citation: 'Clark, R. C. & Mayer, R. E. (2016). e-Learning and the Science of Instruction (4th ed.). Wiley.', kind: 'framework' },
  ],
};
