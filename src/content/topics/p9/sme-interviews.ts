import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'sme-management' as const;

export const smeInterviews: TopicInput = {
  id: 'sme-interviews',
  pathId: 'p9-smes',
  title: 'SME Interviews & Knowledge Extraction',
  description: 'Drawing out what experts actually do — including what they no longer notice — and turning it into usable design input.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 30,
  prerequisites: ['ko-kickoff'],
  learningObjectives: [
    'Prepare a focused SME interview and explain why experts struggle to describe their expertise.',
    'Use questioning techniques that elicit decisions, cues and common mistakes.',
    'Convert interview notes into a draft outline and verify it with the SME.',
  ],
  plainEnglish:
    'Subject matter experts know a lot, but much of it is automatic. They often tell you everything they know instead of what the learner needs to do. Your job is to ask about real tasks, decisions and mistakes, then organise the answers into a design the SME can check.',
  sections: [
    {
      heading: 'Why experts are hard to interview',
      paragraphs: [
        'Experts compile knowledge into habits and intuition, so they skip steps and under-report the decisions they make. This is sometimes called the "curse of knowledge" or expert blind spot. Research on cognitive task analysis (for example Clark and Estes) suggests experts may omit a large share of the decisions they actually make when asked to describe a task.',
        'SMEs also have understandable biases: they want to be thorough, they care about accuracy and they may fear that simplifying will cause errors.',
      ],
    },
    {
      heading: 'Prepare',
      bullets: [
        'Know the performance goal and audience before the interview.',
        'Read existing material so you do not waste expert time.',
        'Send the questions and ask the SME to bring a real example.',
        'Schedule 45–60 minutes and record with permission.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Question techniques',
      table: [
        ['Technique', 'Example question', 'Purpose'],
        ['Walk through a real case', '"Take the last time you did this — what did you do first?"', 'Surface real steps'],
        ['Decision probing', '"What did you notice that told you to do that?"', 'Cues and decisions'],
        ['Contrast novice and expert', '"What do new people usually get wrong?"', 'Common errors'],
        ['What-if', '"What if the customer had already paid?"', 'Edge cases'],
        ['Priority', '"If they could only learn three things, what?"', 'Scope control'],
      ],
      paragraphs: ['Critical decision method and cognitive task analysis are formal techniques you can draw on.'],
    },
    {
      heading: 'Turn it into design',
      paragraphs: [
        'Within a day, write the interview up as steps, decisions, cues and mistakes. Send it back to the SME for correction. Ask them to rank content by importance so scope stays focused. Keep a single decision log so conflicting expert views are resolved by the business owner, not by whoever shouted loudest.',
      ],
      callout: { tone: 'tip', text: 'Ask the SME to review your draft rather than write one. Reviewing is far faster for them than creating.' },
    },
  ],
  steps: [
    { title: 'Prepare', detail: 'Goal, audience, existing material and questions.' },
    { title: 'Open', detail: 'Explain purpose, time and how the information will be used.' },
    { title: 'Walk through a real case', detail: 'Steps, decisions, cues.' },
    { title: 'Probe mistakes and edge cases', detail: 'Novice errors and exceptions.' },
    { title: 'Prioritise', detail: 'Must-know versus nice-to-know.' },
    { title: 'Draft and verify', detail: 'Write up within a day and ask the SME to correct.' },
  ],
  examples: [
    {
      title: 'From a 90-slide dump to three decisions',
      body: 'An SME offered a 90-slide deck on claims handling. Asking for the last difficult claim revealed three key decisions: whether the policy applied, whether fraud flags existed and when to escalate. The course was designed around practising these decisions with the deck as reference.',
    },
  ],
  templateIds: ['tpl-sme-interview'],
  mistakes: [
    { mistake: 'Asking "tell me everything about X".', fix: 'Ask about a real task and its decisions.' },
    { mistake: 'Not verifying the write-up.', fix: 'Return a draft for correction.' },
    { mistake: 'Letting the SME decide scope alone.', fix: 'Agree priorities with the business owner.' },
  ],
  bestPractices: [
    'Interview two or more experts to reduce idiosyncrasy.',
    'Observe the task where possible.',
    'Thank and update SMEs on progress.',
    'Respect their time with short, structured sessions.',
  ],
  interviewQuestions: [
    { q: 'How do you get useful information from a busy SME?', a: 'I prepare, send questions in advance, ask them to walk through a real recent case, probe the decisions and common mistakes, then send a written draft for correction so their time is spent reviewing rather than writing.' },
    { q: 'What if two SMEs disagree?', a: 'I record both views and the reasoning, test against the performance goal and escalate to the business owner to decide, documenting the decision.' },
  ],
  assignmentId: 'asg-sme-questionnaire',
  questions: [
    mc('q-sme1-1', 'beginner', C, 'Why can experts struggle to explain what they do?', ['They are unhelpful', 'Much of their knowledge is automatic and under-reported', 'They are lazy', 'They forget everything'], 1, 'Experts automate knowledge, so they omit steps and decisions that now feel obvious (expert blind spot).'),
    mc('q-sme1-2', 'beginner', C, 'Which question is best for eliciting real steps?', ['Tell me everything about claims.', 'Take the last difficult claim — what did you do first?', 'What is the policy?', 'Is it important?'], 1, 'A real case surfaces real behaviour.'),
    tf('q-sme1-3', 'beginner', C, 'Asking the SME to review a draft is usually faster than asking them to write one.', true, 'Reviewing is easier than creating.'),
    order('q-sme1-4', 'intermediate', C, 'Order the interview process.', ['Prepare', 'Open', 'Walk through a real case', 'Probe mistakes', 'Draft and verify'], 'Prepare first, probe real cases and mistakes, then verify the written draft with the SME.'),
    match('q-sme1-5', 'intermediate', C, 'Match technique to purpose.', [['Contrast novice and expert', 'Common errors'], ['Decision probing', 'Cues and judgement'], ['What-if', 'Edge cases'], ['Priority question', 'Scope control']], 'Each technique is chosen for the kind of information it surfaces from the expert.'),
    fill('q-sme1-6', 'intermediate', C, 'The tendency of experts to forget what it is like not to know is the curse of ______.', ['knowledge'], 'The curse of knowledge.'),
    multi('q-sme1-7', 'intermediate', C, 'Which TWO should you do before the interview?', ['Read existing material', 'Send questions ahead', 'Skip preparation', 'Invite everyone'], [0, 1], 'Reading existing material and sending questions ahead respects the expert\'s limited time.'),
    dec('q-sme1-8', 'decision', 'advanced', C, 'The SME hands you 90 slides and says "Cover all of it."', 'Best response?', ['Convert all slides', 'Ask for a real case and identify the key decisions; agree priorities with the business owner', 'Refuse', 'Delete half'], 1, 'Scope by performance need.'),
    dec('q-sme1-9', 'case', 'advanced', C, 'Two SMEs give conflicting steps for the same task.', 'What do you do?', ['Choose randomly', 'Record both, test against the goal and escalate to the business owner', 'Ignore', 'Remove the step'], 1, 'Conflicts are recorded and resolved by the business owner against the performance goal.'),
    tf('q-sme1-10', 'intermediate', C, 'Interviewing only one SME carries the risk of idiosyncratic practice.', true, 'Use multiple sources.'),
    mc('q-sme1-11', 'advanced', C, 'The best use of the SME\'s second session is usually to…', ['Repeat the first', 'Review and correct your draft and rank priorities', 'Write the storyboard', 'Test learners'], 1, 'Verification and priority.'),
    dec('q-sme1-12', 'document-review', 'advanced', C, 'Interview notes say: "SME explained policy. Very detailed. Will cover all."', 'What is missing?', ['Nothing', 'Decisions, cues, mistakes and priorities', 'A title', 'Names'], 1, 'Notes should capture performance, not just topic.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Ask about real cases, decisions and mistakes.',
    'Experts omit automatic steps; probe them.',
    'Draft, verify and prioritise with the business owner.',
  ],
  references: [
    { citation: 'Clark, R. & Estes, F. (1996). Cognitive task analysis. International Journal of Educational Research.', kind: 'framework' },
    { citation: 'Klein, G., Calderwood, R. & MacGregor, D. (1989). Critical decision method for eliciting knowledge.', kind: 'framework' },
  ],
};
