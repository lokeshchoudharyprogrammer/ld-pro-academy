import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdVilt: TopicInput = {
  id: 'sd-vilt',
  pathId: 'p4-solution-design',
  title: 'Virtual Instructor-Led Training',
  description: 'Design interactive live online sessions (VILT) that use breakouts, polls and chat for active practice—not 2-hour slide monologues.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-blended-learning', 'sd-course-design'],
  learningObjectives: [
    'Structure a VILT session with frequent interaction (every 3–5 minutes) and capped duration.',
    'Use breakout rooms, chat storms, annotation and role-plays purposefully.',
    'Plan facilitator + producer roles and technical fallbacks so live virtual sessions run smoothly.',
  ],
  plainEnglish:
    'Virtual Instructor-Led Training (VILT) is a live online workshop over Zoom, Teams or Webex. Too often, companies just put a 3-hour classroom lecture on webcam—and half the attendees secretly answer emails. Good VILT caps sessions at 60–90 minutes, moves background reading to pre-work, and gets people making decisions in chat, polls or small breakouts every few minutes.',
  sections: [
    {
      heading: 'Why VILT fails when copied straight from classroom ILT',
      paragraphs: [
        'Screen fatigue is real: sitting passively in front of a monitor makes attention drop much faster than in a physical room. Design specifically for the virtual medium:',
      ],
      table: [
        ['Parameter', 'Classroom ILT habit', 'Effective VILT design'],
        ['Session length', 'Full day (6–7 hours)', '60–90 minutes per block (max 2 blocks/day with real breaks)'],
        ['Interaction cadence', 'Every 15–20 minutes', 'Every 3–5 minutes (chat, poll, reaction, annotate, breakout)'],
        ['Group size', 'Up to 25–30', '12–16 ideal for active coaching; larger cohorts need a co-producer'],
        ['Content delivery', 'Slides + lecture in the room', 'Move info to 10-min pre-work; spend live time on scenarios and debriefs'],
      ],
    },
    {
      heading: 'Purposeful virtual interactions',
      paragraphs: [],
      bullets: [
        'Chat storm ("Waterfall"): Everyone types their answer in chat, hits Enter together—instant 100% participation without awkward silence.',
        'Timed breakouts (3–4 people, 7–10 min): Give a crystal-clear task, a shared doc/board, and a specific deliverable so rooms do not waste 5 minutes asking "what are we supposed to do?"',
        'Screen annotation / polls: Quick diagnostic checks to surface disagreements before debriefing.',
      ],
      callout: { tone: 'tip', text: 'For any VILT over 12 people or using breakouts, assign a Producer (co-host) to manage chat, breakout timers, links and tech troubleshooting so the facilitator can focus on coaching.' },
    },
    {
      heading: 'Managing global time zones and tech equity',
      paragraphs: [
        'Schedule regional cohorts or rotate times fairly, record walkthroughs only when appropriate (never record sensitive peer role-plays without consent), and have a low-bandwidth backup plan if someone\'s audio drops.',
      ],
    },
  ],
  steps: [
    { title: 'Move lecture content to short pre-work', detail: 'Keep live virtual time strictly for practice, discussion and feedback.' },
    { title: 'Cap blocks at 60–90 minutes', detail: 'Split longer topics across multiple days with real-work practice in between.' },
    { title: 'Script an interaction every 3–5 minutes', detail: 'Alternate chat storms, polls, annotations and focused breakouts.' },
    { title: 'Write a Facilitator + Producer Run-of-Show', detail: 'Specify timing, exact breakout prompts, links and roles minute by minute.' },
    { title: 'Tech-check 15 minutes early', detail: 'Test breakouts, screen share, audio and backup materials before learners join.' },
  ],
  examples: [
    {
      title: 'Converting a 4-hour webinar into two 75-minute VILT labs',
      body: 'A global manager workshop had 35% camera-on engagement and poor feedback scores during a 4-hour Zoom lecture. L&D split it into a 10-minute pre-work case + two 75-minute VILT labs (max 14 managers per cohort) with a Producer, chat-storm diagnostics, and two 10-minute trio role-play breakouts using a shared 3-point checklist. Engagement and post-session manager confidence jumped markedly.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Running a 4-hour non-stop virtual lecture with "any questions?" as the only interaction.', fix: 'Cap at 60–90 min blocks and build purposeful interactions every 3–5 minutes.' },
    { mistake: 'Sending people into breakout rooms with vague instructions ("Discuss this topic for 10 minutes").', fix: 'Give a concrete prompt, shared template, role split and exact time limit.' },
    { mistake: 'Expecting a solo facilitator to present, monitor chat, run polls and configure 6 breakouts simultaneously.', fix: 'Use a Producer / co-host for sessions with > 12 learners or heavy breakouts.' },
  ],
  bestPractices: [
    'Paste breakout instructions into chat *before* opening rooms, because slides disappear once rooms open.',
    'Use clean visual slides (one idea or case per slide, large type)—never dense 10-bullet walls.',
    'Debrief 2–3 breakout groups rather than forcing all 6 groups to repeat the same summary.',
  ],
  interviewQuestions: [
    { q: 'How do you keep learners engaged in VILT without it turning into a passive webinar?', a: 'I flip lecture content to short pre-work, cap live blocks at 60–90 minutes, and script a purposeful interaction every 3–5 minutes—like chat storms, polls, and tightly structured 3-person breakout role-plays supported by a Producer.' },
    { q: 'Why do breakout rooms often flop in VILT, and how do you fix them?', a: 'They flop when instructions are unclear or groups are too big. I keep breakouts to 3–4 people, give one concrete task with a shared worksheet, paste instructions in chat before opening rooms, and set a tight 7–10 minute timer.' },
  ],
  questions: [
    mc('q-sd-vi-1', 'beginner', C, 'What is the recommended maximum length for a single continuous VILT block before a substantial break?', ['15 minutes', '60–90 minutes', '4 hours straight', '8 hours'], 1, 'Virtual screen fatigue rises sharply after 60–90 minutes; split longer topics into spaced blocks.'),
    tf('q-sd-vi-2', 'beginner', C, 'In VILT, slides remain visible to learners inside breakout rooms automatically.', false, 'Once breakout rooms open, main-room slides disappear—always paste instructions or a shared doc link in chat first.'),
    mc('q-sd-vi-3', 'intermediate', C, 'How often should a VILT design include an active learner interaction (chat, poll, annotation, breakout)?', ['Once at the end', 'Every 3–5 minutes', 'Every 45 minutes', 'Only if someone raises a hand'], 1, 'Frequent 3–5 minute micro-interactions prevent multitasking and keep learners cognitively active.'),
    multi('q-sd-vi-4', 'intermediate', C, 'Which THREE practices make VILT breakout rooms successful?', ['Small groups of 3–4 people', 'A concrete task with a shared worksheet or template', 'Pasting instructions in chat before opening rooms', 'Open-ended 25-minute "go chat about leadership" prompts'], [0, 1, 2], 'Small groups, concrete tasks and visible instructions prevent wasted breakout time.'),
    match('q-sd-vi-5', 'intermediate', C, 'Match each VILT role or tool to its purpose.', [['Producer / Co-host', 'Manages breakouts, chat links, timers and tech issues'], ['Chat storm (Waterfall)', 'Gets 100% simultaneous responses without awkward silence'], ['Pre-work (10 min)', 'Covers baseline facts so live time goes to practice'], ['Facilitator guide (Run-of-Show)', 'Synchronises timing, prompts and transitions']], 'Clear roles and tools make virtual delivery smooth.'),
    fill('q-sd-vi-6', 'beginner', C, 'In larger VILT sessions, having a dedicated ______ (co-host) manage breakouts, links and tech lets the facilitator focus on teaching.', ['producer'], 'A producer dramatically improves VILT pacing and reliability.'),
    order('q-sd-vi-7', 'intermediate', C, 'Order the steps to design a VILT session.', ['Move baseline info to short pre-work', 'Cap live block at 60–90 minutes', 'Script purposeful interactions every 3–5 minutes', 'Build a Facilitator + Producer Run-of-Show', 'Tech-check breakouts and links 15 minutes early'], 'Flip info out, cap time, script interactions, document run-of-show, and tech-check.'),
    dec('q-sd-vi-8', 'decision', 'advanced', C, 'You have 40 managers enrolled in a single 90-minute VILT role-play session with one facilitator and no producer.', 'What is the biggest risk and best fix?', ['No risk—40 is fine for solo role-play', 'Too large for one facilitator to coach or manage breakouts; split into 2–3 cohorts of 12–15 OR add a producer and structured peer-rubric breakouts', 'Turn off everyone\'s microphones and lecture', 'Cancel the role-plays'], 1, 'High headcount without a producer overwhelms facilitation and dilutes coaching quality.'),
    tf('q-sd-vi-9', 'intermediate', C, 'Having all 6 breakout groups read out the exact same summary for 20 minutes is a great use of VILT time.', false, 'Sample 1–2 groups and ask others to add only *different* insights in chat to keep pace brisk.'),
    dec('q-sd-vi-10', 'case', 'advanced', C, 'During a VILT pilot, 30% of attendees silently multi-tasked on email during the first 25 minutes.', 'What design change fixes this?', ['Ask everyone to keep cameras on by policy', 'Cut the 25-minute opening lecture—move it to pre-work and start Minute 2 with a realistic scenario poll and chat storm', 'Make the session 2 hours longer', 'Read the slides louder'], 1, 'Starting immediately with an active decision eliminates the passive window where multitasking begins.'),
  ],
  caseStudyReferences: ['cs-global-rollout', 'cs-leadership-program'],
  keyTakeaways: [
    'Cap VILT blocks at 60–90 minutes, flip content to pre-work, and interact every 3–5 minutes.',
    'Keep breakouts small (3–4), concrete and backed by chat-pasted instructions.',
    'Use a Producer / co-host for cohorts over 12 or any session with breakouts.',
  ],
  references: [
    { citation: 'Huggett, C. (2017). Virtual Training Tools and Templates: An Action Guide to Live Online Learning. ATD Press.', kind: 'book' },
  ],
};
