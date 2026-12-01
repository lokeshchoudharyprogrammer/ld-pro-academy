import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdLearningJourney: TopicInput = {
  id: 'sd-learning-journey',
  pathId: 'p4-solution-design',
  title: 'Learning Journey Design',
  description: 'Design learning as a spaced, multi-touchpoint experience before, during and after the main event—embedded into real work.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-solution-architecture', 'id-journey-mapping'],
  learningObjectives: [
    'Design a multi-phase learning journey (Prepare → Practise → Apply → Reinforce) instead of a one-off event.',
    'Coordinate touchpoints for learners, managers and peers across weeks.',
    'Prevent cognitive overload and drop-off between phases.',
  ],
  plainEnglish:
    'A single 2-hour workshop or eLearning module is an event; most of it is forgotten within days if nothing happens before or after. Learning Journey Design stretches learning across time: a short hook and pre-work before, focused practice during, real on-the-job application with manager support after, and quick follow-up nudges weeks later.',
  sections: [
    {
      heading: 'The 4-phase Learning Journey',
      paragraphs: [
        'Instead of cramming everything into one sitting, distribute effort across four purposeful phases:',
      ],
      table: [
        ['Phase', 'Timing', 'Goal & typical touchpoints'],
        ['1. Prepare', 'Days -7 to -1', 'Build relevance, pre-check baseline, cover basic facts (10-min prep + manager 5-min expectation chat)'],
        ['2. Practise', 'Day 0', 'Active rehearsal, scenarios, role-play and feedback (workshop, VILT or interactive lab)'],
        ['3. Apply', 'Weeks 1–3', 'Try the skill on real work with a job aid and a 15-min manager debrief'],
        ['4. Reinforce', 'Weeks 4–8', 'Spaced 2-minute scenario nudges, peer share-outs and 60-day check-in'],
      ],
    },
    {
      heading: 'Designing the manager and peer touchpoints',
      paragraphs: [],
      bullets: [
        'Give managers a 3-bullet "Before & After" kit—what to ask before the session and what to observe in the first 2 weeks after.',
        'Pair learners as accountability buddies for the first real-world application task.',
        'Keep follow-up nudges under 3 minutes so busy staff actually open them.',
      ],
      callout: { tone: 'tip', text: 'If you cannot get learners for 4 hours on Day 0, ask for 2 hours on Day 0 plus four 15-minute touchpoints over the next month—retention and transfer will usually be far higher.' },
    },
    {
      heading: 'Avoiding "drip-feed spam"',
      paragraphs: [
        'A learning journey is not 25 automated reminder emails. Every touchpoint must have clear value—a real work challenge, a useful checklist or a 2-minute decision—and respect the learner\'s inbox and shift schedule.',
      ],
    },
  ],
  steps: [
    { title: 'Set the journey timeframe and target milestone', detail: 'Decide how many weeks it realistically takes to build the habit (often 4–8 weeks).' },
    { title: 'Design Prepare and Practise touchpoints', detail: 'Move passive facts to short prep so live or interactive time is spent practising.' },
    { title: 'Embed an Apply task in real work', detail: 'Give learners a concrete on-the-job mission within 48 hours of practice.' },
    { title: 'Add manager and peer reinforcement', detail: 'Equip managers with 2–3 simple coaching questions.' },
    { title: 'Schedule 1–2 spaced reinforcement nudges', detail: 'Send brief decision scenarios at Weeks 3 and 6 to lock in retention.' },
  ],
  examples: [
    {
      title: 'Turning a 1-day feedback workshop into a 6-week journey',
      body: 'Managers used to attend a 6-hour feedback workshop and revert to old habits within a week. Redesigning it as a 6-week journey used: Week 1 (10-min self-check + bring 1 real upcoming conversation), Week 2 (2.5-hour live role-play lab), Week 3 (hold the real conversation using a 1-page prep card + 10-min peer debrief), and Week 6 (two 2-minute Slack/email scenario nudges). Self-reported and direct-report feedback frequency rose substantially.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Calling a 1-day workshop "a journey" just because you added a reminder email.', fix: 'Include genuine preparation, real-work application tasks and spaced follow-up.' },
    { mistake: 'Flooding learners with daily 15-minute notifications.', fix: 'Keep nudges infrequent, short (< 3 min) and tied to real decisions.' },
    { mistake: 'Leaving managers out until after the programme ends.', fix: 'Brief managers before Day 0 so they set expectations and coach during Week 1.' },
  ],
  bestPractices: [
    'Have learners bring a real live work case into the Practise phase and apply it immediately in Week 1.',
    'Visualise the full journey on a one-page timeline for sponsors and managers.',
    'Measure completion and engagement across phases so you spot where drop-off happens.',
  ],
  interviewQuestions: [
    { q: 'How does a Learning Journey differ from a traditional course?', a: 'A course is a single learning event. A Learning Journey sequences Prepare, Practise, Apply and Reinforce touchpoints over weeks—linking formal practice directly to real work tasks, manager coaching and spaced nudges.' },
    { q: 'How do you keep learners from dropping off during a multi-week journey?', a: 'I keep each touchpoint short and immediately useful to their current work, embed the Apply step into an actual task they already have to do, and involve their manager or a peer buddy.' },
  ],
  questions: [
    mc('q-sd-lj-1', 'beginner', C, 'Why does Learning Journey Design outperform a single isolated workshop for habit change?', ['It uses prettier slides', 'It distributes practice, real-work application, manager coaching and spaced reinforcement over time', 'It always costs more', 'It eliminates the need for objectives'], 1, 'Spacing, real-work application and reinforcement dramatically improve retention and transfer.'),
    order('q-sd-lj-2', 'beginner', C, 'Order the four phases of a Learning Journey.', ['Prepare', 'Practise', 'Apply', 'Reinforce'], 'Prepare before, practise during, apply on the job, and reinforce over time.'),
    tf('q-sd-lj-3', 'beginner', C, 'Sending 20 automated "Don\'t forget to apply what you learned!" emails counts as effective journey reinforcement.', false, 'Generic reminder spam gets ignored; reinforcement should present brief, realistic decisions or useful prompts.'),
    multi('q-sd-lj-4', 'intermediate', C, 'Which THREE touchpoints belong in the Apply and Reinforce phases of a journey?', ['A concrete on-the-job task within 48 hours of practice', 'A 10-minute manager coaching debrief', 'Short 2-minute spaced decision scenarios at Weeks 3 and 6', 'A 60-slide lecture repeating Day 0'], [0, 1, 2], 'Real-work application, manager debriefs and short spaced scenarios sustain transfer.'),
    match('q-sd-lj-5', 'intermediate', C, 'Match each journey phase to its primary purpose.', [['Prepare', 'Build relevance and cover baseline facts upfront'], ['Practise', 'Rehearse decisions with immediate feedback'], ['Apply', 'Execute on a real work task with a job aid'], ['Reinforce', 'Combat forgetting with spaced nudges and check-ins']], 'Each phase plays a distinct role in building lasting capability.'),
    fill('q-sd-lj-6', 'beginner', C, 'To ensure learners apply new skills quickly, design an on-the-job ______ task within 48 hours of the practice session.', ['application', 'apply'], 'Immediate application bridges the gap between training and real work.'),
    mc('q-sd-lj-7', 'intermediate', C, 'What is the most effective way to involve busy line managers in a Learning Journey?', ['Require managers to attend every 3-hour learner session', 'Give managers a 3-bullet "Before & After" kit with 2–3 coaching questions for their existing 1-on-1s', 'Ask managers to write the course slides', 'Ignore managers completely'], 1, 'Lightweight prompts embedded in existing 1-on-1s fit manager capacity and boost transfer.'),
    dec('q-sd-lj-8', 'decision', 'advanced', C, 'A sponsor insists: "We only have 3 hours total per employee—put it all in one Tuesday afternoon workshop."', 'What should you propose?', ['Accept 3 hours on Tuesday afternoon with zero follow-up', 'Propose 15 min pre-work + a 2-hour focused practice workshop + a 15-min Week-1 real-work debrief + two 5-min spaced nudges (still 3 hours total)', 'Cancel the training', 'Ask for 12 hours instead'], 1, 'Reallocating the same 3 hours across Prepare, Practise, Apply and Reinforce yields much stronger transfer.'),
    tf('q-sd-lj-9', 'intermediate', C, 'Tracking engagement across each journey phase helps spot where learners drop off so you can simplify friction.', true, 'Monitoring phase-by-phase completion reveals bottlenecks in prep or follow-through.'),
    dec('q-sd-lj-10', 'case', 'advanced', C, 'In a 6-week leadership journey, 95% complete Week 1 prep and Week 2 workshop, but only 20% complete the Week 3 peer-coaching task.', 'What is the most likely fix?', ['Make the Week 2 workshop longer', 'Schedule the 15-minute peer debrief on calendars during the workshop and simplify the debrief prompt to 3 questions', 'Send 10 reminder emails', 'Remove Week 3 entirely'], 1, 'Calendar booking during the session and a simpler prompt remove logistical friction.'),
  ],
  caseStudyReferences: ['cs-leadership-program', 'cs-onboarding-transformation'],
  keyTakeaways: [
    'Structure solutions as Prepare → Practise → Apply → Reinforce journeys rather than one-off events.',
    'Use the same total hours smarter by spacing practice and embedding real-work tasks.',
    'Equip managers with lightweight 3-bullet prompts and keep follow-up nudges short and practical.',
  ],
  references: [
    { citation: 'Brinkerhoff, R. O. (2006). Telling Training\'s Story. Berrett-Koehler.', kind: 'book' },
    { citation: 'Cepeda, N. J. et al. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.', kind: 'framework' },
  ],
};
