import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const idVsLxd: TopicInput = {
  id: 'id-vs-lxd',
  pathId: 'p1-fundamentals',
  title: 'Instructional Design vs Learning Experience Design',
  description: 'How the two terms overlap and differ, and how to borrow the best of both without getting trapped in the labels.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-role'],
  learningObjectives: [
    'Explain the usual distinction drawn between instructional design and learning experience design.',
    'Identify design-thinking and user-experience methods that strengthen instructional design.',
    'Argue why the practical answer is a combined approach rather than choosing a label.',
  ],
  plainEnglish:
    'Instructional design usually starts from the performance needed and works systematically to objectives, practice and assessment. Learning experience design (LXD) borrows from user-experience and design thinking and starts from the learner\'s context, motivation and journey. Good designers use both: a solid structure that people actually want to use.',
  sections: [
    {
      heading: 'The common distinction',
      table: [
        ['', 'Instructional design (ID)', 'Learning experience design (LXD)'],
        ['Starting point', 'Performance gap and objectives', 'Learner needs, context and journey'],
        ['Typical tools', 'Task analysis, objectives, storyboards, assessment design', 'Interviews, empathy maps, personas, prototyping, usability testing'],
        ['Emphasis', 'Effectiveness and alignment', 'Engagement, usability and the whole experience'],
        ['Risk if overdone', 'Correct but dull or hard to use', 'Delightful but not changing performance'],
      ],
      paragraphs: [
        'The term learning experience design has been popularised by practitioners such as Niels Floor and others since the late 2010s. It is not a rigorously separate discipline, and many experienced instructional designers have always used learner research. Treat the contrast as a spectrum of emphasis.',
      ],
    },
    {
      heading: 'What LXD adds',
      bullets: [
        'Learner research beyond a demographic profile: observing real work and learning contexts.',
        'Prototyping early and testing with real users before full build.',
        'Attention to the whole journey, including before, between and after formal learning.',
        'Usability and accessibility as design requirements, not afterthoughts.',
      ],
      paragraphs: [],
    },
    {
      heading: 'What ID keeps',
      paragraphs: [
        'Systematic alignment of objectives, practice and assessment, evidence-based use of learning science and a connection to measurable outcomes remain essential. An engaging experience that does not change what people do on the job has not met the brief.',
      ],
      callout: { tone: 'tip', text: 'Ask two questions of every design: will it change performance, and will people actually want to use it?' },
    },
    {
      heading: 'Using the labels sensibly',
      paragraphs: [
        'Job adverts use both terms loosely. In an interview, describe your process and evidence, then say which methods you use, instead of defending a label.',
      ],
    },
  ],
  steps: [
    { title: 'Start with the performance need', detail: 'Define the business result and the observable behaviours.' },
    { title: 'Research the learners in context', detail: 'Interview and observe; capture constraints, motivation and barriers.' },
    { title: 'Prototype cheaply', detail: 'Paper or clickable sketches of the key activities.' },
    { title: 'Test with real learners', detail: 'Watch where they struggle or disengage and revise.' },
    { title: 'Align objectives, practice and assessment', detail: 'Check the structure holds after revisions.' },
    { title: 'Evaluate performance and experience', detail: 'Measure behaviour change and learner experience together.' },
  ],
  examples: [
    {
      title: 'Adding a usability test to a compliance module',
      body: 'A well-aligned compliance module had a 40% drop-off at the third screen. A 30-minute usability test with five employees showed the navigation hid the "continue" control on mobile. Fixing it raised completion to 93% without changing the learning design. The objectives and assessment were already sound; the experience was not.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Arguing about labels instead of results.', fix: 'Describe the process and the evidence of outcomes.' },
    { mistake: 'Treating LXD as decoration.', fix: 'Use it to understand learners and test usability, not just to add polish.' },
    { mistake: 'Ignoring performance outcomes in the name of experience.', fix: 'Keep the link to a measurable result.' },
  ],
  bestPractices: [
    'Test paper prototypes with at least five real learners.',
    'Include accessibility checks in every review.',
    'Keep an alignment check between objectives, practice and assessment.',
  ],
  interviewQuestions: [
    { q: 'What is the difference between instructional design and learning experience design?', a: 'Instructional design usually starts from performance and objectives and emphasises alignment and effectiveness; LXD starts from the learner\'s context and journey and borrows user-experience methods. In practice I combine them: structure for effectiveness, research and testing for usability and engagement.' },
    { q: 'Which LXD methods do you use?', a: 'Learner interviews and observation, personas based on evidence, journey mapping, low-fidelity prototypes and usability tests, alongside alignment of objectives, practice and assessment.' },
  ],
  questions: [
    mc('q-lxd-1', 'beginner', C, 'LXD is usually distinguished from ID mainly by its emphasis on…', ['Longer courses', 'Learner context, journey and usability', 'Avoiding assessment', 'Using only video'], 1, 'LXD borrows from user-experience and design thinking.'),
    tf('q-lxd-2', 'beginner', C, 'LXD and ID are completely separate, incompatible disciplines.', false, 'They overlap heavily, and good practice uses methods from both.'),
    match('q-lxd-3', 'intermediate', C, 'Match the method to the approach it is most associated with.', [['Task analysis', 'ID'], ['Empathy map', 'LXD'], ['Objective–assessment alignment', 'ID'], ['Usability testing', 'LXD']], 'Both toolkits are useful; this shows typical associations.'),
    mc('q-lxd-4', 'intermediate', C, 'A beautiful module has no effect on job performance. Which is the best diagnosis?', ['The experience was too good', 'The design lost its link to a measurable performance outcome', 'Learners were unmotivated', 'The tool was wrong'], 1, 'Experience without a performance link misses the brief.'),
    mc('q-lxd-5', 'intermediate', C, 'A correct, well-aligned module has high drop-off. Which LXD method would help most?', ['Rewrite objectives', 'Usability testing with real learners', 'Add more content', 'Increase the pass mark'], 1, 'Observing real use reveals experience problems quickly.'),
    multi('q-lxd-6', 'intermediate', C, 'Which TWO belong in a combined approach?', ['Aligning objectives, practice and assessment', 'Prototyping and testing with learners', 'Skipping learner research', 'Choosing one label and ignoring the other'], [0, 1], 'The combination gives structure and usability.'),
    tf('q-lxd-7', 'beginner', C, 'Usability and accessibility should be treated as design requirements.', true, 'They affect whether learners can use the material at all.'),
    fill('q-lxd-8', 'beginner', C, 'LXD borrows heavily from user ______ design.', ['experience'], 'LXD adopts user-experience (UX) methods.'),
    dec('q-lxd-9', 'decision', 'advanced', C, 'A stakeholder says "we need LXD, not boring instructional design". How do you respond?', 'Choose the best answer.', ['Argue about definitions', 'Agree the outcome first, then show how research, prototyping and aligned practice together deliver it', 'Refuse the request', 'Switch to video only'], 1, 'Shift the conversation from labels to outcomes and methods.'),
    mc('q-lxd-10', 'advanced', C, 'How should you answer "Are you an ID or an LXD?" in an interview?', ['Pick one and defend it', 'Describe your process, methods and evidence of results', 'Say you do neither', 'Ask them to define it'], 1, 'Concrete evidence beats label debates.'),
    dec('q-lxd-11', 'case', 'advanced', C, 'Five learners in a prototype test all miss the same instruction.', 'What should you do?', ['Blame the learners', 'Revise the instruction and retest', 'Ignore it', 'Add a longer introduction'], 1, 'Repeated confusion is a design signal, not a learner flaw.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'ID emphasises performance and alignment; LXD emphasises learner context and usability.',
    'The best practice combines both.',
    'Test prototypes with real learners and keep the link to measurable results.',
  ],
  references: [
    { citation: 'Floor, N. (2018). This is Learning Experience Design. New Riders.', kind: 'book' },
    { citation: 'Brown, T. (2008). Design thinking. Harvard Business Review.', kind: 'framework' },
  ],
};
