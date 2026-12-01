import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const sdCurriculumDesign: TopicInput = {
  id: 'sd-curriculum-design',
  pathId: 'p4-solution-design',
  title: 'Curriculum Design',
  description: 'Organise multiple courses, experiences and milestones into a coherent multi-stage progression for a role or capability.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['sd-solution-architecture', 'tna-competency-mapping'],
  learningObjectives: [
    'Distinguish curriculum design (multi-course capability roadmap) from single-course design.',
    'Sequence modules using scaffolding, spiral progression and role milestones.',
    'Prevent curriculum bloat, overlap and dead-end electives.',
  ],
  plainEnglish:
    'A single course teaches one piece of the puzzle. Curriculum Design arranges all the courses, labs, mentoring and on-the-job milestones needed to take someone from Day 1 to full competence in a role (like a 90-day Account Executive Academy or a New Manager Track). Good curriculum design builds skills in the right order without repeating the same basics three times.',
  sections: [
    {
      heading: 'Curriculum vs Course vs Module',
      paragraphs: [],
      table: [
        ['Level', 'Scope', 'Core design question'],
        ['Curriculum', 'Whole role or multi-month capability track', 'What sequence of experiences takes someone from Novice to Proficient?'],
        ['Course', 'One major skill set or outcome cluster', 'What practice and feedback build this capability?'],
        ['Module / Lesson', 'One focused task or decision cluster', 'What single decision or procedure is mastered here?'],
      ],
    },
    {
      heading: 'Sequencing principles that work',
      paragraphs: [],
      bullets: [
        'Whole-to-part or simple-to-complex: Start with realistic core tasks (e.g. a standard customer call) before edge cases and exceptions.',
        'Just-in-time pacing: Do not dump Week 10 advanced negotiation in Week 1 onboarding when hires are still learning basic CRM navigation.',
        'Spiral reinforcement: Revisit core concepts at higher complexity—awareness → guided practice → independent live case.',
        'Role-based branching: Share a common core, then split into role-specific tracks (e.g. SDR vs AE vs CSM).',
      ],
      callout: { tone: 'warning', text: 'Watch out for "curriculum sprawl": adding a new course every time an incident happens until onboarding takes 6 weeks of passive watching.' },
    },
    {
      heading: 'Governing a curriculum over time',
      paragraphs: [
        'Every curriculum needs an owner and a sunset rule: when a new module is added, check what outdated module gets retired or merged so total seat time stays realistic.',
      ],
    },
  ],
  steps: [
    { title: 'Define target role milestones', detail: 'Map what a learner must do at Day 30, Day 60 and Day 90 (or Level 1 → Level 3).' },
    { title: 'Group competencies into logical stages', detail: 'Cluster related capabilities into Foundation, Core Practice and Mastery.' },
    { title: 'Sequence by job readiness and complexity', detail: 'Deliver each piece right before the learner needs it on the job.' },
    { title: 'Eliminate overlap and add test-out gates', detail: 'Ensure courses do not repeat the same intro and experienced hires can skip basics.' },
    { title: 'Build in on-the-job application checkpoints', detail: 'Pair each stage with a real work deliverable or manager sign-off.' },
  ],
  examples: [
    {
      title: 'Fixing a front-loaded 3-week onboarding curriculum',
      body: 'A tech support team had 3 weeks of classroom lectures before hires touched a single ticket. By Week 4, hires had forgotten Week 1 tools. Redesigning the curriculum into 3 progressive stages—Week 1: Tier-1 password & billing tickets with live shadowing; Week 2–3: hardware & bug triage; Week 4–6: escalation & de-escalation labs—cut time-to-first-solo-ticket from 21 days to 6 days.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Front-loading everything a person might need in Year 1 into Week 1.', fix: 'Pace learning just-in-time across Day 1, Day 30 and Day 90 milestones.' },
    { mistake: 'Letting three different courses teach the same company overview and compliance basics.', fix: 'Map prerequisites and shared core modules cleanly across the curriculum.' },
    { mistake: 'Building a curriculum with zero on-the-job application gates.', fix: 'Require real work milestones or manager check-ins between stages.' },
  ],
  bestPractices: [
    'Use a visual curriculum map showing shared core vs role-specific branches.',
    'Cap total onboarding hours and enforce a "one in, one out" rule when adding new content.',
    'Allow experienced lateral hires to test out of foundational modules.',
  ],
  interviewQuestions: [
    { q: 'How do you sequence topics across a multi-week curriculum?', a: 'I sequence by job-readiness and complexity: start with the high-frequency core tasks hires do on Day 1, pace advanced edge cases to when they actually encounter them, and build in on-the-job application gates between stages.' },
    { q: 'How do you prevent curriculum bloat over time?', a: 'I assign a curriculum owner, track completion and performance by module, and require a retirement or merge review whenever someone asks to add a new course.' },
  ],
  questions: [
    mc('q-sd-cd-1', 'beginner', C, 'How does Curriculum Design differ from Course Design?', ['They are identical terms', 'Curriculum Design organises a multi-course progression for a role or capability over time, while Course Design focuses on one course', 'Curriculum Design only covers university degrees', 'Course Design never uses learning objectives'], 1, 'Curriculum Design is the macro-level roadmap across multiple courses and milestones.'),
    tf('q-sd-cd-2', 'beginner', C, 'Front-loading all Year-1 advanced topics into Week 1 of onboarding improves long-term retention.', false, 'Teaching advanced topics long before people can use them causes forgetting and overload; pace learning just-in-time.'),
    mc('q-sd-cd-3', 'intermediate', C, 'Which sequencing principle delivers skills right before the learner needs them on the job?', ['Alphabetical sequencing', 'Just-in-time pacing tied to role milestones', 'Random elective ordering', 'Historical chronology'], 1, 'Timing modules to Day 1, Day 30 and Day 90 job milestones maximises relevance and transfer.'),
    multi('q-sd-cd-4', 'intermediate', C, 'Which THREE practices prevent curriculum bloat and overlap?', ['Mapping shared core modules vs role-specific branches', 'Setting a "one in, one out" or regular retirement review', 'Adding test-out options for experienced hires', 'Adding a new mandatory course after every isolated error'], [0, 1, 2], 'Shared cores, retirement reviews and test-outs keep curricula lean and relevant.'),
    match('q-sd-cd-5', 'intermediate', C, 'Match each curriculum level to its scope.', [['Curriculum', 'Full 90-day role progression from Novice to Proficient'], ['Course', 'Focused capability such as Escalation Handling'], ['Module', 'Single decision or task cluster within a course']], 'Macro-to-micro hierarchy keeps design structured.'),
    fill('q-sd-cd-6', 'beginner', C, 'Revisiting core concepts at increasing levels of complexity across a curriculum is called ______ progression.', ['spiral'], 'Spiral progression deepens mastery over time as learners gain real experience.'),
    order('q-sd-cd-7', 'intermediate', C, 'Order the steps for designing a role curriculum.', ['Define Day 30/60/90 role milestones', 'Group competencies into progressive stages', 'Sequence modules just-in-time by job readiness', 'Eliminate overlaps and add test-out gates', 'Embed on-the-job application checkpoints'], 'Start with milestones, cluster stages, sequence just-in-time, prune overlaps, and add work checkpoints.'),
    dec('q-sd-cd-8', 'decision', 'advanced', C, 'A 6-week onboarding curriculum has grown to 45 courses because every department added a 1-hour module over 4 years.', 'What should you do?', ['Add a 46th module explaining how to navigate the 45 courses', 'Audit all 45 against current Day-30/60/90 job tasks, retire outdated items, convert reference decks into job aids, and rebuild around core milestones', 'Make all 45 optional', 'Increase onboarding to 12 weeks'], 1, 'Prune against actual role milestones and move reference material out of mandatory seat time.'),
    tf('q-sd-cd-9', 'intermediate', C, 'A good curriculum includes on-the-job application checkpoints or manager sign-offs between stages.', true, 'Work checkpoints verify that learning actually transferred before advancing.'),
    dec('q-sd-cd-10', 'case', 'advanced', C, 'Experienced industry hires complain they spend their first 4 days of onboarding watching basic "What is a CRM?" videos.', 'What curriculum fix solves this?', ['Remove the videos for new graduates too', 'Add a shared core with a brief diagnostic test-out so experienced hires skip basics and go straight to company-specific workflows', 'Make the videos faster at 2x speed', 'Tell them to be patient'], 1, 'Role- and experience-based branching respects prior knowledge while keeping novices supported.'),
  ],
  caseStudyReferences: ['cs-onboarding-transformation', 'cs-healthcare-onboarding'],
  keyTakeaways: [
    'Curriculum Design maps the multi-stage journey from novice to proficient across courses and work milestones.',
    'Pace content just-in-time to Day 30/60/90 readiness—do not dump Year 1 into Week 1.',
    'Prevent curriculum sprawl with shared cores, test-outs and regular retirement reviews.',
  ],
  references: [
    { citation: 'Wiggins, G. & McTighe, J. (2005). Understanding by Design (2nd ed.). ASCD.', kind: 'framework' },
    { citation: 'Tyler, R. W. (2013). Basic Principles of Curriculum and Instruction. University of Chicago Press.', kind: 'book' },
  ],
};
