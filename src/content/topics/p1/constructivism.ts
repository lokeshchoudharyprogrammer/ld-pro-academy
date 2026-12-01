import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const constructivism: TopicInput = {
  id: 'id-constructivism',
  pathId: 'p1-fundamentals',
  title: 'Constructivism',
  description: 'Learners as active builders of understanding: authentic problems, scaffolding, social interaction and the debate about guidance.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-cognitivism'],
  learningObjectives: [
    'Explain the central claim of constructivism and the roles of Piaget and Vygotsky.',
    'Design authentic tasks with appropriate scaffolding.',
    'Discuss when constructivist approaches work and when they need explicit guidance.',
  ],
  plainEnglish:
    'Constructivism says people do not absorb knowledge like a sponge; they build their understanding by connecting new experiences to what they already know. Good designs give learners meaningful problems and the right amount of support, and let them talk with others.',
  sections: [
    {
      heading: 'Core ideas',
      paragraphs: [
        'Jean Piaget described cognitive development as the active construction of mental structures through assimilating and accommodating experience. Lev Vygotsky stressed the social origin of learning and the zone of proximal development (ZPD): the gap between what a learner can do alone and what they can do with help.',
        'Scaffolding, a term from Wood, Bruner and Ross (1976), describes temporary support that is withdrawn as the learner becomes competent.',
      ],
    },
    {
      heading: 'Design implications',
      bullets: [
        'Use authentic, job-like problems rather than abstract exercises.',
        'Provide scaffolds: hints, templates, worked examples, coaching, then fade them.',
        'Encourage collaboration and discussion, since talking clarifies thinking.',
        'Surface and challenge prior misconceptions.',
        'Include reflection so learners articulate what they learned.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Methods that apply it',
      table: [
        ['Method', 'Description', 'Workplace example'],
        ['Problem-based learning', 'Learners work on an open problem to discover needed knowledge', 'A team diagnoses a real quality failure'],
        ['Case method', 'Discussion of detailed real cases', 'Review of a major incident'],
        ['Cognitive apprenticeship', 'Experts model, coach and fade support', 'Shadowing a senior designer then leading'],
        ['Communities of practice', 'Groups learn through shared practice', 'A monthly design-critique group'],
      ],
    },
    {
      heading: 'Cautions',
      paragraphs: [
        'Pure discovery learning with little guidance often disappoints for novices (Kirschner, Sweller and Clark, 2006); effective constructivist designs are strongly structured and guided. Constructivism is also a view of learning rather than a single teaching method, so activity does not equal learning: ask what thinking the task forces.',
      ],
      callout: { tone: 'warning', text: 'Hands-on is not the same as minds-on. Check that the activity requires the thinking you want learners to practise.' },
    },
  ],
  steps: [
    { title: 'Find an authentic problem', detail: 'Use a real situation with the same ambiguity as the job.' },
    { title: 'Diagnose prior knowledge and misconceptions', detail: 'Pre-check or ask learners to predict.' },
    { title: 'Design scaffolds', detail: 'Hints, templates, examples, coaching.' },
    { title: 'Add collaboration', detail: 'Pairs or small groups with clear roles.' },
    { title: 'Debrief and reflect', detail: 'Make learners explain their reasoning.' },
    { title: 'Fade support', detail: 'Reduce scaffolds as competence grows.' },
  ],
  examples: [
    {
      title: 'Root-cause workshop',
      body: 'Participants receive anonymised incident data and a templated cause-and-effect diagram. In groups they propose causes, a facilitator prompts them to find evidence, and a debrief compares their reasoning with an expert\'s. The template is removed in the second round.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Leaving novices to "discover" everything.', fix: 'Provide structure and worked examples first.' },
    { mistake: 'Confusing activity with learning.', fix: 'Design tasks that force the target thinking and debrief them.' },
    { mistake: 'Never fading scaffolds.', fix: 'Plan how and when support is withdrawn.' },
  ],
  bestPractices: [
    'Anchor activities in real work artefacts.',
    'Plan the debrief as carefully as the task.',
    'Use expert modelling before asking for independent work.',
  ],
  interviewQuestions: [
    { q: 'What is the zone of proximal development and how do you use it?', a: 'It is the range between what a learner can do alone and what they can do with support. I design tasks slightly beyond their current level with scaffolds such as hints and coaching, then fade the support as they improve.' },
    { q: 'What are the risks of constructivist approaches?', a: 'Minimal guidance can overload novices, and activity does not guarantee learning. I use strong structure, worked examples for novices and a careful debrief.' },
  ],
  questions: [
    mc('q-con-1', 'beginner', C, 'The central claim of constructivism is that learners…', ['Absorb information passively', 'Actively build understanding from experience', 'Learn only through rewards', 'Cannot learn socially'], 1, 'Learning is an active construction of meaning.'),
    fill('q-con-2', 'beginner', C, 'Vygotsky\'s zone of ______ development describes the gap between independent and supported performance.', ['proximal'], 'The zone of proximal development.'),
    match('q-con-3', 'intermediate', C, 'Match the theorist to the idea.', [['Piaget', 'Active construction of mental structures'], ['Vygotsky', 'Social origin of learning and the ZPD'], ['Wood, Bruner and Ross', 'Scaffolding'], ['Kirschner, Sweller and Clark', 'Limits of minimal guidance']], 'These authors shaped the constructivism debate.'),
    tf('q-con-4', 'beginner', C, 'Scaffolding means temporary support that is withdrawn as learners improve.', true, 'Fading is a defining feature.'),
    mc('q-con-5', 'intermediate', C, 'Which activity best reflects constructivist design?', ['Reading a policy aloud', 'Diagnosing a real incident in groups with templates and a debrief', 'A recall quiz', 'A lecture'], 1, 'It is authentic, collaborative, scaffolded and reflective.'),
    mc('q-con-6', 'intermediate', C, 'A novice team is given an unstructured problem and fails. What is the likely issue?', ['They are lazy', 'Insufficient scaffolding for their expertise', 'The problem is too authentic', 'Group work never works'], 1, 'Novices need guidance and worked examples.'),
    multi('q-con-7', 'intermediate', C, 'Which TWO are scaffolds?', ['Hints', 'Templates', 'Removing all support at once', 'Longer lectures'], [0, 1], 'Scaffolds are temporary supports.'),
    order('q-con-8', 'intermediate', C, 'Order a constructivist activity cycle.', ['Present an authentic problem', 'Learners work with scaffolds', 'Debrief and reflect', 'Fade support in the next round'], 'Support is reduced across rounds.'),
    dec('q-con-9', 'decision', 'advanced', C, 'A group-work activity is lively but learners cannot explain the principle afterwards.', 'What should you add?', ['More groups', 'A structured debrief that connects the task to the principle', 'A longer break', 'A quiz only'], 1, 'Debriefing converts activity into learning.'),
    tf('q-con-10', 'advanced', C, 'Hands-on activity always means learners are thinking about the target concepts.', false, 'Activity does not equal learning; design for the thinking.'),
    dec('q-con-11', 'case', 'advanced', C, 'You want a monthly design-critique group to continue learning together. Which concept fits?', 'Choose the best answer.', ['Programmed instruction', 'Communities of practice', 'Drill and practice', 'Rote learning'], 1, 'Communities of practice support learning through shared work.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Learners build understanding; design authentic tasks with scaffolds.',
    'Support should fade as competence grows.',
    'Activity is not learning: debrief and check the thinking.',
  ],
  references: [
    { citation: 'Vygotsky, L. (1978). Mind in Society. Harvard University Press.', kind: 'book' },
    { citation: 'Wood, D., Bruner, J. & Ross, G. (1976). The role of tutoring in problem solving.', kind: 'framework' },
    { citation: 'Kirschner, P., Sweller, J. & Clark, R. (2006). Why minimal guidance during instruction does not work.', kind: 'framework' },
  ],
};
