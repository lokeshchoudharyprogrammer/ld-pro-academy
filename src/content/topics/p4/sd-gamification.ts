import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdGamification: TopicInput = {
  id: 'sd-gamification',
  pathId: 'p4-solution-design',
  title: 'Gamification',
  description: 'Use game mechanics—meaningful choices, progress, mastery loops and safe failure—to reinforce real behaviours instead of slapping badges on boring slides.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-lxd', 'sd-instructional-strategy'],
  learningObjectives: [
    'Distinguish structural gamification (points/badges on existing tasks) from meaningful gameful design.',
    'Explain the risks of poorly designed leaderboards and extrinsic rewards (gaming the system, demotivating strugglers).',
    'Select game mechanics that genuinely support practice, spacing and mastery.',
  ],
  plainEnglish:
    'Slapping "100 points and a Gold Star badge" onto a boring 40-slide compliance deck does not make it engaging—adults see through "pointsification" in five seconds. Real gamification borrows the parts of games that actually help learning: clear goals, meaningful choices, immediate feedback, safe failure with replay, and visible progress toward mastery.',
  sections: [
    {
      heading: 'Pointsification vs Meaningful Gamification',
      paragraphs: [
        'Karl Kapp distinguishes between superficial rewards bolted onto unchanged tasks and deeper game thinking that makes the learning activity itself compelling.',
      ],
      table: [
        ['Element', 'Superficial ("Pointsification")', 'Meaningful gameful design'],
        ['Progress', 'Arbitrary points for clicking Next', 'Visible mastery meter across real skill levels'],
        ['Challenge', 'Trivia quiz with a timer', 'Realistic escalating cases with trade-offs and replay'],
        ['Competition', 'Public company-wide leaderboard shaming bottom 50%', 'Personal-best tracking or friendly opt-in team challenges'],
        ['Failure', 'Punitive "You failed, restart 45-min course"', 'Safe failure with instant consequence feedback and quick retry'],
      ],
    },
    {
      heading: 'Where game mechanics actually help—and where they backfire',
      paragraphs: [],
      bullets: [
        'Helps: Spaced retrieval streaks, escalating difficulty levels, time-boxed triage drills, safe-to-fail branching missions.',
        'Backfires: Public leaderboards that humiliate bottom performers or push learners to rush clicks just to farm points.',
        'Overjustification risk: Heavy extrinsic rewards can sometimes crowd out intrinsic curiosity if the underlying task feels trivial.',
      ],
      callout: { tone: 'warning', text: 'Never use a public individual leaderboard in mandatory compliance or sensitive skill training—it demotivates anyone outside the top 10 and encourages gaming the system.' },
    },
    {
      heading: 'Matching tone to culture and stakes',
      paragraphs: [
        'Cute cartoon avatars and confetti can feel tone-deaf on serious topics like workplace harassment, safety fatalities or clinical errors. Use serious-game framing (missions, realistic scores like customer trust or budget) when stakes are high.',
      ],
    },
  ],
  steps: [
    { title: 'Fix the core learning activity first', detail: 'Ensure the decisions and practice are solid before adding any game layer.' },
    { title: 'Pick mechanics that reinforce the desired behaviour', detail: 'Match progress, streaks or levels to real mastery and spacing.' },
    { title: 'Design safe failure and instant feedback', detail: 'Let learners experiment, see consequences and retry quickly.' },
    { title: 'Avoid toxic competition', detail: 'Prefer personal mastery, cooperative team goals or opt-in brackets over public shaming.' },
    { title: 'Pilot for gaming-the-system behaviour', detail: 'Watch whether learners rush or exploit points instead of thinking.' },
  ],
  examples: [
    {
      title: 'Replacing a compliance leaderboard with a mastery mission',
      body: 'A retail bank tried a leaderboard for cybersecurity quiz points; staff rushed through clicking randomly to top the board, and accuracy dropped. Redesigning it as a "5-Minute Threat Triage" mission—where learners earned a "Zero-Breach Streak" only by accurately spotting phishing emails and could replay missed cases—lifted both engagement and real phishing-test resilience.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Adding points and badges to passive page-turner slides ("chocolate-covered broccoli").', fix: 'Redesign the underlying activity into active decisions first.' },
    { mistake: 'Publishing a mandatory company-wide individual leaderboard.', fix: 'Use personal bests, mastery tiers or opt-in team challenges instead.' },
    { mistake: 'Using cartoonish sound effects and confetti on serious safety or ethics topics.', fix: 'Match the visual and emotional tone to the seriousness of the workplace topic.' },
  ],
  bestPractices: [
    'Reward *accuracy and thoughtful decisions*, never raw click speed.',
    'Give learners a clear "why" and visible progress toward real-world mastery.',
    'Test game mechanics with sceptical adults—if they roll their eyes, strip the gimmick out.',
  ],
  interviewQuestions: [
    { q: 'What is the difference between "pointsification" and effective gamification?', a: 'Pointsification just bolts badges and points onto passive slides. Effective gamification designs meaningful challenges, clear goals, safe failure with quick retry, and visible mastery progress that reinforces real job decisions.' },
    { q: 'When can leaderboards hurt learning?', a: 'Public individual leaderboards often demotivate the bottom 80% of learners, embarrass struggling staff, and encourage people to rush or game the system for points rather than learning carefully.' },
  ],
  questions: [
    mc('q-sd-gm-1', 'beginner', C, 'What is "pointsification" in corporate learning?', ['Designing complex 3D simulations', 'Bolting superficial points and badges onto unchanged passive slides', 'Measuring Kirkpatrick Level 4 ROI', 'Using spaced repetition'], 1, 'Pointsification adds extrinsic rewards without fixing the underlying passive learning design.'),
    tf('q-sd-gm-2', 'beginner', C, 'Public individual leaderboards in mandatory corporate training always motivate every employee equally.', false, 'Public leaderboards often demotivate lower-ranked learners and encourage rushing or gaming the system.'),
    mc('q-sd-gm-3', 'intermediate', C, 'Which game mechanic genuinely improves skill mastery?', ['Awarding 10 points for every Next-button click', 'Safe-to-fail practice with immediate consequence feedback and quick retry to reach mastery', 'Playing loud arcade music during policy reading', 'A random spin-the-wheel bonus'], 1, 'Safe failure, immediate feedback and mastery loops directly support skill acquisition.'),
    multi('q-sd-gm-4', 'intermediate', C, 'Which THREE are common risks of poorly designed gamification?', ['Learners rushing clicks just to farm points', 'Demotivating strugglers via public individual rankings', 'Tone-deaf cartoon aesthetics on serious safety or ethics topics', 'Giving clear progress indicators toward mastery'], [0, 1, 2], 'Point-farming, public shaming and tone mismatches are classic gamification failures.'),
    match('q-sd-gm-5', 'intermediate', C, 'Match each weak mechanic to a stronger alternative.', [['Points per slide viewed', 'Mastery progress across real decision challenges'], ['Mandatory public leaderboard', 'Personal-best tracking or opt-in team goals'], ['Punitive fail screen', 'Instant consequence feedback and quick retry']], 'Focus mechanics on mastery, safety and intrinsic progress.'),
    fill('q-sd-gm-6', 'beginner', C, 'Before adding any game mechanics, you must first ensure the core learning ______ involves realistic decisions and practice.', ['activity', 'activities'], 'Gamification cannot rescue passive content; fix the core activity first.'),
    order('q-sd-gm-7', 'intermediate', C, 'Order the steps to apply gamification responsibly.', ['Design solid decision-based practice first', 'Select mechanics that reinforce mastery or spacing', 'Build safe failure and rapid retry', 'Check tone and avoid toxic competition', 'Pilot to ensure learners do not game the points'], 'Core activity first, then aligned mechanics, safe failure, healthy competition, and pilot.'),
    dec('q-sd-gm-8', 'decision', 'advanced', C, 'A stakeholder wants to add confetti animations and a "Safety Superstar" badge to a module on preventing fatal warehouse forklift accidents.', 'What should you advise?', ['Add the confetti and cartoon trophy', 'Keep the tone serious and grounded—use realistic hazard-spotting scores (e.g. Zero-Incident Streak) without trivialising fatal risks', 'Turn it into a racing game', 'Remove safety scenarios'], 1, 'Match tone to stakes; trivialising fatal safety hazards undermines credibility.'),
    tf('q-sd-gm-9', 'intermediate', C, 'Rewarding speed over accuracy in a gamified quiz can accidentally train learners to guess quickly instead of thinking carefully.', true, 'Speed bonuses often encourage random guessing unless accuracy is gated first.'),
    dec('q-sd-gm-10', 'case', 'advanced', C, 'In a gamified product-knowledge drill, 40% of reps repeatedly click option A as fast as possible just to finish and claim the badge.', 'What caused this?', ['Reps hate learning', 'The system rewarded completion/speed without requiring accurate reasoning or mastery', 'The font was too small', 'There were too few badges'], 1, 'When points/badges are awarded for finishing rather than mastery, learners optimise for speed.'),
  ],
  caseStudyReferences: ['cs-cybersecurity', 'cs-retail-sales'],
  keyTakeaways: [
    'Fix the core decision-based activity first—never bolt badges onto passive slides.',
    'Use safe failure, mastery progress and spaced challenges rather than click-farming points.',
    'Avoid public individual leaderboards and match tone to workplace seriousness.',
  ],
  references: [
    { citation: 'Kapp, K. M. (2012). The Gamification of Learning and Instruction. Pfeiffer.', kind: 'book' },
    { citation: 'Deterding, S. et al. (2011). From game design elements to gamefulness: Defining gamification. MindTrek.', kind: 'framework' },
  ],
};
