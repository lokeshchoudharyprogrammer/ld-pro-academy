import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdIlt: TopicInput = {
  id: 'sd-ilt',
  pathId: 'p4-solution-design',
  title: 'Instructor-Led Training',
  description: 'Reserve expensive in-person classroom time for what truly needs physical presence—hands-on equipment, high-trust role-play and team calibration.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-blended-learning', 'sd-course-design'],
  learningObjectives: [
    'Justify when in-person ILT is worth the travel, venue and off-floor time cost.',
    'Design facilitator guides, participant workbooks and room activities that maximise active practice.',
    'Avoid turning classroom time into expensive slide-reading.',
  ],
  plainEnglish:
    'In-person Instructor-Led Training (ILT) is the most expensive modality in L&D once you count travel, rooms, facilitator fees and employees\' time off the job. That makes it precious: never waste a classroom on reading slides or sharing facts people could read in 10 minutes online. Save ILT for hands-on equipment practice, high-trust interpersonal role-plays, and cross-team alignment.',
  sections: [
    {
      heading: 'When ILT earns its cost',
      paragraphs: [],
      table: [
        ['Strong justification for ILT', 'Poor justification for ILT'],
        ['Physical equipment, machinery or clinical procedures', 'Policy updates or compliance rule reading'],
        ['High-stakes interpersonal skills (coaching, negotiation, conflict)', 'Software screen clicks across 1,000 remote staff'],
        ['Cross-functional team alignment and culture building', 'One-way executive keynote with no practice'],
        ['Complex multi-person crisis or safety simulations', 'Anything easily handled by a 15-min eLearning + job aid'],
      ],
    },
    {
      heading: 'The essential ILT Facilitator Guide',
      paragraphs: [
        'A great ILT course should be runnable by *any* qualified facilitator—not just the person who wrote it. A complete Facilitator Guide includes:',
      ],
      bullets: [
        'Timing blocks and room setup (tables, flipcharts, props, A/V).',
        'Exact activity instructions, group sizes and debrief questions (not just "Facilitate discussion").',
        'Key teaching points and common learner misconceptions to watch for.',
        'Trim/flex notes: what to shorten if a discussion runs long so the final practice is never cut.',
      ],
      callout: { tone: 'warning', text: 'The classic classroom failure: spending too long on morning icebreakers and theory, then rushing or skipping the afternoon role-play—which was the whole point of bringing people together!' },
    },
    {
      heading: 'Designing the Participant Guide as a future job aid',
      paragraphs: [
        'Skip printing 60 pages of tiny PowerPoint slide thumbnails. Give participants a clean workbook with space for real-case notes and tear-out checklists they will actually keep on their desk.',
      ],
    },
  ],
  steps: [
    { title: 'Verify ILT is justified over VILT or digital', detail: 'Confirm physical presence, equipment or high-trust coaching drives the ROI.' },
    { title: 'Flip baseline info to pre-work', detail: 'Protect 70%+ of classroom minutes for hands-on practice, labs and debriefs.' },
    { title: 'Design room logistics and timing blocks', detail: 'Plan seating (pods vs rows), props, equipment ratios and realistic buffer time.' },
    { title: 'Write a detailed Facilitator Guide', detail: 'Include debrief prompts, common pitfalls and flex-time rules.' },
    { title: 'Build a job-aid-style Participant Guide', detail: 'Replace slide printouts with worksheets and usable desk checklists.' },
  ],
  examples: [
    {
      title: 'Rebuilding a 2-day sales classroom',
      body: 'A 2-day in-person sales bootcamp spent Day 1 on 95 product slides and Day 2 morning on territory spreadsheets, leaving just 45 minutes for role-play. Redesigning it moved product specs to a 30-minute pre-work + pocket guide, freeing 1.5 days for live discovery labs, objection-handling stations and 1-on-1 video-recorded coaching.',
    },
  ],
  templateIds: ['tpl-lsd', 'tpl-idd'],
  mistakes: [
    { mistake: 'Printing 3-slides-per-page PowerPoint handouts as the "Participant Guide".', fix: 'Design structured worksheets and reusable job aids instead.' },
    { mistake: 'Writing "Slide 14: Discuss for 20 minutes" in the Facilitator Guide without debrief questions.', fix: 'Provide specific debrief questions, expected answers and key takeaways.' },
    { mistake: 'Cutting afternoon practice when morning lecture runs over time.', fix: 'Include explicit flex-time cut marks in morning theory, never in core practice.' },
  ],
  bestPractices: [
    'Use café-style pods (4–6 per table) rather than theatre rows whenever group practice matters.',
    'Run a Train-the-Trainer (TTT) dry run when multiple facilitators will deliver the course.',
    'Protect hands-on equipment ratios (e.g. max 3 learners per machine) so nobody stands watching.',
  ],
  interviewQuestions: [
    { q: 'When is in-person ILT worth the high cost compared with VILT or eLearning?', a: 'When physical equipment or spatial safety is involved, when high-trust interpersonal role-play and body language coaching matter, or when building cross-team alignment. Never use ILT just to read slides.' },
    { q: 'What makes a Facilitator Guide genuinely usable by a new trainer?', a: 'Clear minute-by-minute timing, room/prop checklists, exact activity and debrief questions, notes on common misconceptions, and flex-time guidance on what to trim if time runs short.' },
  ],
  questions: [
    mc('q-sd-il-1', 'beginner', C, 'Which training need BEST justifies the cost of in-person Instructor-Led Training (ILT)?', ['Announcing a minor HR policy update to 500 remote staff', 'Hands-on troubleshooting on physical manufacturing equipment with live safety coaching', 'Teaching 3 new software keyboard shortcuts', 'Sharing quarterly revenue numbers'], 1, 'Physical equipment, safety coaching and high-trust practice justify in-person ILT cost.'),
    tf('q-sd-il-2', 'beginner', C, 'Printing PowerPoint slides 3-to-a-page is the most effective format for an ILT Participant Guide.', false, 'Worksheets and reusable desk checklists/job aids are far more useful than slide thumbnails.'),
    mc('q-sd-il-3', 'intermediate', C, 'If a morning classroom session runs 20 minutes behind schedule, what should the Facilitator Guide instruct the trainer to trim?', ['The afternoon hands-on role-play practice', 'Extra morning anecdotes or low-priority lecture slides, protecting core practice time', 'The final debrief', 'Lunch break completely'], 1, 'Protect hands-on practice and debriefs; trim non-essential lecture or anecdotes.'),
    multi('q-sd-il-4', 'intermediate', C, 'Which THREE elements belong in a high-quality ILT Facilitator Guide?', ['Exact activity setup, group sizes and debrief questions', 'Common learner misconceptions and key teaching points', 'Room, seating and equipment/prop requirements', 'Word-for-word scripts that facilitators must read like robots'], [0, 1, 2], 'Clear activity mechanics, debrief prompts, misconceptions and logistics empower any qualified facilitator.'),
    match('q-sd-il-5', 'intermediate', C, 'Match each classroom problem to its design fix.', [['Participants sit passively listening all morning', 'Flip baseline info to pre-work; open with a live case'], ['Equipment ratio is 10 learners per machine', 'Use station rotations or smaller cohorts'], ['Different facilitators teach conflicting rules', 'Run Train-the-Trainer calibration and sharpen the Facilitator Guide']], 'Good ILT design solves passivity, bottlenecks and delivery drift.'),
    fill('q-sd-il-6', 'beginner', C, 'Before scaling an ILT course to multiple instructors, run a Train-the-______ calibration session.', ['Trainer'], 'Train-the-Trainer aligns multiple facilitators on standards, timing and debrief quality.'),
    order('q-sd-il-7', 'intermediate', C, 'Order the steps to design an ILT programme.', ['Verify in-person ILT is justified over cheaper modalities', 'Move baseline knowledge to pre-work', 'Design hands-on classroom practice and room logistics', 'Write a detailed Facilitator Guide with flex-time notes', 'Create a job-aid-style Participant Guide'], 'Justify ILT, flip info out, design active practice, write facilitator/participant guides.'),
    dec('q-sd-il-8', 'decision', 'advanced', C, 'A client wants a 1-day in-person workshop for 40 people seated in theatre rows, listening to 4 executives present 150 slides.', 'What should you recommend?', ['Book the theatre room and print the 150 slides', 'Ask what behaviours must change; if it is purely an announcement, use a 20-minute town hall/video, or if skill change is needed, shift to pods of 5 with 70% active case work', 'Add 50 more slides', 'Make it 2 days in theatre rows'], 1, 'Paying for 40 people to sit in rows watching slides is poor ROI—either make it a short broadcast or redesign for active practice.'),
    tf('q-sd-il-9', 'intermediate', C, 'Counting travel, room hire and learner off-the-job hours is essential when calculating the true cost of ILT.', true, 'Participant salary/opportunity cost and travel usually dwarf facilitator fees.'),
    dec('q-sd-il-10', 'case', 'advanced', C, 'In a 6-hour equipment-handling ILT, 12 learners share 1 machine, so each person only touches it for 5 minutes.', 'How should the designer fix this?', ['Add a 2-hour video of the machine', 'Split into 3 rotating stations (machine demo, troubleshooting cards, safety checklist audit) or cap cohorts at 6', 'Extend the class to 12 hours', 'Let only 2 learners operate the machine'], 1, 'Station rotations or smaller cohorts ensure every learner gets meaningful hands-on reps.'),
  ],
  caseStudyReferences: ['cs-manufacturing-safety', 'cs-leadership-program'],
  keyTakeaways: [
    'Reserve expensive ILT for physical equipment, high-trust coaching and live calibration.',
    'Protect 70%+ of classroom time for active practice by flipping info to pre-work.',
    'Write Facilitator Guides with clear debriefs and flex-time rules, and Participant Guides as usable job aids.',
  ],
  references: [
    { citation: 'Pike, R. W. (2003). Creative Training Techniques Handbook (3rd ed.). HRD Press.', kind: 'book' },
    { citation: 'Silberman, M. (2006). Active Training (3rd ed.). Pfeiffer.', kind: 'book' },
  ],
};
