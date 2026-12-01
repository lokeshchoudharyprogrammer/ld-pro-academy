import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const sdExperientialLearning: TopicInput = {
  id: 'sd-experiential-learning',
  pathId: 'p4-solution-design',
  title: 'Experiential Learning',
  description: 'Structure hands-on projects, action-learning sprints and job rotations using Kolb\'s cycle—where guided reflection turns experience into skill.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-experiential', 'sd-course-design'],
  learningObjectives: [
    'Design workplace experiential activities (projects, stretch assignments, job shadowing) using Kolb\'s four-stage cycle.',
    'Explain why raw experience without structured reflection and feedback rarely produces mastery.',
    'Build safe, low-risk experiential tasks that avoid overwhelming novices or harming customers.',
  ],
  plainEnglish:
    'In Path 1 you met Kolb\'s experiential learning theory; in Solution Design, you turn it into real workplace experiences—like action-learning projects, guided stretch assignments, hackathons or structured debriefs. The secret is that doing something alone is not enough: people learn fastest when they do a real task, pause to reflect on what happened, extract the principle, and try again.',
  sections: [
    {
      heading: 'Designing around Kolb\'s four stages at work',
      paragraphs: [
        'Many "learn by doing" programmes fail because they throw people into a project (Stage 1) and skip Stages 2–4. Build all four stages into your design:',
      ],
      table: [
        ['Kolb stage', 'Solution design element', 'Example (New Product Manager)'],
        ['1. Concrete Experience', 'Real or realistic hands-on task', 'Run a 30-minute customer discovery interview'],
        ['2. Reflective Observation', 'Structured debrief / self-review', 'Review recording: "Where did I talk too much or miss a follow-up?"'],
        ['3. Abstract Conceptualisation', 'Extract the rule or mental model', 'Coach links observations to the 3-question discovery framework'],
        ['4. Active Experimentation', 'Apply the adjustment on the next try', 'Run Interview #2 testing open-ended follow-up probes'],
      ],
    },
    {
      heading: 'Practical experiential formats in corporate L&D',
      paragraphs: [],
      bullets: [
        'Action-learning projects: Cross-functional teams solve a real business problem over 4–6 weeks with a sponsor and coach.',
        'Sandbox / "safe-to-fail" labs: Performers execute real workflows in a test environment before touching live customer accounts.',
        'Structured After-Action Reviews (AARs): 15-minute team debriefs right after a launch, incident or pitch.',
      ],
      callout: { tone: 'warning', text: 'Note on "Learning Styles": Kolb\'s cycle is a useful design sequence, but matching instruction to an individual\'s supposed "learning style" (e.g. visual vs kinesthetic) lacks strong empirical support. Design the full cycle for everyone.' },
    },
    {
      heading: 'Protecting novices and customers',
      paragraphs: [
        'Never drop an untrained novice onto a live high-risk customer or safety task without scaffolding. Use sandboxes, co-piloting or low-stakes accounts first, and build in a quick coach check before live execution.',
      ],
    },
  ],
  steps: [
    { title: 'Choose a real or realistic work challenge', detail: 'Pick a task that genuinely matters to the role and has clear success criteria.' },
    { title: 'Add safety rails for novices', detail: 'Use a sandbox, co-pilot or low-risk scope so mistakes do not harm customers or safety.' },
    { title: 'Schedule a structured reflection debrief', detail: 'Provide 3–4 debrief questions (What happened? Why? What principle applies?).' },
    { title: 'Connect reflection to frameworks', detail: 'Help learners name the pattern or rule they will reuse next time.' },
    { title: 'Require a second iteration', detail: 'Give learners an immediate chance to apply what they adjusted.' },
  ],
  examples: [
    {
      title: 'Action-learning sprints for aspiring leaders',
      body: 'Instead of 4 days of leadership theory lectures, high-potential leads worked in teams of 4 on real operational bottlenecks (like cutting cross-team handoff delays) over 5 weeks. Every Friday, a coach ran a 30-minute structured reflection linking their team friction to delegation and stakeholder concepts—and teams immediately tested new behaviours the following Monday.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Throwing learners into a live task with zero reflection or debrief ("sink or swim").', fix: 'Always pair hands-on work with structured reflection and feedback.' },
    { mistake: 'Stopping after one attempt so learners never test their new insight.', fix: 'Build in a second round (Active Experimentation) right after debriefing.' },
    { mistake: 'Designing around debunked "learning styles" questionnaires.', fix: 'Guide all learners through experience, reflection, concepts and experimentation.' },
  ],
  bestPractices: [
    'Use After-Action Reviews (What did we expect? What happened? Why? What will we change next time?) as a fast reflection habit.',
    'Keep experiential projects tightly scoped so they finish within 2–6 weeks.',
    'Ensure sponsors commit real time to review action-learning outputs.',
  ],
  interviewQuestions: [
    { q: 'Why does "learning by doing" often fail without deliberate design?', a: 'Raw experience without reflection and feedback often just reinforces existing habits or lucky guesses. Using Kolb\'s cycle ensures learners pause to examine what happened, extract the underlying rule, and deliberately test a better approach next time.' },
    { q: 'How do you design experiential learning when mistakes on the job are too costly?', a: 'I use safe-to-fail environments first—such as software sandboxes, shadow/co-pilot shifts, or low-risk internal projects—before learners graduate to live high-stakes work.' },
  ],
  questions: [
    mc('q-sd-el-1', 'beginner', C, 'What turns raw workplace experience into effective experiential learning?', ['Doing the task only once', 'Structured reflection, connecting to principles, and testing adjustments on a next attempt', 'Taking a learning-styles quiz first', 'Watching someone else without trying'], 1, 'Reflection, conceptualisation and re-application convert experience into lasting skill.'),
    order('q-sd-el-2', 'beginner', C, 'Order the four stages of Kolb\'s experiential learning cycle.', ['Concrete Experience', 'Reflective Observation', 'Abstract Conceptualisation', 'Active Experimentation'], 'Experience → Reflect → Conceptualise → Experiment.'),
    tf('q-sd-el-3', 'beginner', C, 'Matching each employee to their "visual" or "kinesthetic" learning style is strongly supported by research.', false, 'Empirical reviews consistently find little evidence that matching instruction to "learning styles" improves outcomes.'),
    multi('q-sd-el-4', 'intermediate', C, 'Which THREE are strong experiential learning formats in corporate L&D?', ['Action-learning projects solving real business bottlenecks', 'After-Action Reviews (AARs) after live events', 'Safe-to-fail software sandboxes with coach debriefs', 'Unassisted "sink or swim" live work on high-risk accounts'], [0, 1, 2], 'Action-learning, AARs and scaffolded sandboxes provide safe experience plus reflection.'),
    match('q-sd-el-5', 'intermediate', C, 'Match each After-Action Review question to its Kolb role.', [['"What actually happened vs what we expected?"', 'Reflective Observation'], ['"Why did it happen and what rule applies?"', 'Abstract Conceptualisation'], ['"What will we do differently on Monday?"', 'Active Experimentation']], 'AARs map cleanly onto Kolb\'s reflection-to-experimentation loop.'),
    fill('q-sd-el-6', 'beginner', C, 'A short, structured team debrief asking what was expected, what happened, why, and what to change next time is called an After-Action ______.', ['Review'], 'After-Action Reviews (AARs) embed experiential reflection into normal work.'),
    dec('q-sd-el-7', 'case', 'intermediate', C, 'A leadership programme ends right after a 3-week group project presentation, with no debrief or follow-up.', 'What Kolb stage is missing?', ['Concrete Experience', 'Reflective Observation and Active Experimentation (re-applying insights)', 'Slide formatting', 'Attendance tracking'], 1, 'Without reflection on *how* they led and a chance to apply adjustments, leadership habits rarely shift.'),
    dec('q-sd-el-8', 'decision', 'advanced', C, 'A bank wants new hires to "learn by doing" on live wire-transfer approvals starting Day 2.', 'What should you recommend?', ['Let them approve live wires on Day 2', 'Use a realistic sandbox of historical wire cases with coach debriefs until accuracy hits target, then co-pilot live wires', 'Replace practice with a 60-slide deck', 'Skip training altogether'], 1, 'High-risk financial tasks require safe-to-fail sandbox practice and co-piloting before solo live work.'),
    tf('q-sd-el-9', 'intermediate', C, 'Action-learning projects work best when they have a real business sponsor and a tight 2–6 week scope.', true, 'Real sponsorship and tight scope keep projects relevant and prevent them from stalling.'),
    dec('q-sd-el-10', 'case', 'advanced', C, 'Learners complete a hands-on negotiation exercise, get a score of 7/10, and immediately move to the next unrelated topic.', 'How can you double the learning value in 10 minutes?', ['Add 10 more slides', 'Add a 5-minute guided reflection ("What worked, what backfired?") and a quick second round to test one adjustment', 'Remove the score', 'Make the exercise longer without debrief'], 1, 'Reflection plus a second attempt completes Kolb\'s cycle.'),
  ],
  caseStudyReferences: ['cs-leadership-program', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Use Kolb\'s full cycle: Experience → Reflection → Principle → Active Experimentation.',
    'Pair hands-on work with structured debriefs (like AARs) and a chance to try again.',
    'Use sandboxes and co-piloting so novices never learn at the expense of safety or customers.',
  ],
  references: [
    { citation: 'Kolb, D. A. (2015). Experiential Learning: Experience as the Source of Learning and Development (2nd ed.). Pearson.', kind: 'framework' },
    { citation: 'Pashler, H. et al. (2008). Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105–119.', kind: 'framework' },
  ],
};
