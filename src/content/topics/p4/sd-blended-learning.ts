import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdBlendedLearning: TopicInput = {
  id: 'sd-blended-learning',
  pathId: 'p4-solution-design',
  title: 'Blended Learning',
  description: 'How to combine self-paced, live and on-the-job elements into one coherent journey that fits the audience, content and constraints.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['am-introduction'],
  learningObjectives: [
    'Explain what blended learning is and why it is not simply "some online and some classroom".',
    'Select modalities for each stage of a learning journey with a rationale.',
    'Sequence pre-work, live sessions and on-the-job application to support transfer.',
  ],
  plainEnglish:
    'Blended learning mixes different ways of learning — self-paced, live, coached and on the job — so each part does what it does best. The aim is not variety for its own sake. Each element has a job: build basic knowledge cheaply, practise with feedback, then apply at work with support.',
  sections: [
    {
      heading: 'What blending is for',
      paragraphs: [
        'A blend is a designed sequence in which each modality plays to its strength. Self-paced digital content scales knowledge delivery; live sessions (in-person or virtual) enable discussion, practice and feedback; on-the-job assignments and coaching make the learning real and drive transfer.',
        'Blending also lets you spend scarce facilitator time on activities that need people, not on reading slides aloud.',
      ],
    },
    {
      heading: 'Choosing modalities',
      table: [
        ['Need', 'Strong fit', 'Weak fit'],
        ['Share consistent knowledge at scale', 'Self-paced digital, video, job aid', 'Long live lectures'],
        ['Practise conversations or judgement', 'Facilitated practice, role-play, coaching', 'Read-only eLearning'],
        ['Build team alignment and norms', 'Live workshop', 'Individual eLearning'],
        ['Apply to real work', 'Manager-supported projects, action learning', 'End-of-course quiz'],
        ['Update frequently', 'Job aids, microlearning', 'Hard-coded video'],
      ],
      paragraphs: ['Use the audience and constraints to pick: location, time availability, technology, language, facilitator capacity and regulatory evidence needs all matter.'],
    },
    {
      heading: 'A common blended sequence',
      paragraphs: ['A simple, widely used pattern is prepare → practise → apply → reinforce.'],
      bullets: [
        'Prepare: short self-paced content to build baseline knowledge (flipped model).',
        'Practise: live session or workshop devoted to scenarios and feedback.',
        'Apply: on-the-job task agreed with the manager.',
        'Reinforce: spaced microlearning, peer sharing, manager check-in.',
      ],
      callout: { tone: 'tip', text: 'Involve line managers explicitly. Transfer research consistently shows that the manager\'s support before and after training strongly affects whether it is used.' },
    },
    {
      heading: 'Pitfalls and cost',
      paragraphs: [
        'Blends fail when the pieces do not connect — the live session repeats the eLearning, or nobody checks the on-the-job task. They also increase coordination cost: tracking, scheduling and facilitator preparation. Cost the full blend, including manager time and learner hours, not only development.',
      ],
    },
  ],
  steps: [
    { title: 'Start from the action map', detail: 'List the actions and the practice each needs.' },
    { title: 'Assign a modality to each practice and information need', detail: 'Use audience, scale and constraints to decide.' },
    { title: 'Sequence the journey', detail: 'Prepare, practise, apply, reinforce; check dependencies.' },
    { title: 'Engage managers', detail: 'Give them a one-page brief and a simple coaching conversation guide.' },
    { title: 'Plan tracking and evaluation', detail: 'Decide what is recorded in the LMS and what data shows application.' },
    { title: 'Cost the whole blend', detail: 'Include facilitators, learner time, manager time and technology.' },
  ],
  examples: [
    {
      title: 'New-manager programme',
      body: 'A 12-week programme for first-line managers: a 20-minute pre-work module on feedback basics; a half-day virtual workshop practising feedback conversations; a real feedback conversation with a team member, reported in a short form; two spaced scenarios by email; and a coaching conversation with their own manager. Facilitator time is used only for practice.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Treating blended learning as a mix of formats for variety.', fix: 'Assign each element a clear job tied to an action on the map.' },
    { mistake: 'Repeating the same content in every modality.', fix: 'Use each modality for what it does best and cut duplication.' },
    { mistake: 'Ignoring line managers.', fix: 'Brief managers and give them a role before and after.' },
  ],
  bestPractices: [
    'Keep self-paced elements short and focused.',
    'Use live time for practice, not presenting.',
    'Include a real-work application with a check-in.',
    'Cost the blend end to end.',
  ],
  interviewQuestions: [
    { q: 'How do you decide what goes online and what is live?', a: 'I ask what each part of the action map needs. Consistent knowledge goes to short self-paced modules; practice with feedback and discussion goes live; application goes on the job with manager support. Audience, scale, location and budget then adjust the mix.' },
    { q: 'What makes a blended programme fail?', a: 'Disconnected parts, duplicated content, no manager involvement and no application task. I design the links between the parts, not just the parts.' },
  ],
  assignmentId: 'asg-solution-architecture',
  questions: [
    mc('q-sd1-1', 'beginner', C, 'What is the main purpose of a blended design?', ['Variety of formats', 'Use each modality for what it does best within one coherent journey', 'Lower cost always', 'To avoid facilitators'], 1, 'Each element should have a clear job.'),
    order('q-sd1-2', 'beginner', C, 'Order a common blended sequence.', ['Prepare', 'Practise', 'Apply', 'Reinforce'], 'Prepare → practise → apply → reinforce.'),
    tf('q-sd1-3', 'beginner', C, 'Live sessions are best used for reading slides aloud.', false, 'Use live time for practice, discussion and feedback.'),
    mc('q-sd1-4', 'intermediate', C, 'Which need is the best fit for facilitated live practice?', ['Sharing a new policy number', 'Rehearsing difficult feedback conversations', 'Updating a price list weekly', 'Recording attendance'], 1, 'Interpersonal skills need practice with feedback.'),
    multi('q-sd1-5', 'intermediate', C, 'Which TWO costs are often forgotten when pricing a blend?', ['Manager time', 'Learner time', 'Logo design', 'Office plants'], [0, 1], 'Learner and manager hours often dominate total cost.'),
    match('q-sd1-6', 'intermediate', C, 'Match need to modality.', [['Consistent knowledge at scale', 'Self-paced digital'], ['Team norms', 'Live workshop'], ['Frequent updates', 'Job aid'], ['Real application', 'Manager-supported project']], 'Choose the modality for the need.'),
    mc('q-sd1-7', 'intermediate', C, 'The live workshop repeats the eLearning slides. What is the best fix?', ['Add more slides', 'Move content to pre-work and use the live time for scenarios', 'Cancel the workshop', 'Make the eLearning longer'], 1, 'Flip the model so live time is practice.', 'A pilot shows learners are bored in the workshop.'),
    fill('q-sd1-8', 'beginner', C, 'A blended model that moves content before the live session is often called ______ learning.', ['flipped'], 'In a flipped model, content is consumed beforehand and live time is used for practice.'),
    tf('q-sd1-9', 'intermediate', C, 'Line managers have little influence on whether training is applied.', false, 'Manager support strongly affects transfer.'),
    dec('q-sd1-10', 'decision', 'advanced', C, 'Audience: 2,000 retail staff in 150 stores, little time off the shop floor. Skill: greeting and recommending products. Budget is modest.', 'Which blend is most sensible?', ['Two-day classroom for everyone', '10-minute mobile modules plus store-manager-led huddles and a pocket card', 'One 90-minute webinar', 'A 40-slide PDF'], 1, 'Short mobile content plus manager-led practice fits time and scale constraints.'),
    mc('q-sd1-11', 'advanced', C, 'A leadership programme has strong sessions but no behaviour change. Which gap is most likely?', ['Not enough slides', 'No application task or manager reinforcement', 'Too many participants', 'The venue'], 1, 'Transfer depends on application and reinforcement.'),
    dec('q-sd1-12', 'case', 'advanced', C, 'A regulator requires evidence that every employee completed training and was assessed.', 'What must your blend include?', ['Only a live workshop', 'A tracked component with assessment recorded in the LMS', 'Nothing special', 'An informal chat'], 1, 'Evidence needs tracked, assessed elements.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Give each modality a job tied to the action map.',
    'Prepare → practise → apply → reinforce.',
    'Involve managers and cost the whole blend.',
  ],
  references: [
    { citation: 'Bonk, C. & Graham, C. (2006). The Handbook of Blended Learning. Pfeiffer.', kind: 'book' },
    { citation: 'Burke, L. & Hutchins, H. (2007). Training transfer: an integrative literature review. Human Resource Development Review.', kind: 'framework' },
  ],
};
