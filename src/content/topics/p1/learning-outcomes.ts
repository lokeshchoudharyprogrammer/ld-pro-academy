import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const learningOutcomes: TopicInput = {
  id: 'id-learning-outcomes',
  pathId: 'p1-fundamentals',
  title: 'Learning Outcomes',
  description: 'Distinguishing outcomes from objectives and activities, writing outcomes at several levels and using them to connect learning to business results.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-learning-objectives'],
  learningObjectives: [
    'Distinguish learning outcomes from objectives, outputs and business outcomes.',
    'Write outcomes at the programme and course level.',
    'Link learning outcomes to behaviour and business results.',
  ],
  plainEnglish:
    'A learning outcome is what learners can actually do or demonstrate as a result of learning, as opposed to what the designer intended to teach or what the learners sat through. Outcomes are the bridge between the learning event and the business result.',
  sections: [
    {
      heading: 'Outputs, objectives, outcomes and results',
      paragraphs: [
        'These terms are used loosely and differently across organisations and education systems, so agree definitions with your stakeholders. One workable chain is shown below.',
      ],
      table: [
        ['Term', 'Meaning', 'Example'],
        ['Output', 'What was produced or delivered', '200 agents attended the workshop'],
        ['Objective', 'Intended performance after learning', 'Agents will resolve a billing dispute using the three-step model'],
        ['Learning outcome', 'What learners can demonstrate', '86% of agents resolved the assessed disputes correctly'],
        ['Behaviour change', 'What they do at work', 'Disputes resolved at first contact up from 54% to 66%'],
        ['Business outcome', 'The organisational result', 'Complaints down 18%'],
      ],
    },
    {
      heading: 'Writing outcomes',
      bullets: [
        'Use observable verbs and keep to one performance per outcome.',
        'Write programme-level outcomes (what graduates can do) and course or module outcomes that build to them.',
        'State outcomes from the learner\'s perspective: "can", not "will be taught".',
        'Make each outcome assessable with specific evidence.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Constructive alignment',
      paragraphs: [
        'John Biggs\' constructive alignment (1996) argues that outcomes, learning activities and assessment should be aligned: the activities should let learners practise the outcome and the assessment should test it. Misalignment is a very common cause of weak programmes.',
      ],
      callout: { tone: 'framework', text: 'Outcome → activity → assessment. If any link is missing or mismatched, learners will optimise for the assessment and miss the outcome.' },
    },
    {
      heading: 'Linking to the business',
      paragraphs: [
        'Learning outcomes alone do not prove business impact. Pair them with behaviour measures on the job and the relevant business metric, and be honest about other factors that influence results. This is the same chain as Kirkpatrick\'s levels 2 to 4.',
      ],
    },
  ],
  steps: [
    { title: 'Start from the business result', detail: 'What organisational measure should move?' },
    { title: 'Define the behaviour change', detail: 'What must people do differently?' },
    { title: 'Write learning outcomes', detail: 'What must they be able to demonstrate after learning?' },
    { title: 'Align activities and assessment', detail: 'Practise and test the outcome itself.' },
    { title: 'Plan measures at each link', detail: 'Assessment, observation, business metric.' },
    { title: 'Review after delivery', detail: 'Check which links held and which broke.' },
  ],
  examples: [
    {
      title: 'Aligning outcome, activity and assessment',
      body: 'Outcome: "Analyse an incident report and identify the most likely root cause." Activity: groups analyse three real anonymised reports with a cause-and-effect template. Assessment: individually analyse a new report and justify the root cause using the template. A multiple-choice quiz on definitions would not have matched the outcome.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Reporting outputs (attendance) as outcomes.', fix: 'Measure what learners can demonstrate and do.' },
    { mistake: 'Stacking multiple performances in one outcome.', fix: 'Write one assessable performance per outcome.' },
    { mistake: 'Assessing something other than the outcome.', fix: 'Check alignment of outcome, activity and assessment.' },
  ],
  bestPractices: [
    'Agree terminology with stakeholders at the start.',
    'Use a simple alignment table in every design document.',
    'Report outputs, outcomes and business results separately.',
  ],
  interviewQuestions: [
    { q: 'What is the difference between a learning objective and a learning outcome?', a: 'The objective is the intended performance written before delivery; the outcome is what learners actually demonstrate afterwards. Terminology varies, so I agree definitions with stakeholders and keep the objective, activity and assessment aligned.' },
    { q: 'How do you connect learning outcomes to business results?', a: 'I define the business result and the behaviour that drives it, write outcomes that build that behaviour, then measure assessment results, on-the-job behaviour and the business metric, being honest about other influences.' },
  ],
  questions: [
    match('q-lo-1', 'beginner', C, 'Match the term to the example.', [['Output', '200 agents attended the workshop'], ['Learning outcome', '86% resolved assessed disputes correctly'], ['Behaviour change', 'First-contact resolution rose on the job'], ['Business outcome', 'Complaints fell 18%']], 'Each link in the chain is measured differently.'),
    mc('q-lo-2', 'beginner', C, 'A learning outcome is best described as…', ['What the trainer will cover', 'What learners can demonstrate as a result of learning', 'The number of attendees', 'The course length'], 1, 'Outcomes are about learner demonstration.'),
    tf('q-lo-3', 'beginner', C, 'Attendance figures are learning outcomes.', false, 'Attendance is an output.'),
    mc('q-lo-4', 'intermediate', C, 'Outcome: analyse an incident report. Which assessment is best aligned?', ['A definitions quiz', 'Analyse a new report and justify the root cause', 'A satisfaction survey', 'A reading task'], 1, 'The assessment should test the outcome itself.'),
    fill('q-lo-5', 'intermediate', C, 'Constructive alignment was developed by John ______.', ['Biggs'], 'John Biggs introduced constructive alignment.'),
    multi('q-lo-6', 'intermediate', C, 'Which TWO are good practice when writing outcomes?', ['One assessable performance per outcome', 'Observable verbs', 'Using "understand"', 'Listing topics'], [0, 1], 'Keep outcomes assessable and observable.'),
    order('q-lo-7', 'intermediate', C, 'Order the chain from learning to results.', ['Learning outcome', 'Behaviour change', 'Business outcome'], 'Each link depends on the previous one.'),
    mc('q-lo-8', 'advanced', C, 'Learners pass the assessment but behaviour at work is unchanged. Which link is most likely weak?', ['The venue', 'Transfer support or alignment to real job conditions', 'The font', 'The title'], 1, 'Transfer depends on environment and alignment.'),
    dec('q-lo-9', 'decision', 'advanced', C, 'A report to the sponsor lists attendance and satisfaction only.', 'What should you add?', ['Nothing', 'Assessment results, on-the-job behaviour evidence and the business metric', 'More slides', 'A longer title'], 1, 'Report outcomes and results, not just outputs.'),
    tf('q-lo-10', 'intermediate', C, 'Terminology for outcomes and objectives varies, so definitions should be agreed with stakeholders.', true, 'Agree terms to avoid confusion.'),
    dec('q-lo-11', 'document-review', 'advanced', C, 'An outcome states "Learners will be taught the escalation process and will understand why it matters."', 'What is wrong?', ['Nothing', 'It describes teaching and a mental state, not an assessable learner performance', 'It is too short', 'It names a process'], 1, 'Write what learners can do, not what is taught.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Outcomes are what learners can demonstrate; outputs are what was delivered.',
    'Align outcome, activity and assessment.',
    'Link outcomes to behaviour and business results, honestly.',
  ],
  references: [
    { citation: 'Biggs, J. (1996). Enhancing teaching through constructive alignment. Higher Education.', kind: 'framework' },
    { citation: 'Kirkpatrick, J. & Kirkpatrick, W. (2016). Kirkpatrick\'s Four Levels of Training Evaluation.', kind: 'book' },
  ],
};
