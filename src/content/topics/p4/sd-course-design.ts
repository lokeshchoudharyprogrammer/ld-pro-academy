import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const sdCourseDesign: TopicInput = {
  id: 'sd-course-design',
  pathId: 'p4-solution-design',
  title: 'Course Design',
  description: 'Structure a single course or module using backward design—aligning objectives, assessments, practice and concise instruction.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-smart-objectives', 'sd-curriculum-design'],
  learningObjectives: [
    'Apply Backward Design (objectives → assessments → learning activities) to structure a course.',
    'Create a clean module flow that balances explanation, worked examples, practice and feedback.',
    'Verify alignment so every activity and assessment tests what the objectives actually promise.',
  ],
  plainEnglish:
    'Course Design zooms in on one specific course or module. The cleanest way to design a course is Backward Design: first decide what learners must be able to *do* at the end, second design the realistic assessment or task that proves they can do it, and third plan the examples, practice and brief explanation that get them there.',
  sections: [
    {
      heading: 'Backward Design (Wiggins & McTighe)',
      paragraphs: [
        'Instead of starting with "what chapters should I put in this course?", Backward Design works in three deliberate stages:',
      ],
      table: [
        ['Stage', 'Question', 'Output'],
        ['1. Desired results', 'What must learners do on the job after this course?', '2–4 observable learning objectives'],
        ['2. Acceptable evidence', 'How will we know they can actually do it?', 'Realistic assessment, simulation or rubric-graded task'],
        ['3. Learning plan', 'What practice, examples and info prepare them for that task?', 'Structured sequence of hook → demo → guided practice → independent practice'],
      ],
      callout: { tone: 'framework', text: 'Constructive Alignment (John Biggs): Objectives, practice activities and assessments must all match at the same cognitive level. Never state an "analyse/evaluate" objective and then test only with recall definitions.' },
    },
    {
      heading: 'Anatomy of a well-paced lesson',
      paragraphs: [],
      bullets: [
        '1. Hook & relevance (10%): Real problem, error cost or scenario showing why this matters now.',
        '2. Clear explanation + worked example (20%): Show what "good" looks like and why, keeping cognitive load low.',
        '3. Guided practice with feedback (30%): Scaffolded decisions with hints and immediate consequences.',
        '4. Independent realistic practice / assessment (30%): Unassisted job-like task with rubric or outcome feedback.',
        '5. Transfer bridge (10%): Job aid download and specific "try this on your next shift" prompt.',
      ],
    },
    {
      heading: 'Prototyping and piloting before full build',
      paragraphs: [
        'Never build 40 polished screens before testing the flow. Draft a low-fidelity outline or clickable prototype and walk 2–3 target learners through it to catch confusing instructions, missing context or unrealistic timing early.',
      ],
    },
  ],
  steps: [
    { title: 'Confirm scope and 2–4 observable objectives', detail: 'Keep each course focused; split if objectives exceed 4–5 distinct skills.' },
    { title: 'Design the final assessment or performance task first', detail: 'Make sure it mirrors real job decisions, not trivia.' },
    { title: 'Outline the lesson flow', detail: 'Sequence from hook and worked example to guided and independent practice.' },
    { title: 'Check alignment and seat time', detail: 'Cut any slide or activity that does not prepare learners for the final task.' },
    { title: 'Build a lightweight prototype and pilot', detail: 'Test flow and timing with 2–3 target learners before full production.' },
  ],
  examples: [
    {
      title: 'Fixing misaligned objectives and assessment',
      body: 'A course objective stated: "Diagnose and resolve Tier-2 network latency tickets." Yet the final quiz consisted of 10 multiple-choice questions asking for OSI layer definitions. Applying Backward Design, the designer replaced the 10 recall questions with 3 realistic ticket logs where learners had to interpret traceroute data and pick the right remediation step—and trimmed 12 definition slides that no longer served the task.',
    },
  ],
  templateIds: ['tpl-idd', 'tpl-storyboard'],
  mistakes: [
    { mistake: 'Spending 80% of course time on explanation and 20% on a quick quiz at the end.', fix: 'Flip the ratio so 60%+ of learner time is active practice and application.' },
    { mistake: 'Writing an "Apply/Evaluate" objective and testing it with "Define/List" questions.', fix: 'Align assessment tasks directly to the action verb in the objective.' },
    { mistake: 'Packing too many unrelated topics into one 90-minute course.', fix: 'Split into focused 15–25 minute modules around single job outcomes.' },
  ],
  bestPractices: [
    'Design the final assessment right after writing objectives—before building content.',
    'Use worked examples for novices before throwing them into unguided problems.',
    'Keep modules modular so learners can revisit one specific skill later without retaking the whole course.',
  ],
  interviewQuestions: [
    { q: 'What is Backward Design and how do you use it in corporate course design?', a: 'Backward Design starts from the end: define what learners must do on the job, design the realistic assessment or performance task that proves mastery, and only then build the examples and practice activities needed to succeed at that task.' },
    { q: 'What is Constructive Alignment?', a: 'It means your learning objectives, practice activities and assessments all target the same performance level. If the objective is to handle an escalated customer objection, both the practice and the assessment must involve realistic objection handling—not memorising definitions.' },
  ],
  assignmentId: 'asg-idd',
  questions: [
    mc('q-sd-co-1', 'beginner', C, 'In Backward Design, what do you design immediately after defining the desired learning objectives?', ['The slide colour palette', 'The assessment / evidence that proves learners achieved the objectives', 'The welcome video', 'The LMS catalogue description'], 1, 'Backward Design defines acceptable evidence (assessment) before planning instruction.'),
    tf('q-sd-co-2', 'beginner', C, 'In a well-paced skill course, most of the learner\'s time should be spent reading or listening to explanations.', false, 'Active practice, worked examples and feedback should take the majority of course time.'),
    mc('q-sd-co-3', 'intermediate', C, 'An objective says "Evaluate credit applications for fraud risk," but the final test asks "List the 4 types of fraud." What principle is broken?', ['Spaced repetition', 'Constructive Alignment', 'Mobile responsiveness', 'Gamification'], 1, 'Constructive Alignment requires the assessment to match the cognitive level of the objective.'),
    multi('q-sd-co-4', 'intermediate', C, 'Which THREE belong in a strong lesson flow for a practical skill?', ['A worked example showing expert reasoning', 'Guided practice with immediate feedback', 'A transfer bridge with a job aid for on-the-job use', '20 minutes of unrelated company history'], [0, 1, 2], 'Worked examples, guided practice and transfer bridges support skill acquisition.'),
    match('q-sd-co-5', 'intermediate', C, 'Match each Backward Design stage to its core question.', [['Stage 1: Desired results', 'What must learners be able to do?'], ['Stage 2: Acceptable evidence', 'What task or assessment proves they can do it?'], ['Stage 3: Learning plan', 'What examples and practice prepare them?']], 'Backward Design keeps every element purposeful.'),
    fill('q-sd-co-6', 'beginner', C, 'Ensuring that objectives, learning activities and assessments all match at the same level of performance is called Constructive ______.', ['Alignment'], 'John Biggs\' Constructive Alignment prevents recall quizzes from masquerading as skill assessments.'),
    order('q-sd-co-7', 'intermediate', C, 'Order the stages of a practical lesson flow.', ['Hook & relevance', 'Clear explanation + worked example', 'Guided practice with feedback', 'Independent realistic practice', 'Transfer bridge & job aid'], 'Engage relevance, model with a worked example, scaffold practice, test independently, then bridge to work.'),
    dec('q-sd-co-8', 'decision', 'advanced', C, 'An SME hands you a 75-minute course outline with 60 minutes of slides and a 5-question true/false quiz at the end.', 'What is the highest-impact redesign?', ['Keep the 60 minutes of slides and add 10 more true/false questions', 'Replace half the slides with a 1-page job aid and 3 realistic decision scenarios with feedback, aligned to the objectives', 'Add background music to the slides', 'Split the 60 minutes of slides into 6 videos with no quiz'], 1, 'Converting passive slides into job aids and realistic decision practice transforms retention and transfer.'),
    tf('q-sd-co-9', 'intermediate', C, 'Piloting a rough course prototype with 2–3 target learners before full media production saves costly rework.', true, 'Early pilots catch confusing instructions, missing context and pacing issues cheaply.'),
    dec('q-sd-co-10', 'document-review', 'advanced', C, 'Course blueprint: Objective = "Negotiate supplier discounts cleanly." Assessment = "Match 8 negotiation terms to their definitions."', 'What is the alignment issue?', ['There are only 8 terms', 'The objective requires interactive negotiation skill, while the assessment only tests vocabulary recall', 'Matching questions are invalid', 'The objective is too short'], 1, 'Vocabulary matching cannot prove someone can negotiate a discount cleanly.'),
  ],
  caseStudyReferences: ['cs-technical-skills', 'cs-software-training'],
  keyTakeaways: [
    'Use Backward Design: Objectives → Evidence/Assessment → Practice & Instruction.',
    'Maintain Constructive Alignment so practice and assessments match the real job verb.',
    'Dedicate the majority of course time to worked examples, guided practice and realistic application.',
  ],
  references: [
    { citation: 'Wiggins, G. & McTighe, J. (2005). Understanding by Design (2nd ed.). ASCD.', kind: 'framework' },
    { citation: 'Biggs, J. & Tang, C. (2011). Teaching for Quality Learning at University (4th ed.). Open University Press.', kind: 'framework' },
  ],
};
