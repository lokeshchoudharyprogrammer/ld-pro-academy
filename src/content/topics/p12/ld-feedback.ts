import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'leadership' as const;

export const ldFeedback: TopicInput = {
  id: 'ld-feedback',
  pathId: 'p12-leadership',
  title: 'Feedback Frameworks',
  description: 'Giving specific, timely and respectful feedback to team members, stakeholders and SMEs, and receiving it well.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['ld-delegation'],
  learningObjectives: [
    'Use a structured model such as SBI to give clear feedback.',
    'Adapt feedback for reinforcing versus corrective situations.',
    'Handle defensive reactions and receive feedback constructively.',
  ],
  plainEnglish:
    'Feedback is information about the effect of someone\'s behaviour, given so they can repeat what works or change what does not. It works best when it is specific, close to the event, about behaviour rather than personality, and followed by a conversation.',
  sections: [
    {
      heading: 'Why structure helps',
      paragraphs: [
        'Vague feedback ("good job", "needs more polish") is easy to give and hard to use. Structure forces you to describe what you saw and its effect. It also reduces the emotional load for both sides.',
      ],
    },
    {
      heading: 'The SBI model',
      paragraphs: [
        'Situation–Behaviour–Impact, developed at the Center for Creative Leadership, has three parts: the specific situation, the observable behaviour, and the impact it had. You can add a fourth step: ask for their view and agree next steps.',
      ],
      table: [
        ['Part', 'Example'],
        ['Situation', 'In yesterday\'s SME review…'],
        ['Behaviour', '…you asked each SME to rank the content by importance…'],
        ['Impact', '…which cut our scope by a third and kept the meeting on time.'],
        ['Next step', 'Could you use that approach in the next review?'],
      ],
      callout: { tone: 'framework', text: 'Describe behaviour a camera could record; state impact honestly; then listen.' },
    },
    {
      heading: 'Reinforcing and corrective feedback',
      paragraphs: [
        'Use the same structure for both. Reinforcing feedback should be as specific as corrective feedback, so people know what to repeat. For corrective feedback, focus on the effect and a future change, check understanding and agree support. Give it privately and soon, and avoid the "praise sandwich" if it blurs the message.',
      ],
    },
    {
      heading: 'Receiving and handling reactions',
      paragraphs: [
        'If someone becomes defensive, pause, acknowledge the feeling, restate the observable facts and ask for their perspective. When receiving feedback yourself, listen, ask for examples, summarise what you heard and thank the person even if you disagree; decide afterwards what to do.',
      ],
      bullets: [
        'Ask: "What did you intend, and what do you think the effect was?"',
        'Agree one or two actions with a date.',
        'Follow up later to recognise progress.',
      ],
    },
  ],
  steps: [
    { title: 'Prepare', detail: 'Recall specifics and your intent.' },
    { title: 'Choose time and place', detail: 'Soon and private for corrective feedback.' },
    { title: 'Describe the situation and behaviour', detail: 'Observable facts.' },
    { title: 'State the impact', detail: 'Effect on goals, people or results.' },
    { title: 'Listen and agree', detail: 'Their view and next steps.' },
    { title: 'Follow up', detail: 'Recognise improvement.' },
  ],
  examples: [
    {
      title: 'Corrective SBI',
      body: '"In Tuesday\'s stakeholder call (situation) you answered the director\'s question with a long explanation of the method (behaviour). She stopped engaging and the decision was deferred (impact). What was your view of the call? Next time, could we lead with the recommendation and offer detail if asked?"',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Judging personality ("you are careless").', fix: 'Describe behaviour and its impact.' },
    { mistake: 'Saving feedback for annual reviews.', fix: 'Give it soon and often.' },
    { mistake: 'Only giving corrective feedback.', fix: 'Reinforce specific good behaviour as well.' },
  ],
  bestPractices: [
    'Be specific and timely.',
    'Give corrective feedback privately.',
    'Check understanding and agree next steps.',
    'Ask for feedback on your own work.',
  ],
  interviewQuestions: [
    { q: 'How do you give difficult feedback?', a: 'Privately and soon, using SBI: the situation, the observable behaviour and its impact, then I ask for their perspective and agree on a next step. I avoid labels and follow up to recognise change.' },
    { q: 'How do you respond when someone is defensive?', a: 'I acknowledge the feeling, restate observable facts, ask what they intended and what they think the effect was, and keep the focus on the future change. If needed I pause and return later.' },
  ],
  questions: [
    mc('q-ld2-1', 'beginner', C, 'What does SBI stand for?', ['Skill, Behaviour, Impact', 'Situation, Behaviour, Impact', 'Setting, Belief, Intent', 'Strength, Barrier, Idea'], 1, 'Situation–Behaviour–Impact.'),
    tf('q-ld2-2', 'beginner', C, 'Good feedback describes observable behaviour rather than personality.', true, 'Behaviour can be observed and changed; personality labels trigger defensiveness without direction.'),
    mc('q-ld2-3', 'intermediate', C, 'Which is the best behaviour description?', ['You are disorganised', 'You arrived 15 minutes late to the review', 'You do not care', 'You are careless'], 1, 'Observable and specific.'),
    order('q-ld2-4', 'intermediate', C, 'Order the SBI conversation.', ['Situation', 'Behaviour', 'Impact', 'Ask their view', 'Agree next step'], 'Add dialogue after SBI.'),
    fill('q-ld2-5', 'intermediate', C, 'SBI was developed at the Center for Creative ______.', ['Leadership'], 'SBI was developed and popularised by the Center for Creative Leadership.'),
    multi('q-ld2-6', 'intermediate', C, 'Which TWO make feedback more effective?', ['Timeliness', 'Specificity', 'Vagueness', 'Waiting for annual review'], [0, 1], 'Be specific and soon.'),
    match('q-ld2-7', 'intermediate', C, 'Match part to example.', [['Situation', 'In yesterday\'s review'], ['Behaviour', 'You ranked content with the SMEs'], ['Impact', 'It cut scope by a third'], ['Next step', 'Could you repeat it next time?']], 'The four parts are situation, behaviour, impact and an agreed next step.'),
    dec('q-ld2-8', 'decision', 'advanced', C, 'A colleague becomes defensive during feedback.', 'Best response?', ['Argue facts louder', 'Acknowledge feelings, restate facts and ask for their perspective', 'End the conversation forever', 'Apologise and retract'], 1, 'Acknowledging feelings and asking for their view lowers defensiveness and keeps the conversation useful.'),
    tf('q-ld2-9', 'intermediate', C, 'Reinforcing feedback should also be specific.', true, 'So people know what to repeat.'),
    mc('q-ld2-10', 'advanced', C, 'Why might the praise sandwich be problematic?', ['It is rude', 'It can blur the corrective message', 'It is too short', 'It is illegal'], 1, 'The key point may be missed.'),
    dec('q-ld2-11', 'case', 'advanced', C, 'A stakeholder gives you vague feedback: "The module felt off."', 'What do you do?', ['Ignore', 'Ask for specific examples and their intended outcome', 'Rewrite everything', 'Argue'], 1, 'Vague feedback cannot be acted on; ask for specific examples and the outcome they expected.'),
    dec('q-ld2-12', 'document-review', 'advanced', C, 'Feedback: "You were unprofessional in the meeting."', 'How could it be improved?', ['Make it longer', 'Describe the situation, the behaviour and its impact', 'Add emojis', 'Send it by email only'], 1, 'Replace the label with the situation, the observable behaviour and its impact.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Use SBI for specific, behaviour-focused feedback.',
    'Give it soon and privately when corrective.',
    'Listen, agree next steps and follow up.',
  ],
  references: [
    { citation: 'Center for Creative Leadership. Situation-Behavior-Impact (SBI) feedback model.', kind: 'framework' },
    { citation: 'Stone, D. & Heen, S. (2014). Thanks for the Feedback. Viking.', kind: 'book' },
  ],
};
