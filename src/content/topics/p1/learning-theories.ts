import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const learningTheories: TopicInput = {
  id: 'id-learning-theories',
  pathId: 'p1-fundamentals',
  title: 'Learning Theories',
  description: 'A practical overview of the major families of learning theory and how a designer uses them without becoming a theorist.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-pedagogy'],
  learningObjectives: [
    'Name the main families of learning theory and their central claim about how learning happens.',
    'Match typical instructional strategies to the theory that motivates them.',
    'Explain why designers combine theories rather than choosing one.',
  ],
  plainEnglish:
    'Learning theories are explanations of how people learn. Each captures part of the picture. Behaviourism focuses on observable responses and feedback, cognitivism on how the mind processes and stores information, constructivism on learners building meaning from experience, and social learning on watching and working with others. Designers borrow tools from each.',
  sections: [
    {
      heading: 'The main families',
      table: [
        ['Family', 'Core idea', 'Typical strategies'],
        ['Behaviourism', 'Learning is a change in behaviour shaped by reinforcement', 'Drills, immediate feedback, shaping, mastery checks'],
        ['Cognitivism', 'Learning is processing and organising information in memory', 'Chunking, worked examples, signalling, retrieval practice'],
        ['Constructivism', 'Learners actively build understanding from experience', 'Problem-based tasks, scaffolding, collaboration'],
        ['Social learning', 'People learn by observing and imitating others (Bandura)', 'Modelling, coaching, communities of practice'],
        ['Connectivism', 'Learning occurs across networks of people and information (Siemens, 2005)', 'Curated networks, communities, resource sharing'],
      ],
      paragraphs: ['Connectivism is influential in practice writing but is contested as a theory; treat it as a lens on networked learning, not an established account of cognition.'],
    },
    {
      heading: 'Why not pick one',
      paragraphs: [
        'Each family is strong for certain kinds of learning. Procedural fluency benefits from behaviourist practice and feedback; complex knowledge needs cognitive support such as worked examples; messy real-world judgement benefits from constructivist tasks and social learning. A designer chooses strategies by the learning goal and the evidence, using theory as a source of ideas.',
      ],
      callout: { tone: 'tip', text: 'Ask "what kind of learning is this?" first: facts, procedures, judgement or attitudes. Then choose the strategies that fit.' },
    },
    {
      heading: 'Learning science versus popular myths',
      paragraphs: [
        'Several widely repeated ideas lack good evidence, for example matching instruction to "learning styles" (visual, auditory, kinaesthetic), the "learning pyramid" percentages and the claim that people use only 10% of their brains. Reviews such as Pashler et al. (2008) found no adequate evidence that matching instruction to learning styles improves outcomes. Evidence-supported strategies include retrieval practice, spacing, worked examples and feedback.',
      ],
    },
  ],
  steps: [
    { title: 'Classify the learning goal', detail: 'Facts, procedures, judgement or attitudes.' },
    { title: 'Select strategies from the fitting families', detail: 'For example practice with feedback for procedures.' },
    { title: 'Check the evidence', detail: 'Prefer strategies with solid research support.' },
    { title: 'Combine deliberately', detail: 'Use direction, then problems, then social learning where useful.' },
    { title: 'Test with learners', detail: 'Observe results and adjust.' },
  ],
  examples: [
    {
      title: 'One programme, three theories',
      body: 'A programme for new call-centre agents uses behaviourist drills with instant feedback to build fluency on the system, a cognitive worked-example sequence for the billing rules and constructivist scenarios with peer debriefs to build judgement on difficult calls.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Declaring loyalty to one theory.', fix: 'Choose strategies by learning goal and evidence.' },
    { mistake: 'Designing for "learning styles".', fix: 'Design for the content and task; offer multiple representations where they help everyone.' },
    { mistake: 'Quoting percentage "retention pyramids".', fix: 'Do not cite figures without a verifiable source.' },
  ],
  bestPractices: [
    'Name the theory behind a design choice only when it helps stakeholders.',
    'Prefer retrieval practice, spacing and feedback, which have strong support.',
    'Keep a short list of evidence sources you trust.',
  ],
  interviewQuestions: [
    { q: 'Which learning theory do you follow?', a: 'None exclusively. I classify the learning goal and choose strategies that fit and have evidence behind them: practice with feedback for procedures, worked examples to manage cognitive load, scenarios and coaching for judgement.' },
    { q: 'What do you think about learning styles?', a: 'Reviews have not found good evidence that matching instruction to styles improves learning. I focus on the content and task, and use multiple representations because they help everyone.' },
  ],
  questions: [
    mc('q-lt-1', 'beginner', C, 'Which theory focuses on observable behaviour shaped by reinforcement?', ['Constructivism', 'Behaviourism', 'Connectivism', 'Humanism'], 1, 'Behaviourism studies observable responses and their consequences.'),
    match('q-lt-2', 'beginner', C, 'Match the theory to its core idea.', [['Behaviourism', 'Behaviour shaped by reinforcement'], ['Cognitivism', 'Processing and organising information'], ['Constructivism', 'Learners build understanding'], ['Social learning', 'Learning by observing others']], 'Each theory emphasises a different part of learning.'),
    tf('q-lt-3', 'beginner', C, 'A designer should pick one learning theory and use it for every project.', false, 'Different learning goals call for different strategies.'),
    mc('q-lt-4', 'intermediate', C, 'Which strategy best matches procedural fluency?', ['Open discovery', 'Practice with immediate feedback', 'A long lecture', 'Reflection only'], 1, 'Procedures are built through repeated practice with feedback.'),
    mc('q-lt-5', 'intermediate', C, 'Which statement about learning styles is best supported by research reviews?', ['Matching instruction to style improves outcomes', 'There is no adequate evidence that matching improves outcomes', 'Visual learners cannot learn from text', 'Styles are fixed for life'], 1, 'Pashler et al. (2008) found no adequate evidence for the matching hypothesis.'),
    multi('q-lt-6', 'intermediate', C, 'Which TWO strategies have strong research support?', ['Retrieval practice', 'Spacing', 'Matching to learning styles', 'Learning pyramid percentages'], [0, 1], 'Retrieval practice and spacing are well supported.'),
    fill('q-lt-7', 'intermediate', C, 'Social learning theory is associated with Albert ______.', ['Bandura'], 'Bandura developed social learning theory.'),
    mc('q-lt-8', 'advanced', C, 'Your goal is judgement in ambiguous customer situations. Which combination fits best?', ['Drills only', 'Scenarios, coaching and peer debriefs', 'A reading list', 'A multiple-choice quiz'], 1, 'Judgement benefits from realistic problems and social learning.'),
    dec('q-lt-9', 'decision', 'advanced', C, 'A stakeholder cites a "learning pyramid" saying people remember 90% of what they do.', 'What is the best response?', ['Accept it', 'Explain that the figures lack a verifiable source and propose practice-based design supported by real evidence', 'Argue loudly', 'Ignore it'], 1, 'Correct myths politely while still supporting active practice.'),
    tf('q-lt-10', 'intermediate', C, 'Connectivism is universally accepted as a scientific theory of cognition.', false, 'It is influential but contested.'),
    dec('q-lt-11', 'case', 'advanced', C, 'Which classification of learning goals should come first when choosing strategies?', 'Choose the best answer.', ['Pick the tool', 'Decide whether the goal is facts, procedures, judgement or attitudes', 'Pick the colour scheme', 'Pick the duration'], 1, 'The type of learning determines which strategies fit.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Major families capture different parts of learning; combine them by goal.',
    'Retrieval practice, spacing and feedback have strong support; learning styles do not.',
    'Be cautious about popular statistics without a source.',
  ],
  references: [
    { citation: 'Pashler, H. et al. (2008). Learning styles: concepts and evidence. Psychological Science in the Public Interest.', kind: 'framework' },
    { citation: 'Bandura, A. (1977). Social Learning Theory. Prentice Hall.', kind: 'book' },
    { citation: 'Siemens, G. (2005). Connectivism: a learning theory for the digital age.', kind: 'framework' },
  ],
};
