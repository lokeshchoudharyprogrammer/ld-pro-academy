import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const taskAnalysis: TopicInput = {
  id: 'tna-task-analysis',
  pathId: 'p2-tna',
  title: 'Task Analysis',
  description: 'Break a job down into observable tasks, decisions, standards and difficulty so you train what people actually have to do.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['tna-what-is-tna'],
  learningObjectives: [
    'Conduct a procedural and cognitive task analysis for a target role.',
    'Rate tasks by frequency, importance and difficulty (DIF analysis) to focus training.',
    'Separate what must be memorised from what belongs in a job aid.',
  ],
  plainEnglish:
    'Task Analysis answers: "What does someone actually have to do on the job, step by step, and what decisions do they make?" Instead of guessing topics from a job title, you map the real tasks, standards, tools and common errors. Then you decide which tasks need practice, which need a checklist, and which are too rare or trivial to train.',
  sections: [
    {
      heading: 'Two complementary types of task analysis',
      paragraphs: [
        'Not all work is a fixed step-by-step procedure. Good instructional designers use two lenses:',
      ],
      table: [
        ['Type', 'Best for', 'What you capture'],
        ['Procedural task analysis', 'Observable, repeatable sequences (e.g. processing a refund, lockout-tagout)', 'Steps, sequence, tools used, safety/quality standards, error points'],
        ['Cognitive task analysis (CTA)', 'Complex judgement and troubleshooting (e.g. diagnosing an outage, handling an escalated call)', 'Cues experts notice, mental models, decision rules, trade-offs, pitfalls'],
      ],
    },
    {
      heading: 'Prioritising with DIF (Difficulty, Importance, Frequency)',
      paragraphs: [
        'You rarely have time to train every task in a job. Rating each task on Difficulty, Importance (consequence of error) and Frequency prevents bloated courses.',
      ],
      bullets: [
        'High Importance + High Difficulty + Low Frequency (e.g. emergency shutdown) → Must train with realistic practice AND provide a job aid.',
        'High Importance + High Frequency + Low Difficulty → Quick onboarding practice plus a reference card until fluent.',
        'Low Importance + Low Frequency → Do not build training; document in a searchable knowledge base.',
        'High Frequency + High Complexity of steps → Often better solved with a checklist or workflow prompt than memorisation.',
      ],
      callout: { tone: 'framework', text: 'DIF (Difficulty–Importance–Frequency) is a standard task-selection method in instructional systems design (e.g. Dick, Carey & Carey; Jonassen, Tessmer & Hannum).' },
    },
    {
      heading: 'How to gather task data accurately',
      paragraphs: [
        'Never rely solely on a single SME\'s memory—experts automate steps and forget what novices find hard (the "curse of expertise"). Combine SOPs, direct observation of both top and average performers, and think-aloud walkthroughs.',
      ],
    },
  ],
  steps: [
    { title: 'Define the job or role boundary', detail: 'Clarify which role and which part of the workflow you are analysing.' },
    { title: 'List major duties and tasks', detail: 'Start with 5–10 core duties, then break each into specific tasks.' },
    { title: 'Capture steps, cues and decisions', detail: 'Observe performers and interview SMEs to record both actions and decision criteria.' },
    { title: 'Identify standards and common errors', detail: 'Note what "good" looks like and where mistakes actually happen.' },
    { title: 'Rate tasks using DIF', detail: 'Score Difficulty, Importance and Frequency to decide: train, job aid, or omit.' },
    { title: 'Validate with performers', detail: 'Walk the task list past a high performer and a recent hire to catch blind spots.' },
  ],
  examples: [
    {
      title: 'Splitting memorisation from job aids in claims processing',
      body: 'A task analysis of insurance claims adjusters listed 42 tasks. DIF scoring showed 28 were straightforward system entries done rarely or covered by on-screen tooltips. Instead of a 5-day course covering all 42 tasks, training focused on the 8 high-consequence judgement tasks (fraud indicators, policy exclusions, empathy under pressure) and put the remaining 34 into a searchable quick-reference guide.',
    },
  ],
  templateIds: ['tpl-skills-gap-matrix', 'tpl-sme-interview'],
  mistakes: [
    { mistake: 'Listing knowledge topics ("Product overview") instead of job tasks ("Recommend the right plan for a customer\'s usage").', fix: 'Start every task with an observable action verb.' },
    { mistake: 'Relying only on what one senior SME remembers in a meeting room.', fix: 'Observe the work live and ask SMEs to talk through real recent cases.' },
    { mistake: 'Trying to train every single task to mastery.', fix: 'Use DIF to reserve practice time for critical, difficult or error-prone tasks.' },
  ],
  bestPractices: [
    'Use Cognitive Task Analysis for judgement-heavy roles where steps alone miss the real difficulty.',
    'Watch both a top performer and a newer employee to spot where tacit knowledge lives.',
    'Flag tasks that can be simplified in the tool or supported by a checklist instead of training.',
  ],
  interviewQuestions: [
    { q: 'How do you run a Task Analysis when an SME says "it\'s just common sense"?', a: 'Experts often have automated tacit knowledge. I ask them to walk me through two real recent cases—one routine and one that went wrong—asking what cues they noticed, what options they considered, and what rule of thumb they used.' },
    { q: 'How do you decide what belongs in training versus a job aid?', a: 'I use Difficulty, Importance and Frequency. High-consequence, rare tasks need both practice and a job aid; complex multi-step lookups with low risk belong in a job aid rather than forced memorisation.' },
  ],
  questions: [
    mc('q-tna-ta-1', 'beginner', C, 'What is the main output of a Task Analysis?', ['A list of LMS vendors', 'A breakdown of observable job tasks, decisions, standards and error points', 'A company budget forecast', 'An employee satisfaction score'], 1, 'Task Analysis maps what performers must do, decide and achieve on the job.'),
    match('q-tna-ta-2', 'intermediate', C, 'Match the task analysis type to what it captures.', [['Procedural task analysis', 'Step-by-step observable sequences and tools'], ['Cognitive task analysis', 'Cues, mental models and decision rules'], ['DIF analysis', 'Difficulty, Importance and Frequency ratings']], 'Procedural covers steps, CTA covers judgement, and DIF prioritises what to train.'),
    tf('q-tna-ta-3', 'beginner', C, 'A task statement should begin with an observable action verb rather than a topic name.', true, 'Tasks describe what people do (e.g. "Verify identity"), not abstract topics (e.g. "Security").'),
    mc('q-tna-ta-4', 'intermediate', C, 'A task is High Importance, High Difficulty, and Low Frequency (e.g. handling a rare chemical spill). What is the best recommendation?', ['Skip training and hope for the best', 'Provide realistic practice AND a clear job aid at the point of need', 'Send a 40-page PDF once a year', 'Test only on definitions'], 1, 'High-consequence, rare, difficult tasks fade quickly without a job aid and require practice so people can execute under pressure.'),
    multi('q-tna-ta-5', 'intermediate', C, 'Which THREE techniques help overcome the "curse of expertise" during Task Analysis?', ['Observing performers doing real work', 'Asking SMEs to walk through specific recent cases', 'Comparing a top performer with a newer hire', 'Assuming the job description is 100% accurate'], [0, 1, 2], 'Live observation, real case walkthroughs and comparing experts with novices uncover tacit steps that job descriptions miss.'),
    fill('q-tna-ta-6', 'beginner', C, 'In task prioritisation, DIF stands for Difficulty, Importance and ______.', ['Frequency'], 'DIF stands for Difficulty, Importance and Frequency.'),
    order('q-tna-ta-7', 'intermediate', C, 'Order the steps of a Task Analysis.', ['Define the role and workflow boundary', 'List major duties and tasks', 'Capture steps, cues, decisions and common errors', 'Rate tasks using DIF', 'Validate the task list with performers'], 'Define the scope first, break down duties into tasks, capture details/errors, prioritise with DIF, then validate.'),
    dec('q-tna-ta-8', 'decision', 'advanced', C, 'An SME insists all 50 steps of a rarely used quarterly software export must be memorised in a classroom.', 'What should you recommend?', ['Add 4 hours of memorisation drills', 'Use a step-by-step job aid or in-app guide for the rare export and focus training time on high-judgement tasks', 'Remove the software export from the job', 'Give a written exam on all 50 steps'], 1, 'Rare, multi-step procedural lookups are ideal for job aids, freeing training time for judgement and high-risk tasks.'),
    tf('q-tna-ta-9', 'intermediate', C, 'Cognitive Task Analysis is mainly used for simple, fixed mechanical sequences with no decisions.', false, 'Cognitive Task Analysis is used for judgement, troubleshooting and decision-making; procedural task analysis fits fixed sequences.'),
    dec('q-tna-ta-10', 'document-review', 'advanced', C, 'A task list reads: "1. Understand CRM. 2. Know pricing tiers. 3. Be customer-focused."', 'What is wrong with this task list?', ['It is too short', 'It lists vague knowledge and attitudes instead of observable job tasks', 'It uses too many action verbs', 'It includes DIF scores'], 1, '"Understand", "Know" and "Be" are not observable tasks; rewrite as actions such as "Select and quote the right pricing tier".'),
  ],
  caseStudyReferences: ['cs-technical-skills', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Combine procedural and cognitive task analysis to capture both steps and judgement.',
    'Use DIF (Difficulty, Importance, Frequency) to decide what to train vs put in a job aid.',
    'Observe real work and real cases—experts often forget steps they do automatically.',
  ],
  references: [
    { citation: 'Jonassen, D. H., Tessmer, M. & Hannum, W. H. (1999). Task Analysis Methods for Instructional Design. Lawrence Erlbaum.', kind: 'book' },
    { citation: 'Dick, W., Carey, L. & Carey, J. O. (2015). The Systematic Design of Instruction (8th ed.). Pearson.', kind: 'framework' },
    { citation: 'Crandall, B., Klein, G. & Hoffman, R. R. (2006). Working Minds: A Practitioner\'s Guide to Cognitive Task Analysis. MIT Press.', kind: 'book' },
  ],
};
