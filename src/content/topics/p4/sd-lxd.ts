import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdLxd: TopicInput = {
  id: 'sd-lxd',
  pathId: 'p4-solution-design',
  title: 'Learning Experience Design',
  description: 'Combine instructional rigour with human-centred UX, emotional resonance, accessibility and frictionless flow so learners actually want to engage.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-vs-lxd', 'id-personas'],
  learningObjectives: [
    'Apply human-centred UX and accessibility principles to learning design without sacrificing instructional rigour.',
    'Remove navigation, cognitive and emotional friction that causes learners to tune out.',
    'Test a learning experience with real users (usability + learning check) before launch.',
  ],
  plainEnglish:
    'Learning Experience Design (LXD) asks: "What does it actually *feel* like to go through this as a busy employee?" Even sound instructional design fails if the interface is confusing, the tone talks down to adults, captions are missing, or it takes six clicks to find a job aid. LXD blends solid learning science with clean UX, clear writing and empathy for the learner\'s real workday.',
  sections: [
    {
      heading: 'Four pillars of strong Learning Experience Design',
      paragraphs: [],
      table: [
        ['Pillar', 'What it looks like in practice', 'What breaks it'],
        ['Human-centred context', 'Fits the learner\'s real device, shift, time and stress level', '20-minute audio video for noisy warehouse floors'],
        ['Frictionless UX', 'Clear hierarchy, obvious next step, zero "click every icon to unlock Next"', 'Cluttered screens, hidden buttons, forced narration timers'],
        ['Emotional & tonal fit', 'Respectful, plain-spoken, realistic dilemmas learners recognise', 'Condescending cartoons or robotic corporate jargon'],
        ['Inclusive accessibility', 'WCAG contrast, keyboard navigation, captions, plain language', 'Colour-only cues, unlabelled buttons, audio-only content'],
      ],
    },
    {
      heading: 'Usability testing your learning experience',
      paragraphs: [
        'Borrow a classic UX habit: watch 3 real target employees go through your prototype without helping them. Wherever two out of three hesitate, misread an instruction or sigh at a locked button, fix the experience.',
      ],
      callout: { tone: 'warning', text: 'Never confuse "pretty visual design" with Learning Experience Design. A gorgeous interface with shallow trivia questions is still a poor learning experience.' },
    },
    {
      heading: 'Respecting learner autonomy and attention',
      paragraphs: [],
      bullets: [
        'Remove artificial screen locks and "must listen to full audio before clicking Next" barriers.',
        'Lead with a hook or challenge that respects what experienced learners already know.',
        'Give learners clean takeaways and downloadable tools they can actually use on the job.',
      ],
    },
  ],
  steps: [
    { title: 'Review learner persona and workday context', detail: 'Check where, when, on what device and in what mindset learners will engage.' },
    { title: 'Design clean, scannable flow and UI', detail: 'Use plain language, clear visual hierarchy and minimal navigation friction.' },
    { title: 'Check tone and realism', detail: 'Ensure characters, dilemmas and dialogue sound like your real workplace.' },
    { title: 'Verify accessibility (WCAG basics)', detail: 'Check contrast, captions, transcripts, keyboard focus and alt text.' },
    { title: 'Run a 3-person usability & learning test', detail: 'Watch real learners use the prototype and fix every point of confusion.' },
  ],
  examples: [
    {
      title: 'Removing forced locks and jargon in compliance',
      body: 'Completion feedback on a mandatory security module averaged 2.3/5, with learners complaining it felt "punishing". An LXD overhaul removed the 45-second slide-lock timers, replaced stiff legal paragraphs with realistic Slack/email phishing dilemmas, added keyboard-accessible captions, and put a 1-click "Report Phishing" cheat sheet at the end. Completion time dropped by 30% while phishing-drill click rates fell.',
    },
  ],
  templateIds: ['tpl-storyboard', 'tpl-qa-checklist'],
  mistakes: [
    { mistake: 'Forcing learners to wait for narration to finish or click 8 decorative tabs before Next unlocks.', fix: 'Let adults control their own pace and earn engagement through compelling decisions.' },
    { mistake: 'Treating LXD as purely graphic polish while ignoring learning outcomes.', fix: 'Pair clean UX with backward-designed practice and feedback.' },
    { mistake: 'Skipping usability testing with actual target employees.', fix: 'Watch 3 real users navigate a draft before publishing.' },
  ],
  bestPractices: [
    'Test on the actual target device (e.g. mid-range phone or shared kiosk), not just a designer\'s 27-inch monitor.',
    'Write microcopy (buttons, prompts, feedback) in crisp, conversational plain English.',
    'Build accessibility in from the wireframe stage rather than retrofitting at the end.',
  ],
  interviewQuestions: [
    { q: 'How does Learning Experience Design complement Instructional Design?', a: 'Instructional Design ensures the learning mechanics—objectives, practice, cognitive load, feedback—actually build skill. LXD brings human-centred UX, tone, accessibility and workday context so learners can engage smoothly without friction.' },
    { q: 'How do you usability-test an eLearning module before launch?', a: 'I sit with 3 representative learners—without coaching them—and ask them to talk aloud as they go through the prototype on their real device. Anywhere they hesitate, misclick or get bored tells me exactly what to simplify.' },
  ],
  questions: [
    mc('q-sd-lxd-1', 'beginner', C, 'What is the core focus of Learning Experience Design (LXD)?', ['Adding more animations and stock photos', 'Designing human-centred, accessible, low-friction learning experiences grounded in sound learning science', 'Replacing all objectives with games', 'Making courses longer'], 1, 'LXD combines instructional rigour with UX, emotional resonance, accessibility and real workday context.'),
    tf('q-sd-lxd-2', 'beginner', C, 'Locking the "Next" button until a narrator finishes reading every bullet on screen is a recommended LXD practice.', false, 'Forced timers frustrate adult learners and create friction without improving learning.'),
    mc('q-sd-lxd-3', 'intermediate', C, 'What is the fastest way to catch confusing navigation or unclear prompts in a new digital module?', ['Ask the CEO to review the script', 'Run a short think-aloud usability test with 3 target employees on their real device', 'Add more instructions on slide 1', 'Wait for post-launch helpdesk tickets'], 1, 'Observing 3 real users surfaces navigation, wording and device issues immediately.'),
    multi('q-sd-lxd-4', 'intermediate', C, 'Which THREE are essential accessibility checks in LXD?', ['Sufficient colour contrast and not relying on colour alone', 'Accurate captions and transcripts for audio/video', 'Full keyboard navigation and clear focus states', 'Auto-playing loud background music'], [0, 1, 2], 'Contrast, captions/transcripts and keyboard navigation are core WCAG accessibility requirements.'),
    match('q-sd-lxd-5', 'intermediate', C, 'Match each LXD friction point to its fix.', [['Forced 60-second slide timers', 'Unlock navigation and use active decisions for engagement'], ['Dense wall-of-text legal paragraphs', 'Plain-English scenarios and scannable bullets'], ['Tiny unreadable text on phones', 'Test and design on target mobile/tablet screens'], ['Unclear next step on screen', 'Simplify layout hierarchy and button labels']], 'Removing UX friction lets learners focus on the actual skill.'),
    fill('q-sd-lxd-6', 'beginner', C, 'Watching 3 target users navigate a prototype while speaking their thoughts aloud is called a ______ test.', ['usability'], 'Usability testing catches UX and comprehension flaws before full rollout.'),
    order('q-sd-lxd-7', 'intermediate', C, 'Order the steps to apply LXD to a learning module.', ['Review learner persona, device and workday context', 'Design clean layout hierarchy and frictionless flow', 'Write respectful, plain-English scenarios and microcopy', 'Verify WCAG accessibility basics', 'Run a 3-person usability and learning check'], 'Start from context, design clean flow, refine tone, check accessibility, then usability-test.'),
    dec('q-sd-lxd-8', 'decision', 'advanced', C, 'A stakeholder asks you to add a mandatory "click all 6 spinning gears to unlock the next screen" interaction to boost engagement.', 'How should you respond?', ['Add the 6 spinning gears', 'Explain that click-to-reveal busywork creates UX friction, and propose a single realistic decision scenario instead', 'Make it 10 spinning gears', 'Hide the Next button completely'], 1, 'Meaningful decisions create real cognitive engagement; forced click-to-reveal creates annoyance.'),
    tf('q-sd-lxd-9', 'intermediate', C, 'Good visual polish alone guarantees a strong learning experience.', false, 'Visual polish without relevant practice and sound instructional design is still ineffective.'),
    dec('q-sd-lxd-10', 'case', 'advanced', C, 'Warehouse associates access training on 8-inch shared tablets in a loud area, yet the module uses small desktop tables and uncaptioned voiceover.', 'What LXD principle was violated?', ['Spaced repetition', 'Human-centred workday context and accessible multi-modal design', 'Backward design', 'Kirkpatrick Level 4'], 1, 'Designing for a quiet desktop when learners use small tablets in a noisy warehouse ignores real context.'),
  ],
  caseStudyReferences: ['cs-digital-transformation', 'cs-retail-sales'],
  keyTakeaways: [
    'LXD pairs instructional rigour with human-centred UX, plain language and accessibility.',
    'Eliminate forced timers, cluttered screens and click-to-reveal busywork.',
    'Usability-test prototypes with 3 real learners on their actual devices before launch.',
  ],
  references: [
    { citation: 'Dirksen, J. (2015). Design for How People Learn (2nd ed.). New Riders.', kind: 'book' },
    { citation: 'Krug, S. (2014). Don\'t Make Me Think, Revisited. New Riders.', kind: 'book' },
  ],
};
