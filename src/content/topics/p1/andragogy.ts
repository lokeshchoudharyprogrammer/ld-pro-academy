import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const andragogy: TopicInput = {
  id: 'id-andragogy',
  pathId: 'p1-fundamentals',
  title: 'Andragogy',
  description: 'Knowles\' model of adult learning: its assumptions, how to apply them in corporate design, and where the evidence is weaker.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-adult-learning'],
  learningObjectives: [
    'State the main andragogical assumptions identified by Malcolm Knowles.',
    'Translate each assumption into a concrete design choice.',
    'Explain the criticisms of andragogy and why it is a guide, not a law.',
  ],
  plainEnglish:
    'Andragogy is a set of ideas about how adults tend to learn: they want to know why something matters, bring experience, want to solve real problems and prefer some say in how they learn. It is a useful design checklist, but adults are not all alike and some need more structure than the theory suggests.',
  sections: [
    {
      heading: 'Knowles\' assumptions',
      paragraphs: [
        'Malcolm Knowles popularised the term andragogy in English from the 1960s. His later formulation lists six assumptions about adult learners.',
      ],
      table: [
        ['Assumption', 'Design implication'],
        ['Need to know why', 'Open with the problem and the benefit to the learner'],
        ['Self-concept: self-directed', 'Offer choices of path, pace or examples'],
        ['Experience as a resource', 'Use discussion, comparison and real cases from their work'],
        ['Readiness linked to life tasks', 'Time learning near the moment of need'],
        ['Problem-centred orientation', 'Organise around tasks and problems, not subjects'],
        ['Internal motivation', 'Appeal to growth, competence and autonomy more than rewards'],
      ],
    },
    {
      heading: 'Applying it in corporate learning',
      bullets: [
        'State the business reason and the personal "what\'s in it for me" early.',
        'Replace long lectures with scenarios drawn from learners\' real work.',
        'Let experienced people skip what they already master, using a pre-test or branching.',
        'Provide just-in-time support so learning links to a live task.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Criticisms and limits',
      paragraphs: [
        'Researchers have questioned whether andragogy is a theory or a set of principles, and whether the assumptions describe adults specifically: many children also benefit from relevance and autonomy, and many adults need guidance in unfamiliar areas. Evidence that following these assumptions improves outcomes is mixed. Use them as design heuristics and verify with your own learner data.',
      ],
      callout: { tone: 'warning', text: 'Do not equate "self-directed" with "unguided". Novices in a topic usually need clear structure and worked examples.' },
    },
  ],
  steps: [
    { title: 'Find the learner\'s real task', detail: 'What problem will they solve with this?' },
    { title: 'Write a "why this matters" opening', detail: 'Use a real incident or metric they recognise.' },
    { title: 'Build in their experience', detail: 'Add reflection or discussion prompts about their own cases.' },
    { title: 'Add choice where it is safe', detail: 'Let learners select scenarios, order or depth.' },
    { title: 'Scaffold for novices', detail: 'Provide structure and worked examples for new topics.' },
    { title: 'Check with learner data', detail: 'Observe whether choice and relevance change engagement and results.' },
  ],
  examples: [
    {
      title: 'Same topic, andragogical redesign',
      body: 'A 60-minute data-privacy lecture became a 20-minute module that opened with a recent breach in the organisation, let learners pick the scenario closest to their role (HR, sales or support), and ended with a one-page job aid. Learners rated relevance 4.4 versus 3.1 before, and a spot check showed fewer misdirected emails.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Assuming all adults are self-directed in every topic.', fix: 'Provide structure for novices and choice for experienced learners.' },
    { mistake: 'Using "adults learn by doing" as a reason to skip explanation.', fix: 'Give clear explanation and worked examples before open problems.' },
    { mistake: 'Treating the assumptions as proven facts.', fix: 'Treat them as heuristics and test them with your own audience.' },
  ],
  bestPractices: [
    'Open with relevance in the learners\' own terms.',
    'Use real work artefacts in activities.',
    'Offer choice, but guard against overwhelming novices.',
  ],
  interviewQuestions: [
    { q: 'How do you apply andragogy in your designs?', a: 'I open with why the topic matters to their work, use real cases, let experienced learners test out or choose paths, and organise around tasks. I also scaffold for novices, because self-direction depends on prior knowledge.' },
    { q: 'What are the criticisms of andragogy?', a: 'It is more a set of principles than a tested theory, the assumptions are not unique to adults, and evidence that applying them improves outcomes is mixed. I use it as a heuristic and verify with learner data.' },
  ],
  questions: [
    mc('q-andr-1', 'beginner', C, 'Who popularised the term andragogy in English?', ['Malcolm Knowles', 'Benjamin Bloom', 'Donald Kirkpatrick', 'Albert Bandura'], 0, 'Malcolm Knowles developed and promoted andragogy from the 1960s.'),
    tf('q-andr-2', 'beginner', C, 'Andragogy assumes adults need to know why they are learning something.', true, 'The "need to know" assumption leads to opening with relevance.'),
    match('q-andr-3', 'intermediate', C, 'Match the assumption to the design implication.', [['Need to know why', 'Open with the problem and benefit'], ['Experience as a resource', 'Use real cases and discussion'], ['Problem-centred orientation', 'Organise around tasks'], ['Internal motivation', 'Appeal to growth and competence']], 'Each assumption suggests a concrete design choice.'),
    mc('q-andr-4', 'intermediate', C, 'A novice learner is given a fully open-ended task with no guidance. What is the likely result?', ['Deep learning', 'Overload and poor learning', 'Faster mastery', 'Increased motivation'], 1, 'Novices usually need structure before open problems.'),
    mc('q-andr-5', 'intermediate', C, 'Which design choice best reflects "experience as a resource"?', ['A long lecture', 'Scenarios and discussion drawn from learners\' own work', 'A quiz on definitions', 'A reading list'], 1, 'Using their experience values and builds on it.'),
    fill('q-andr-6', 'beginner', C, 'Andragogy is often contrasted with ______, the teaching of children.', ['pedagogy'], 'Knowles contrasted andragogy with pedagogy.'),
    multi('q-andr-7', 'intermediate', C, 'Which TWO are valid criticisms of andragogy?', ['It is more a set of principles than a tested theory', 'Its assumptions are not unique to adults', 'It has been fully proven to raise results', 'It applies only to engineers'], [0, 1], 'Critics question both its theoretical status and its adult-specificity.'),
    dec('q-andr-8', 'decision', 'advanced', C, 'A group includes both senior analysts and new joiners on the same topic.', 'What is the best design response?', ['One path for everyone', 'A short pre-check with branching so experienced people skip basics and novices get structure', 'Only a lecture', 'Remove the novices'], 1, 'Branching respects experience while scaffolding novices.'),
    mc('q-andr-9', 'advanced', C, 'Why should you test andragogical choices with your own learners?', ['They are always wrong', 'Evidence for their effect on outcomes is mixed', 'They are illegal', 'They are too expensive'], 1, 'Verify heuristics against real data.'),
    tf('q-andr-10', 'intermediate', C, '"Self-directed" means learners should never receive structure.', false, 'Self-direction depends on prior knowledge; novices need guidance.'),
    dec('q-andr-11', 'document-review', 'advanced', C, 'A module opens with: "This module covers Section 4.2 of the policy." What andragogical principle is ignored?', 'Choose the best answer.', ['Self-concept', 'Need to know why it matters', 'Pacing', 'Navigation'], 1, 'There is no statement of the problem or benefit to the learner.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Knowles\' assumptions are a useful design checklist: need to know, self-direction, experience, readiness, problem-centred learning and internal motivation.',
    'Self-direction does not mean no structure; novices need scaffolding.',
    'Treat andragogy as a heuristic and test it with your learners.',
  ],
  references: [
    { citation: 'Knowles, M., Holton, E. & Swanson, R. (2015). The Adult Learner (8th ed.). Routledge.', kind: 'book' },
    { citation: 'Merriam, S. & Bierema, L. (2014). Adult Learning: Linking Theory and Practice. Jossey-Bass.', kind: 'book' },
  ],
};
