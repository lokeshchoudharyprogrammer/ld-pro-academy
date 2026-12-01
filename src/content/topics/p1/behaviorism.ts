import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const behaviorism: TopicInput = {
  id: 'id-behaviorism',
  pathId: 'p1-fundamentals',
  title: 'Behaviorism',
  description: 'How reinforcement, practice and feedback shape behaviour, and where that is exactly what corporate training needs.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-learning-theories'],
  learningObjectives: [
    'Explain classical and operant conditioning in plain terms.',
    'Apply behaviourist principles such as immediate feedback, shaping and mastery practice.',
    'Recognise the limits of behaviourism for complex judgement and motivation.',
  ],
  plainEnglish:
    'Behaviourism says learning is a change in what people do, and it changes when actions have consequences. If a correct action is followed by useful feedback or reward, it is more likely to be repeated. This is the logic behind drills, practice with instant feedback and step-by-step mastery.',
  sections: [
    {
      heading: 'Key ideas',
      paragraphs: [
        'Classical conditioning (Pavlov) shows that a neutral cue can come to trigger a response when repeatedly paired with a stimulus. Operant conditioning (Thorndike\'s law of effect and Skinner) shows that behaviour followed by reinforcement becomes more likely and behaviour followed by punishment or no reinforcement becomes less likely.',
      ],
      table: [
        ['Concept', 'Meaning', 'Workplace example'],
        ['Positive reinforcement', 'Adding something desirable after the behaviour', 'Praise after a correct escalation'],
        ['Negative reinforcement', 'Removing something unpleasant after the behaviour', 'Fewer audits for staff who comply'],
        ['Punishment', 'Adding something unpleasant to reduce a behaviour', 'A warning for skipping a step'],
        ['Shaping', 'Reinforcing successive approximations', 'Adding steps to a complex task gradually'],
        ['Schedule of reinforcement', 'Pattern of when reinforcement is delivered', 'Frequent feedback early, less later'],
      ],
    },
    {
      heading: 'Where it works well',
      bullets: [
        'Building fluency in procedures such as software workflows, safety drills and data entry.',
        'Practice with immediate feedback (for example simulations that show the result of each action).',
        'Mastery learning: learners move on only after meeting a standard.',
        'Compliance behaviours that must become habits.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Limits',
      paragraphs: [
        'Behaviourism treats the mind as a black box, so it says little about understanding, judgement and motivation. Heavy reliance on extrinsic rewards can reduce intrinsic motivation in some conditions, and punishment often produces avoidance and hiding of errors rather than learning. Complex tasks need cognitive and social strategies as well.',
      ],
      callout: { tone: 'warning', text: 'In workplaces, a "punishment" culture around errors suppresses reporting. Design feedback to be informative rather than punitive.' },
    },
  ],
  steps: [
    { title: 'Define the observable behaviour', detail: 'What exactly should people do?' },
    { title: 'Break it into steps', detail: 'Sequence from simple to complex.' },
    { title: 'Provide practice with immediate feedback', detail: 'Show what happened and why.' },
    { title: 'Reinforce correct performance', detail: 'Use recognition and progress, not just completion.' },
    { title: 'Set a mastery standard', detail: 'Define what counts as proficient.' },
    { title: 'Fade prompts and feedback', detail: 'Move towards independent performance.' },
  ],
  examples: [
    {
      title: 'System fluency drill',
      body: 'New agents practise a ten-step account-update workflow in a sandbox. After each step the sandbox shows the result and flags errors. Agents repeat until they complete the workflow three times without error in under four minutes. The mastery rule ensures nobody goes live on an unproven skill.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Using punishment as the main feedback.', fix: 'Give informative, specific feedback and reinforce correct actions.' },
    { mistake: 'Delayed feedback.', fix: 'Give feedback as close to the action as possible.' },
    { mistake: 'Applying drills to judgement skills.', fix: 'Add scenarios and reflection for complex tasks.' },
  ],
  bestPractices: [
    'Use simulations that show consequences immediately.',
    'Set explicit mastery criteria.',
    'Combine with cognitive and social strategies for complex skills.',
  ],
  interviewQuestions: [
    { q: 'Where do behaviourist principles still matter in corporate learning?', a: 'In building procedural fluency and habits: practice with immediate feedback, mastery criteria and shaping complex tasks step by step. They are less useful alone for judgement and motivation.' },
    { q: 'What is the difference between negative reinforcement and punishment?', a: 'Negative reinforcement removes something unpleasant after a behaviour to make it more likely; punishment adds something unpleasant (or removes something pleasant) to make the behaviour less likely.' },
  ],
  questions: [
    mc('q-beh-1', 'beginner', C, 'Operant conditioning is mainly about…', ['Associating cues with reflexes', 'Behaviour changed by its consequences', 'Mental models', 'Group discussion'], 1, 'Operant conditioning links behaviour to its consequences.'),
    match('q-beh-2', 'intermediate', C, 'Match the term to the example.', [['Positive reinforcement', 'Praise after a correct action'], ['Negative reinforcement', 'Removing an unpleasant task after compliance'], ['Punishment', 'A warning to reduce a behaviour'], ['Shaping', 'Reinforcing successive approximations']], 'These concepts describe different relationships between behaviour and consequence.'),
    tf('q-beh-3', 'beginner', C, 'Immediate feedback is a core behaviourist principle.', true, 'Reinforcement is most effective when it follows the action closely.'),
    mc('q-beh-4', 'intermediate', C, 'Which skill is best matched to behaviourist drills?', ['Negotiating complex contracts', 'Completing a software workflow fluently', 'Ethical judgement', 'Strategic planning'], 1, 'Procedural fluency benefits from repetition and feedback.'),
    fill('q-beh-5', 'beginner', C, 'B.F. ______ developed operant conditioning research.', ['Skinner'], 'Skinner was the leading figure in operant conditioning.'),
    mc('q-beh-6', 'intermediate', C, 'What is a likely effect of punishing error reports in a safety culture?', ['More reporting', 'Hidden errors and less reporting', 'Faster learning', 'Better morale'], 1, 'People avoid reporting when it is punished.'),
    multi('q-beh-7', 'intermediate', C, 'Which TWO are strengths of behaviourist design?', ['Clear mastery criteria', 'Immediate feedback on actions', 'Explaining deep conceptual understanding', 'Building judgement alone'], [0, 1], 'Behaviourist design is strong on practice, feedback and standards.'),
    order('q-beh-8', 'intermediate', C, 'Order a behaviourist design sequence.', ['Define the observable behaviour', 'Break into steps', 'Practise with immediate feedback', 'Set mastery standard', 'Fade prompts'], 'Specify, sequence, practise, standardise and fade.'),
    dec('q-beh-9', 'decision', 'advanced', C, 'A trainee passes a quiz but cannot perform the workflow in the system. What do you add?', 'Choose the best answer.', ['A harder quiz', 'Sandbox practice with step feedback and a mastery criterion', 'A longer lecture', 'A poster'], 1, 'Performance requires practice, not just knowledge.'),
    tf('q-beh-10', 'advanced', C, 'Behaviourism fully explains how experts make complex judgements.', false, 'It says little about internal reasoning.'),
    dec('q-beh-11', 'case', 'advanced', C, 'A manager wants to give bonus points for course completion to improve results.', 'What is the main risk?', ['None', 'Rewarding completion rather than performance can reinforce the wrong behaviour', 'Higher engagement always', 'Lower cost'], 1, 'Reinforcement should target the desired performance.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Behaviour changes through consequences, practice and feedback.',
    'Strong for procedures and habits; weak for judgement and motivation alone.',
    'Make feedback informative and mastery-based rather than punitive.',
  ],
  references: [
    { citation: 'Skinner, B.F. (1953). Science and Human Behavior. Macmillan.', kind: 'book' },
    { citation: 'Thorndike, E. (1911). Animal Intelligence. Macmillan.', kind: 'book' },
  ],
};
