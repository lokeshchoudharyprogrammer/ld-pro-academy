import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdSocialLearning: TopicInput = {
  id: 'sd-social-learning',
  pathId: 'p4-solution-design',
  title: 'Social Learning',
  description: 'Design structured peer-to-peer learning—communities of practice, call reviews, buddy systems and mentoring—that scales tacit knowledge.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-solution-architecture', 'id-constructivism'],
  learningObjectives: [
    'Design purposeful social learning formats (peer review, mentoring, communities of practice) rather than empty LMS forums.',
    'Explain how Bandura\'s social learning principles (modelling, observation, feedback) apply at work.',
    'Avoid common pitfalls such as unmoderated ghost-town discussion boards or sharing bad habits.',
  ],
  plainEnglish:
    'Most people learn huge amounts of their job from colleagues—watching how a top rep handles an objection, asking a peer in Slack, or debriefing a tough case together. Social Learning in L&D means intentionally designing those peer interactions (like structured call-review huddles or buddy checklists) instead of just bolting an empty "Discussion Forum" onto an LMS course.',
  sections: [
    {
      heading: 'Why LMS discussion forums fail—and what works instead',
      paragraphs: [
        'Forcing learners to "post one comment and reply to two peers" on an LMS forum feels artificial and dies the moment the course ends. Effective social learning embeds peer exchange into real work problems.',
      ],
      table: [
        ['Format', 'How it works', 'Best for'],
        ['Peer case / call review', 'Small group listens to 1 real call or reviews 1 real deliverable using a simple rubric', 'Sales, support, coaching, design critiques'],
        ['Structured buddy / shadowing', 'New hire pairs with an experienced peer using an observation checklist', 'Onboarding, physical/field roles'],
        ['Community of Practice (CoP)', 'Practitioners across teams meet monthly to share tricky cases and templates', 'Specialists (e.g. analysts, PMs, UX)'],
        ['Peer mentoring circles', '4–6 peers tackle real current challenges together with a light facilitator prompt', 'New managers, leadership development'],
      ],
      callout: { tone: 'framework', text: 'Albert Bandura\'s Social Learning Theory highlights attention, retention, reproduction and motivation—people learn powerfully by observing credible peers model a behaviour and seeing the results.' },
    },
    {
      heading: 'Quality guardrails for social learning',
      paragraphs: [],
      bullets: [
        'Guard against "the blind leading the blind": give peer groups a clear standard or rubric so bad habits do not spread.',
        'Seed communities with active champions—an unmoderated channel quickly goes silent.',
        'Keep prompts specific and work-tied ("Share one real customer objection you hit this week") rather than broad ("Discuss leadership").',
      ],
    },
    {
      heading: 'Note on the 70-20-10 rule of thumb',
      paragraphs: [
        'You will often hear the "70-20-10" model (70% on-the-job, 20% social/peer, 10% formal). Treat those numbers as a rough practitioner rule of thumb from Lombardo and Eichinger—not a rigid scientific law. The real takeaway is that formal courses work far better when paired with peer and on-the-job learning.',
      ],
    },
  ],
  steps: [
    { title: 'Identify where tacit knowledge lives', detail: 'Spot skills where top performers have unwritten tricks that manuals miss.' },
    { title: 'Pick a work-embedded social format', detail: 'Choose peer reviews, buddy checklists, mentoring circles or a CoP.' },
    { title: 'Provide structure and standards', detail: 'Supply a 3-item rubric or discussion guide so peers reinforce good practice, not shortcuts.' },
    { title: 'Assign facilitators or community champions', detail: 'Give a light owner responsibility for scheduling and keeping quality high.' },
    { title: 'Capture reusable artefacts', detail: 'Turn great peer solutions into searchable examples or job aids.' },
  ],
  examples: [
    {
      title: 'Weekly 20-minute "Call of the Week" huddles',
      body: 'Instead of a generic LMS forum, an inside-sales team started a 20-minute Friday huddle where one rep played a 3-minute clip of a real pricing objection and the team discussed what worked using a 3-point rubric. Participation stayed above 85% because reps got immediate ideas for their Monday calls, and top-performer phrasing spread across the floor.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Adding a mandatory "Introduce yourself and reply to two classmates" forum to a self-paced course.', fix: 'Use real-work peer tasks or live huddles tied to actual work.' },
    { mistake: 'Pairing new hires with random buddies who teach risky shortcuts.', fix: 'Select vetted peers and give them a structured observation checklist.' },
    { mistake: 'Launching a Community of Practice with no facilitator or cadence.', fix: 'Assign a champion and a simple monthly format.' },
  ],
  bestPractices: [
    'Anchor social learning in real work artefacts (calls, code, proposals, safety walks).',
    'Provide a lightweight rubric so peer feedback stays specific and aligned to standards.',
    'Treat 70-20-10 as a reminder to design beyond formal courses, not a strict mathematical formula.',
  ],
  interviewQuestions: [
    { q: 'Why do most LMS discussion forums fail, and how do you design social learning that actually works?', a: 'LMS forums fail because they are disconnected from real work and feel like homework. Effective social learning embeds peer exchange into actual work—like 20-minute call reviews, structured buddy checklists or facilitated peer-coaching circles with a clear rubric.' },
    { q: 'How do you stop peers from teaching each other bad habits in social learning?', a: 'I vet buddies/mentors, provide a simple 3–4 point quality rubric, and have a facilitator or SME calibrate discussions periodically.' },
  ],
  questions: [
    mc('q-sd-sl-1', 'beginner', C, 'Why do traditional "post once, reply twice" LMS discussion forums usually fail in corporate L&D?', ['Employees cannot type', 'They feel artificial and disconnected from real daily work', 'Forums are too expensive', 'Managers forbid writing'], 1, 'Forced forum posts feel like busywork; social learning thrives when tied to real work problems.'),
    tf('q-sd-sl-2', 'beginner', C, 'The "70-20-10" figures are a strict, universally proven scientific law.', false, '70-20-10 is a well-known practitioner rule of thumb, not an exact empirical law.'),
    mc('q-sd-sl-3', 'intermediate', C, 'Which social learning format is BEST for spreading top-performer phrasing across a sales or support team?', ['A mandatory LMS text forum', 'A 20-minute weekly peer call-review huddle using a simple rubric', 'A 60-page PDF manual', 'A solo multiple-choice quiz'], 1, 'Reviewing real call clips together lets peers observe and adopt effective behaviours directly.'),
    multi('q-sd-sl-4', 'intermediate', C, 'Which THREE elements keep social learning high-quality and active?', ['A simple rubric or standard so bad habits do not spread', 'An active champion or facilitator', 'Prompts tied to real, current work cases', 'Leaving channels completely unmoderated with no structure'], [0, 1, 2], 'Standards, active champions and real work prompts sustain useful peer learning.'),
    match('q-sd-sl-5', 'intermediate', C, 'Match each social learning format to its best use.', [['Structured buddy system', 'Helping new hires learn real workflows with a vetted peer'], ['Peer case / call review', 'Calibrating judgement on real calls or deliverables'], ['Community of Practice', 'Cross-team specialists sharing templates and tough edge cases'], ['Peer mentoring circle', 'New managers solving live leadership dilemmas together']], 'Choose the social format that fits the audience and goal.'),
    fill('q-sd-sl-6', 'beginner', C, 'Albert ______\'s Social Learning Theory explains how people learn by observing credible models and their consequences.', ['Bandura'], 'Bandura highlighted observational learning and modelling in social contexts.'),
    order('q-sd-sl-7', 'intermediate', C, 'Order the steps to design a social learning initiative.', ['Identify tacit skills where peer exchange adds value', 'Select a work-embedded social format (huddle, buddy, CoP)', 'Create a simple quality rubric or guide', 'Assign community champions or facilitators', 'Capture winning peer examples into reusable job aids'], 'Find tacit gaps, pick format, set standards, assign champions, and harvest reusable artefacts.'),
    dec('q-sd-sl-8', 'decision', 'advanced', C, 'New hires shadowed veteran technicians, and QA noticed the new hires picked up three unsafe shortcuts.', 'What went wrong and how do you fix it?', ['Ban all shadowing forever', 'Shadowing had no vetted buddy criteria or observation checklist; select certified buddies and provide a structured safety checklist', 'Add a 2-hour video lecture', 'Blame the new hires'], 1, 'Unstructured shadowing spreads shortcuts; vetting buddies and using a checklist protects standards.'),
    tf('q-sd-sl-9', 'intermediate', C, 'Turning strong solutions shared in a Community of Practice into searchable job aids extends their value.', true, 'Harvesting peer insights turns fleeting chat into lasting organisational knowledge.'),
    dec('q-sd-sl-10', 'case', 'advanced', C, 'A new Slack channel called #learning-leadership has had zero posts for 3 weeks after launch.', 'What is the most effective revival move?', ['Send an email demanding everyone post once a week', 'Appoint two peer champions to post one real weekly dilemma ("How would you handle this 1-on-1?") and seed 2 responses to model tone', 'Delete Slack', 'Turn off notifications'], 1, 'Concrete, relevant prompts and visible champion modelling kickstart participation.'),
  ],
  caseStudyReferences: ['cs-sales-enablement', 'cs-leadership-program'],
  keyTakeaways: [
    'Replace artificial LMS forums with work-embedded social learning (call reviews, buddy checklists, CoPs).',
    'Provide quality rubrics and vetted peers so social learning does not spread bad habits.',
    'Treat 70-20-10 as a directional rule of thumb reminding you to design beyond formal courses.',
  ],
  references: [
    { citation: 'Bandura, A. (1977). Social Learning Theory. Prentice Hall.', kind: 'framework' },
    { citation: 'Wenger, E. (1998). Communities of Practice: Learning, Meaning, and Identity. Cambridge University Press.', kind: 'book' },
    { citation: 'Lombardo, M. M. & Eichinger, R. W. (1996). The Career Architect Development Planner (70-20-10 rule of thumb). Lominger.', kind: 'recommendation' },
  ],
};
