import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const pedagogy: TopicInput = {
  id: 'id-pedagogy',
  pathId: 'p1-fundamentals',
  title: 'Pedagogy',
  description: 'Teacher-directed approaches to learning, when they are the right choice for adults and how to combine them with learner-centred methods.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 15,
  prerequisites: ['id-andragogy'],
  learningObjectives: [
    'Describe the pedagogical model and how it differs from andragogy in emphasis.',
    'Recognise situations where directive instruction suits adult learners.',
    'Choose a mix of direction and autonomy based on learner expertise and risk.',
  ],
  plainEnglish:
    'Pedagogy in the narrow sense means teacher-directed learning: the teacher decides what is learned, in what order and how it is assessed. Knowles contrasted it with andragogy. But the contrast is too tidy. Adults new to a topic, or working where errors are dangerous, often learn best with clear direction.',
  sections: [
    {
      heading: 'The pedagogical model',
      paragraphs: [
        'The word comes from Greek roots meaning "to lead a child". In Knowles\' contrast, the pedagogical model assumes the learner depends on the teacher, content is organised by subject, motivation is external and the learner\'s experience is of limited value. Modern writers use "pedagogy" far more broadly for the whole practice and science of teaching, at any age.',
      ],
    },
    {
      heading: 'When direction is the right choice',
      bullets: [
        'The learner is new to the topic and lacks the schema to organise it.',
        'Mistakes are costly or dangerous (safety procedures, regulated tasks).',
        'There is a single correct procedure that must be followed exactly.',
        'Time is short and the content is well defined.',
      ],
      paragraphs: [
        'Research on cognitive load and on minimal guidance (for example Kirschner, Sweller and Clark, 2006) argues that fully unguided discovery is less effective for novices than explicit instruction with worked examples. The finding supports directed teaching early, followed by fading guidance as expertise grows.',
      ],
      callout: { tone: 'framework', text: 'Guidance fading: start directive with worked examples, then move to partial then full problem solving as learners gain expertise.' },
    },
    {
      heading: 'Combining the approaches',
      table: [
        ['Learner expertise', 'Typical approach'],
        ['Novice', 'Explicit instruction, worked examples, structured practice with feedback'],
        ['Developing', 'Guided problems, scenarios with hints, peer discussion'],
        ['Expert', 'Open problems, coaching, learner-chosen goals'],
      ],
      paragraphs: [],
    },
    {
      heading: 'Implications for corporate design',
      paragraphs: [
        'Do not apply the same level of autonomy to everyone. A compliance procedure for new hires deserves clear direction and checks, while a leadership programme for experienced managers can lean on reflection and peer challenge.',
      ],
    },
  ],
  steps: [
    { title: 'Assess learner expertise', detail: 'Use a quick pre-check or interviews.' },
    { title: 'Assess the risk of error', detail: 'High risk calls for more direction and verification.' },
    { title: 'Choose the starting level of guidance', detail: 'Worked examples for novices; problems for experts.' },
    { title: 'Plan how guidance fades', detail: 'Move from examples to partial to full problems.' },
    { title: 'Add autonomy where it is safe', detail: 'Offer choices in scenarios, order or depth.' },
    { title: 'Check results', detail: 'Use assessment and observation to adjust.' },
  ],
  examples: [
    {
      title: 'Lock-out/tag-out training',
      body: 'For new maintenance technicians the procedure is taught step by step with a demonstration, supervised practice and a verified sign-off, because errors can kill. For experienced technicians the refresher uses incident investigations and peer discussion to explore why shortcuts occur. Both are sound; the difference is expertise.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Giving novices open-ended discovery tasks.', fix: 'Start with worked examples and fade guidance.' },
    { mistake: 'Lecturing experts at length.', fix: 'Use problem-based and peer-learning formats.' },
    { mistake: 'Treating andragogy versus pedagogy as a binary.', fix: 'Treat it as a spectrum that depends on expertise and risk.' },
  ],
  bestPractices: [
    'Match guidance to learner expertise and task risk.',
    'Use worked examples before problems for new topics.',
    'Fade support deliberately.',
  ],
  interviewQuestions: [
    { q: 'Is pedagogy only for children?', a: 'In Knowles\' narrow contrast it is teacher-directed instruction, but in modern usage pedagogy means the practice of teaching at any age. Directed instruction is often the best fit for adult novices or high-risk tasks, so I match guidance to expertise and risk.' },
    { q: 'When would you choose directive instruction for adults?', a: 'When learners are new to the topic, when errors are costly or dangerous, or when a procedure must be followed exactly. I then fade guidance as expertise grows.' },
  ],
  questions: [
    mc('q-ped-1', 'beginner', C, 'In Knowles\' contrast, the pedagogical model is mainly…', ['Learner-directed', 'Teacher-directed', 'Peer-directed', 'Machine-directed'], 1, 'The teacher decides content, order and assessment.'),
    tf('q-ped-2', 'beginner', C, 'Directive instruction is never appropriate for adults.', false, 'It suits novices, high-risk tasks and exact procedures.'),
    mc('q-ped-3', 'intermediate', C, 'Which situation most favours directive instruction?', ['Experienced managers exploring leadership styles', 'New technicians learning a safety-critical procedure', 'Experts mentoring peers', 'A reflective retrospective'], 1, 'High risk and lack of expertise call for direction.'),
    order('q-ped-4', 'intermediate', C, 'Order the guidance-fading sequence.', ['Worked examples', 'Partially completed problems', 'Full problem solving', 'Open learner-chosen goals'], 'Guidance is reduced as expertise grows.'),
    match('q-ped-5', 'intermediate', C, 'Match learner expertise to approach.', [['Novice', 'Explicit instruction and worked examples'], ['Developing', 'Guided problems'], ['Expert', 'Open problems and coaching']], 'Support follows expertise.'),
    fill('q-ped-6', 'beginner', C, 'The word pedagogy comes from Greek roots meaning to ______ a child.', ['lead'], 'Pedagogy derives from roots meaning to lead a child.'),
    mc('q-ped-7', 'advanced', C, 'The Kirschner, Sweller and Clark (2006) argument concerns…', ['The benefit of unguided discovery for novices', 'The limits of minimal guidance for novices', 'Pricing models', 'Gamification'], 1, 'They argued minimal guidance is less effective for novices than explicit instruction.'),
    multi('q-ped-8', 'intermediate', C, 'Which TWO justify more direction?', ['Learners are new to the topic', 'Mistakes can cause serious harm', 'Learners are experts', 'The task is optional'], [0, 1], 'Novice status and high risk both raise the need for direction.'),
    dec('q-ped-9', 'decision', 'advanced', C, 'You must train 300 new hires on a regulated procedure in two days.', 'Which approach fits best?', ['Open discovery with no guidance', 'Demonstration, guided practice and verified sign-off', 'A reading list', 'A peer discussion only'], 1, 'Regulated, high-stakes content needs direction and verification.'),
    tf('q-ped-10', 'intermediate', C, 'Modern usage of pedagogy can cover teaching at any age.', true, 'Many writers use pedagogy for the practice of teaching generally.'),
    dec('q-ped-11', 'case', 'advanced', C, 'Experienced engineers find your lecture-heavy session patronising.', 'What is the best revision?', ['Lengthen the lecture', 'Replace most of it with real problems and peer discussion, keeping a short briefing', 'Cancel the session', 'Add a quiz'], 1, 'Experts benefit from open problems and peer challenge.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Directive teaching suits novices and high-risk tasks.',
    'Guidance should fade as expertise grows.',
    'Andragogy versus pedagogy is a spectrum, not a binary.',
  ],
  references: [
    { citation: 'Kirschner, P., Sweller, J. & Clark, R. (2006). Why minimal guidance during instruction does not work. Educational Psychologist.', kind: 'framework' },
    { citation: 'Knowles, M. et al. (2015). The Adult Learner (8th ed.). Routledge.', kind: 'book' },
  ],
};
