import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const experientialLearning: TopicInput = {
  id: 'id-experiential',
  pathId: 'p1-fundamentals',
  title: 'Experiential Learning',
  description: 'Learning from doing and reflecting: Kolb\'s cycle, how to design reflection, and a sober look at the 70-20-10 idea.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-constructivism'],
  learningObjectives: [
    'Describe the four stages of Kolb\'s experiential learning cycle.',
    'Design an activity that includes experience, reflection, generalisation and application.',
    'Evaluate the 70-20-10 framework critically and use it as a prompt, not a formula.',
  ],
  plainEnglish:
    'People learn a great deal from experience, but only if they stop and make sense of it. Experiential learning designs a cycle: do something, reflect on what happened, draw out lessons and try again. The reflection is what turns an event into learning.',
  sections: [
    {
      heading: 'Kolb\'s cycle',
      paragraphs: [
        'David Kolb (1984) described learning as a cycle with four stages. Learners can enter at any point, but need all four for full learning.',
      ],
      table: [
        ['Stage', 'What happens', 'Design example'],
        ['Concrete experience', 'Do or encounter something', 'Run a simulated negotiation'],
        ['Reflective observation', 'Review what happened and why', 'Group debrief with observer notes'],
        ['Abstract conceptualisation', 'Draw general principles or models', 'Compare with a negotiation framework'],
        ['Active experimentation', 'Try the new approach', 'Second round using the framework; then a real meeting'],
      ],
    },
    {
      heading: 'Designing reflection',
      bullets: [
        'Use structured prompts: What happened? Why? What would you do differently?',
        'Use observers with a checklist so evidence, not memory, drives the discussion.',
        'Capture insights in writing before group discussion so quieter learners contribute.',
        'Link lessons to a concrete next action at work.',
      ],
      paragraphs: [],
      callout: { tone: 'tip', text: 'Allocate at least as much time to debrief as to the activity itself.' },
    },
    {
      heading: 'Learning styles and Kolb',
      paragraphs: [
        'Kolb also proposed learning-style types based on preferences along the cycle. The Learning Style Inventory and the broader learning-styles idea have been criticised for weak evidence of instructional benefit. Use the cycle as a design tool, not a way to sort learners.',
      ],
    },
    {
      heading: 'The 70-20-10 framework',
      paragraphs: [
        'The idea that roughly 70% of learning comes from on-the-job experience, 20% from others and 10% from formal training is often traced to Lombardo and Eichinger\'s survey of managers at the Center for Creative Leadership. It is a rule of thumb from self-reported data, not a validated formula. Its useful message is that formal courses are a small part of how people develop and that workplace experience and relationships need design attention.',
      ],
      callout: { tone: 'warning', text: 'Do not present 70-20-10 as a proven ratio or a budget rule. Use it to prompt: how will the job itself, and other people, support this learning?' },
    },
  ],
  steps: [
    { title: 'Choose a concrete experience', detail: 'A simulation, case or real task close to the job.' },
    { title: 'Plan observation', detail: 'Observers, recordings or data to ground reflection.' },
    { title: 'Facilitate structured reflection', detail: 'Use prompts and capture insights.' },
    { title: 'Connect to models', detail: 'Introduce concepts after the experience, not before.' },
    { title: 'Plan experimentation', detail: 'A second round or real-world application with a check-in.' },
    { title: 'Support on the job', detail: 'Manager coaching or peer follow-up.' },
  ],
  examples: [
    {
      title: 'Feedback-conversation workshop',
      body: 'Managers role-play a feedback conversation first (experience), observers record exact phrases (observation), the group compares them with the SBI model (conceptualisation), replays the conversation with the model (experimentation) and commits to using it in a real one-to-one the following week, discussed at a 20-minute follow-up call.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Running the activity and skipping the debrief.', fix: 'Protect debrief time and prepare prompts.' },
    { mistake: 'Teaching the model first and the experience second, every time.', fix: 'Sometimes experience first creates the need for the model.' },
    { mistake: 'Quoting 70-20-10 as a scientific law.', fix: 'Use it as a prompt and cite its origin and limits.' },
  ],
  bestPractices: [
    'Use realistic simulations with safe consequences.',
    'Give observers a simple checklist.',
    'End with a specific work commitment and a follow-up date.',
  ],
  interviewQuestions: [
    { q: 'How do you design for experiential learning?', a: 'I build a cycle: a realistic experience, structured reflection with evidence, introduction of a model, a chance to try again and an on-the-job application with follow-up. I protect time for the debrief.' },
    { q: 'What do you think of the 70-20-10 model?', a: 'It is a useful reminder that most development happens at work and through other people, but the numbers come from self-reported survey data and are not a validated formula. I use it as a prompt for designing on-the-job support, not as a budget rule.' },
  ],
  questions: [
    order('q-exp-1', 'beginner', C, 'Order the stages of Kolb\'s cycle starting from experience.', ['Concrete experience', 'Reflective observation', 'Abstract conceptualisation', 'Active experimentation'], 'Kolb\'s cycle moves from experience to reflection, concepts and experimentation.'),
    mc('q-exp-2', 'beginner', C, 'Which part of the cycle turns an event into learning?', ['The activity alone', 'Reflection and sense-making', 'The certificate', 'The venue'], 1, 'Reflection is what converts experience into learning.'),
    match('q-exp-3', 'intermediate', C, 'Match the stage to a design example.', [['Concrete experience', 'Run a simulated negotiation'], ['Reflective observation', 'Group debrief with observer notes'], ['Abstract conceptualisation', 'Compare with a framework'], ['Active experimentation', 'Try the approach in a real meeting']], 'Each stage has a typical activity.'),
    tf('q-exp-4', 'beginner', C, 'Experiential learning designs can skip the debrief if the activity was engaging.', false, 'Engagement does not guarantee learning; debrief is essential.'),
    mc('q-exp-5', 'intermediate', C, 'The 70-20-10 idea is best described as…', ['A proven formula for budgets', 'A rule of thumb based on self-reported manager data', 'A legal requirement', 'A neuroscience result'], 1, 'It originates from survey data and is not a validated formula.'),
    fill('q-exp-6', 'beginner', C, 'The experiential learning cycle is associated with David ______.', ['Kolb'], 'David Kolb published the cycle in 1984.'),
    multi('q-exp-7', 'intermediate', C, 'Which TWO make reflection more effective?', ['Structured prompts', 'Observer evidence', 'Skipping discussion', 'Only recalling feelings'], [0, 1], 'Prompts and evidence ground the reflection.'),
    mc('q-exp-8', 'intermediate', C, 'Why capture reflections in writing before group discussion?', ['To save paper', 'So quieter learners contribute and views are not swamped', 'To lengthen sessions', 'To grade learners'], 1, 'Individual thinking first improves inclusion.'),
    dec('q-exp-9', 'decision', 'advanced', C, 'Your role-play workshop has only 20 minutes left. You can finish the second round or hold the debrief.', 'What should you do?', ['Skip the debrief', 'Shorten the second round and keep a focused debrief', 'Cancel both', 'Extend by an hour without notice'], 1, 'Protect the debrief; learning depends on reflection.'),
    tf('q-exp-10', 'advanced', C, 'Kolb\'s learning-style inventory has strong evidence that matching instruction to styles raises outcomes.', false, 'Evidence for matching styles is weak.'),
    dec('q-exp-11', 'case', 'advanced', C, 'A director wants to cut all formal training and rely on "70-20-10".', 'What is the best response?', ['Agree', 'Explain that the ratio is not validated, and propose designing on-the-job practice and coaching alongside targeted formal learning', 'Ignore', 'Quote the ratio back'], 1, 'Use the framework as a prompt, not a formula.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Kolb\'s cycle: experience, reflect, conceptualise, experiment.',
    'The debrief is where learning happens; protect time for it.',
    '70-20-10 is a prompt, not a proven formula.',
  ],
  references: [
    { citation: 'Kolb, D. (1984). Experiential Learning. Prentice Hall.', kind: 'book' },
    { citation: 'Lombardo, M. & Eichinger, R. (1996). The Career Architect Development Planner.', kind: 'book' },
    { citation: 'Pashler, H. et al. (2008). Learning styles: concepts and evidence.', kind: 'framework' },
  ],
};
