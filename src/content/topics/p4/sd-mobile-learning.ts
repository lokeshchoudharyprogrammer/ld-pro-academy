import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdMobileLearning: TopicInput = {
  id: 'sd-mobile-learning',
  pathId: 'p4-solution-design',
  title: 'Mobile Learning',
  description: 'Design genuinely mobile-first learning and point-of-need performance support for deskless, field and on-the-go workers.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-lxd', 'sd-microlearning'],
  learningObjectives: [
    'Identify when Mobile Learning is essential (deskless/field staff, point-of-need lookups, spaced nudges) vs a poor fit.',
    'Design for small screens, touch targets, portrait orientation and low-bandwidth/noisy environments.',
    'Avoid simply shrinking a desktop SCORM slide deck onto a phone screen.',
  ],
  plainEnglish:
    'Mobile Learning is not "playing a 45-minute desktop eLearning course on a phone". For warehouse pickers, retail associates, drivers or field technicians who do not sit at a desk, a phone or shared tablet is often the *only* screen they have. Good mobile learning is short (2–5 minutes), thumb-friendly, readable without zooming, and works even in noisy or patchy-signal environments.',
  sections: [
    {
      heading: 'Shrunk desktop vs Mobile-first design',
      paragraphs: [],
      table: [
        ['Dimension', 'Shrunk desktop (Fails on mobile)', 'Mobile-first design'],
        ['Layout', '16:9 landscape slides with tiny text and 4 columns', 'Single-column vertical scroll, large readable type (16px+)'],
        ['Interactions', 'Tiny hover tooltips, complex drag-and-drop', 'Big thumb-friendly tap targets, simple choices, swipe cards'],
        ['Audio & video', 'Mandatory uncaptioned voiceover', 'Text-first or captioned video; works muted in noisy spaces'],
        ['Session length', '45-minute continuous module', '2–5 minute standalone chunks with instant save/resume'],
      ],
    },
    {
      heading: 'Best workplace uses for Mobile Learning',
      paragraphs: [],
      bullets: [
        'Deskless & frontline onboarding: pre-shift 5-minute drills on shared tablets or work phones.',
        'Point-of-need job aids: QR codes on machinery or store shelves linking to a 60-second checklist or troubleshooting guide.',
        'Spaced reinforcement: 2-minute scenario nudges pushed via mobile app, chat or SMS.',
      ],
      callout: { tone: 'warning', text: 'Check HR and labour rules before expecting hourly or shift workers to use personal phones off the clock. Provide company devices or paid on-shift time.' },
    },
    {
      heading: 'Offline, bandwidth and device testing',
      paragraphs: [
        'Field workers often hit basement or rural dead zones. Keep media lightweight, avoid heavy uncompressed video, and test on an actual mid-range phone—not just a desktop browser\'s mobile preview.',
      ],
    },
  ],
  steps: [
    { title: 'Verify device access, OS and labour policy', detail: 'Confirm whether staff use company handhelds, shared tablets or BYOD on paid time.' },
    { title: 'Design single-column, portrait-first layouts', detail: 'Use large tap targets, short paragraphs and zero hover-dependent interactions.' },
    { title: 'Make audio optional', detail: 'Ensure everything works silently with captions and clear visual cues.' },
    { title: 'Chunk into 2–5 minute sessions', detail: 'Save progress after every screen in case a customer interrupts.' },
    { title: 'Test on a real mid-range phone in field conditions', detail: 'Check readability, load speed and touch ergonomics.' },
  ],
  examples: [
    {
      title: 'QR-code troubleshooting on the factory floor',
      body: 'Machine operators used to walk 10 minutes to a supervisor office to check fault-code binders. L&D placed weatherproof QR stickers right on each machine panel linking to mobile-first, 60-second visual triage cards (3 tap steps + safety check). Mean time to clear minor jams dropped without pulling operators off the line for classroom training.',
    },
  ],
  templateIds: ['tpl-lsd', 'tpl-qa-checklist'],
  mistakes: [
    { mistake: 'Using hover-over popups or tiny drag-and-drop targets on touchscreens.', fix: 'Use clear tap buttons and single-column cards.' },
    { mistake: 'Expecting hourly staff to complete mobile modules unpaid at home.', fix: 'Schedule paid on-shift micro-windows or provide store/floor devices.' },
    { mistake: 'Requiring audio in loud retail, hospital or warehouse environments.', fix: 'Design silent-capable layouts with captions and scannable text.' },
  ],
  bestPractices: [
    'Use QR codes or deep links at the physical point of work to surface mobile job aids instantly.',
    'Optimise images and video size for slow cellular connections.',
    'Keep forms and text entry to a minimum—use taps and selections instead of typing essays on a phone.',
  ],
  interviewQuestions: [
    { q: 'What changes when you design for mobile-first versus desktop eLearning?', a: 'Everything shifts to portrait single-column flow, larger type and tap targets, zero hover interactions, optional/captioned audio, lightweight media for weak connections, and 2–5 minute chunks that save progress if the learner is interrupted.' },
    { q: 'What non-technical issue must you check before rolling out mobile learning to hourly workers?', a: 'Device access and labour compliance—making sure staff have company devices or paid on-shift time rather than being asked to train unpaid on personal phones.' },
  ],
  questions: [
    mc('q-sd-mo-1', 'beginner', C, 'What is the biggest mistake teams make when launching "Mobile Learning"?', ['Using portrait layouts', 'Shrinking a 45-minute landscape desktop slide deck onto a phone screen', 'Keeping modules under 5 minutes', 'Adding captions to video'], 1, 'Shrunk desktop slides have tiny text, hover traps and long durations that fail on phones.'),
    tf('q-sd-mo-2', 'beginner', C, 'Hover-to-reveal interactions work reliably on mobile touchscreens.', false, 'Touchscreens do not have a hover state; use explicit tap targets instead.'),
    mc('q-sd-mo-3', 'intermediate', C, 'Which mobile design choice is essential for workers on a noisy warehouse or hospital floor?', ['Mandatory narrated audio with no text', 'Silent-capable design using clear text, visuals and captions', 'Auto-playing loud sound effects', 'Requiring headphones during shifts'], 1, 'Frontline environments are noisy or safety-sensitive; content must work cleanly with sound off.'),
    multi('q-sd-mo-4', 'intermediate', C, 'Which THREE features define strong mobile-first learning design?', ['Single-column portrait layout with large tap targets', '2–5 minute chunks with instant progress saving', 'Lightweight media that loads on weak cellular connections', 'Complex multi-column spreadsheets requiring pinch-to-zoom'], [0, 1, 2], 'Portrait flow, short interruptible chunks and lightweight assets make mobile learning usable.'),
    match('q-sd-mo-5', 'intermediate', C, 'Match each mobile constraint to the right design response.', [['Frequent shift interruptions', 'Save progress after every 1–2 minute step'], ['Noisy floor / shared tablet', 'Silent-capable text + captioned video'], ['Physical equipment lookup', 'QR code on machine linking to 60-sec mobile checklist'], ['Patchy rural signal', 'Compressed images/text instead of heavy HD video']], 'Design directly around real field conditions.'),
    fill('q-sd-mo-6', 'beginner', C, 'Placing a ______ code on physical equipment lets field or retail staff scan straight to a mobile job aid at the moment of need.', ['QR'], 'QR codes bridge physical workstations and instant mobile performance support.'),
    order('q-sd-mo-7', 'intermediate', C, 'Order the steps to design a mobile learning solution.', ['Verify device access, bandwidth and paid-time policy', 'Design single-column portrait layouts with large tap targets', 'Ensure silent-capable text and captions', 'Chunk into 2–5 minute interruptible units', 'Test on a real mid-range phone in field conditions'], 'Check constraints/policy, build portrait UX, make audio optional, chunk short, and test on real hardware.'),
    dec('q-sd-mo-8', 'decision', 'advanced', C, 'A retail manager suggests: "Tell store associates to download our LMS app on their personal phones and finish the 30-minute module on the bus home."', 'What should you flag?', ['Great idea—saves store payroll', 'Flag labour/compliance risk (off-the-clock unpaid work) and propose 5-minute paid pre-shift huddles or store-tablet drills instead', 'Make it 60 minutes for the bus ride', 'Require personal data plans without reimbursement'], 1, 'Expecting hourly staff to train unpaid on personal devices creates legal, equity and adoption issues.'),
    tf('q-sd-mo-9', 'intermediate', C, 'Testing a mobile course only in a desktop browser\'s resize mode is enough to guarantee mobile usability.', false, 'Desktop previews miss real touch ergonomics, keyboard popups, cellular lag and screen glare on actual phones.'),
    dec('q-sd-mo-10', 'case', 'advanced', C, 'Field technicians abandon a mobile troubleshooting module halfway through because each time a customer calls, the module resets to screen 1.', 'What technical/UX fix solves this?', ['Tell technicians to ignore customer calls', 'Enable per-screen state saving and break the module into 3-minute standalone lookup cards', 'Make the module 15 minutes longer', 'Switch to PDF-only manuals'], 1, 'Interruptible micro-chunks with per-screen bookmarking fit real field work.'),
  ],
  caseStudyReferences: ['cs-retail-sales', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Design mobile-first (portrait, single-column, large tap targets, silent-capable), never shrunk desktop.',
    'Keep units short (2–5 minutes) and interruptible with lightweight media.',
    'Verify device access, offline needs and paid-time rules for hourly/frontline workers.',
  ],
  references: [
    { citation: 'Quinn, C. N. (2011). Designing mLearning: Tapping into the Mobile Revolution for Organizational Performance. Pfeiffer.', kind: 'book' },
  ],
};
