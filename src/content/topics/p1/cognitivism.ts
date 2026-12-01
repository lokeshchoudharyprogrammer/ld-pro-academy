import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const cognitivism: TopicInput = {
  id: 'id-cognitivism',
  pathId: 'p1-fundamentals',
  title: 'Cognitivism',
  description: 'How memory and attention limits shape good design: cognitive load, schemas, worked examples and retrieval practice.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-behaviorism'],
  learningObjectives: [
    'Describe the information-processing view of learning and the limits of working memory.',
    'Explain intrinsic, extraneous and germane cognitive load and how to manage each.',
    'Apply strategies such as chunking, worked examples, signalling and retrieval practice.',
  ],
  plainEnglish:
    'Cognitivism looks inside the head. People can hold only a little new information in mind at once, and learning means building organised knowledge in long-term memory. Good design avoids overloading working memory with clutter and gives learners structures that make new ideas easier to store and retrieve.',
  sections: [
    {
      heading: 'The information-processing view',
      paragraphs: [
        'Sensory input is filtered by attention, held briefly in working memory and, with processing, stored in long-term memory as organised knowledge structures called schemas. Working memory is very limited when handling new information. Miller (1956) popularised the "seven plus or minus two" figure; later work (for example Cowan, 2001) suggests the practical limit for new material is closer to about four chunks.',
      ],
    },
    {
      heading: 'Cognitive load theory',
      paragraphs: ['John Sweller\'s cognitive load theory (1988) distinguishes types of load.'],
      table: [
        ['Type', 'Source', 'Design response'],
        ['Intrinsic', 'Complexity of the material for this learner', 'Sequence from simple to complex; chunk; pre-train key terms'],
        ['Extraneous', 'Poor presentation that adds effort without learning', 'Remove decoration, split attention and redundant text'],
        ['Germane', 'Effort that builds schemas', 'Add practice, examples and prompts that promote understanding'],
      ],
    },
    {
      heading: 'Strategies that follow',
      bullets: [
        'Chunking: break material into meaningful units and sequence them.',
        'Worked examples for novices, fading to problems as expertise grows.',
        'Signalling: highlight key information and show structure.',
        'Avoid split attention: put labels next to the part of a diagram they describe.',
        'Retrieval practice and spacing: recalling information strengthens memory more than rereading (Roediger and Karpicke, 2006).',
        'Mayer\'s multimedia principles, for example avoid unnecessary decoration and do not present identical text and narration together.',
      ],
      paragraphs: [],
      callout: { tone: 'tip', text: 'Test questions are also learning events. Short low-stakes quizzes spaced over time improve retention.' },
    },
  ],
  steps: [
    { title: 'Estimate what is new to the learner', detail: 'Identify prerequisite knowledge and novelty.' },
    { title: 'Chunk and sequence', detail: 'Order from foundations to complexity.' },
    { title: 'Remove extraneous load', detail: 'Cut decoration, redundancy and split attention.' },
    { title: 'Add worked examples', detail: 'Show expert reasoning, then fade support.' },
    { title: 'Build in retrieval and spacing', detail: 'Short quizzes and revisits.' },
    { title: 'Test with real learners', detail: 'Watch for confusion and overload.' },
  ],
  examples: [
    {
      title: 'Redesigning a dense slide',
      body: 'A pricing-rules slide had 180 words, a table and a decorative stock photo. The redesign split it into three screens, placed labels beside each rule, removed the photo and added a worked example followed by a similar problem for the learner to try. Quiz accuracy a week later rose from 54% to 78%.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Adding decoration or background music "for engagement".', fix: 'Add relevance and practice instead.' },
    { mistake: 'Presenting long text and reading it aloud.', fix: 'Use concise on-screen text with narration or diagrams, not both verbatim.' },
    { mistake: 'Skipping prerequisite knowledge.', fix: 'Check and pre-train key terms.' },
  ],
  bestPractices: [
    'Use worked examples for novices.',
    'Space short retrieval practices after the main session.',
    'Keep a "remove one thing" habit during review.',
  ],
  interviewQuestions: [
    { q: 'How does cognitive load theory influence your designs?', a: 'I reduce extraneous load by removing decoration and split attention, manage intrinsic load through chunking and sequencing, and add germane load through worked examples and practice. I test with novices to see where they get overloaded.' },
    { q: 'Why is retrieval practice useful?', a: 'Recalling information strengthens memory more than rereading it, and spacing the practice over time improves long-term retention. I add short low-stakes retrieval after the main learning event.' },
  ],
  questions: [
    mc('q-cog-1', 'beginner', C, 'Cognitivism emphasises…', ['Reinforcement schedules', 'How information is processed, stored and retrieved', 'Group identity', 'Rewards'], 1, 'It studies mental processes such as attention and memory.'),
    match('q-cog-2', 'intermediate', C, 'Match the type of cognitive load to its source.', [['Intrinsic', 'Complexity of the material for the learner'], ['Extraneous', 'Poor presentation'], ['Germane', 'Effort that builds schemas']], 'Designers reduce extraneous load and support germane load.'),
    tf('q-cog-3', 'beginner', C, 'Working memory capacity for new information is very limited.', true, 'Only a few chunks can be handled at once.'),
    mc('q-cog-4', 'intermediate', C, 'Which change most reduces extraneous load?', ['Adding background music', 'Placing labels next to the relevant part of a diagram', 'Adding a stock photo', 'Making text longer'], 1, 'Avoiding split attention reduces unnecessary effort.'),
    mc('q-cog-5', 'intermediate', C, 'Novice learners benefit most from…', ['Open problems with no guidance', 'Worked examples', 'Dense reading', 'Peer debate only'], 1, 'Worked examples reduce load for novices.'),
    fill('q-cog-6', 'beginner', C, 'Cognitive load theory was developed by John ______.', ['Sweller'], 'John Sweller proposed cognitive load theory in 1988.'),
    multi('q-cog-7', 'intermediate', C, 'Which TWO strategies strengthen long-term memory?', ['Retrieval practice', 'Spacing', 'Rereading once', 'Adding decoration'], [0, 1], 'Retrieval and spacing are well supported.'),
    order('q-cog-8', 'intermediate', C, 'Order the guidance sequence for a new skill.', ['Worked example', 'Completion problem', 'Full problem', 'Independent task'], 'Support fades as expertise grows.'),
    dec('q-cog-9', 'decision', 'advanced', C, 'A screen has narration reading identical on-screen paragraphs. What should you do?', 'Choose the best answer.', ['Keep both', 'Use concise on-screen text or a diagram and let narration explain it', 'Increase font size', 'Add animation'], 1, 'Redundant text and narration can increase load.'),
    mc('q-cog-10', 'advanced', C, 'A quiz one week after a session raises later retention mainly because…', ['It is fun', 'Retrieval strengthens memory', 'It is shorter', 'It is graded'], 1, 'The testing effect shows retrieval itself aids learning.'),
    dec('q-cog-11', 'document-review', 'advanced', C, 'A slide has 200 words, three colours of text and a stock photo of smiling people.', 'What is the main problem?', ['It is accessible', 'High extraneous load with no instructional purpose', 'Too few colours', 'Too clear'], 1, 'Decoration and density add load without learning.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Working memory is limited; design to reduce extraneous load.',
    'Use worked examples, chunking and signalling for novices.',
    'Retrieval practice and spacing improve long-term retention.',
  ],
  references: [
    { citation: 'Sweller, J. (1988). Cognitive load during problem solving. Cognitive Science.', kind: 'framework' },
    { citation: 'Mayer, R. (2021). Multimedia Learning (3rd ed.). Cambridge University Press.', kind: 'book' },
    { citation: 'Roediger, H. & Karpicke, J. (2006). Test-enhanced learning. Psychological Science.', kind: 'framework' },
    { citation: 'Cowan, N. (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences.', kind: 'framework' },
  ],
};
