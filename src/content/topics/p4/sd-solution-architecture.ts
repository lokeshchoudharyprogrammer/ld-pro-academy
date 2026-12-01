import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdSolutionArchitecture: TopicInput = {
  id: 'sd-solution-architecture',
  pathId: 'p4-solution-design',
  title: 'Solution Architecture',
  description: 'Design the overall blueprint of a learning solution—combining formal training, job aids, coaching, systems and reinforcement into one coherent system.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['sd-learning-strategy', 'tna-what-is-tna'],
  learningObjectives: [
    'Design a multi-part Solution Architecture before diving into individual screens or slides.',
    'Match each performance need to the right component (training, job aid, coaching, peer support, system fix).',
    'Specify sequencing, dependencies, costs and operational owners in a Learning Solution Design (LSD) document.',
  ],
  plainEnglish:
    'Before an architect draws the wallpaper in a bedroom, they draw the floor plan of the house. Solution Architecture is the floor plan of a learning initiative: it shows all the moving parts—pre-work, live practice, job aids, manager coaching, system tweaks and follow-up—how they fit together over time, and what each part is responsible for.',
  sections: [
    {
      heading: 'Why Solution Architecture comes before Course Design',
      paragraphs: [
        'If you skip Solution Architecture and jump straight into building a course, every problem gets crammed into slides. Solution Architecture zooms out and asks: "What combination of components will actually change behaviour on the job at a sustainable cost?"',
      ],
      table: [
        ['Component', 'Job it does in the architecture', 'When to include it'],
        ['Self-paced prep / micro-modules', 'Consistent baseline knowledge and initial decision practice', 'Distributed audience or varied prior knowledge'],
        ['Live lab / ILT / VILT', 'Real-time role-play, complex judgement, peer calibration', 'Interpersonal skills or high-stakes alignment'],
        ['Job aids & workflow tools', 'Point-of-need reference for steps, tables and rare rules', 'Complex lookups, checklists, changing rules'],
        ['Manager enablement', 'Post-training coaching cues, 1-on-1 prompts, observation', 'Almost always—crucial for on-the-job transfer'],
        ['Spaced reinforcement', 'Short 2-minute scenarios 2–6 weeks after launch', 'Critical decisions prone to forgetting'],
      ],
    },
    {
      heading: 'Mapping constraints into the architecture',
      paragraphs: [],
      bullets: [
        'Audience scale & geography: 30 HQ staff vs 3,000 global shift workers.',
        'Device & environment: Laptops with audio vs shared floor tablets vs mobile.',
        'Time budget: Protected off-floor hours vs 10-minute pre-shift huddles.',
        'Maintenance: How often policies/UIs change (put volatile details in editable job aids, not hard-coded video).',
      ],
      callout: { tone: 'tip', text: 'Put fast-changing rules (prices, UI screenshots, org contacts) in an easily updated web job aid—not inside a narrated video or heavy SCORM file.' },
    },
    {
      heading: 'Documenting and signing off on the blueprint',
      paragraphs: [
        'Capture the blueprint in a concise Learning Solution Design (LSD) document showing components, sequence, target audience segments, estimated learner hours, build effort, operational dependencies and evaluation plan.',
      ],
    },
  ],
  steps: [
    { title: 'Review TNA findings and constraints', detail: 'Confirm target behaviours, audience segments, devices, budget and timeline.' },
    { title: 'Select the right mix of components', detail: 'Assign each gap to formal practice, job aids, manager coaching or system fixes.' },
    { title: 'Sequence over time (Before → During → After)', detail: 'Design a coherent flow instead of a one-off event.' },
    { title: 'Check maintenance and total cost', detail: 'Include learner seat time, manager time and future update effort.' },
    { title: 'Get sponsor sign-off on the LSD', detail: 'Align on the architecture before authoring detailed storyboards.' },
  ],
  examples: [
    {
      title: 'Architecting a global CRM rollout',
      body: 'Instead of a 4-hour webinar for 1,200 reps, the Solution Architecture had four layers: (1) a 15-minute role-specific sandbox practice before go-live, (2) in-app tooltips and a 1-page field-guide PDF for rare tasks, (3) a 10-minute manager pipeline-review checklist for weekly 1-on-1s, and (4) two 3-minute spaced scenarios at Week 2 and Week 5. Total seat time stayed under 45 minutes while adoption hit 91%.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Jumping straight into slide authoring without an architectural blueprint.', fix: 'Draft and sign off on a 2–3 page Learning Solution Design first.' },
    { mistake: 'Putting rapidly changing product details inside expensive animated videos.', fix: 'Isolate volatile details in lightweight, editable job aids.' },
    { mistake: 'Forgetting to design the manager\'s role in the architecture.', fix: 'Include a lightweight manager brief or coaching guide whenever behaviour change matters.' },
  ],
  bestPractices: [
    'Give every component one clear job—never repeat the exact same content in eLearning and a workshop.',
    'Price total cost honestly: design hours + SME hours + learner seat time + manager time.',
    'Design for the real lowest-common-denominator device and schedule.',
  ],
  interviewQuestions: [
    { q: 'What is Solution Architecture in L&D, and why does it matter?', a: 'It is the high-level blueprint of a learning solution—showing how formal learning, job aids, manager coaching, spaced reinforcement and non-training fixes fit together over time. It prevents defaulting to a single bloated course and aligns sponsors before production starts.' },
    { q: 'How do you handle fast-changing rules when designing a Solution Architecture?', a: 'I keep stable core principles and decision practice in the main learning activities, and isolate volatile rules, prices or UI steps in lightweight, easily updated job aids or wiki pages.' },
  ],
  assignmentId: 'asg-solution-architecture',
  questions: [
    mc('q-sd-sa-1', 'beginner', C, 'What is the main purpose of Solution Architecture?', ['Choosing fonts and icons', 'Designing the overall blueprint of learning, job aids, coaching and reinforcement before building individual modules', 'Writing quiz distractors', 'Configuring SCORM zip settings'], 1, 'Solution Architecture defines how all components work together to close performance gaps.'),
    tf('q-sd-sa-2', 'beginner', C, 'Volatile details like monthly pricing or frequently updated UI screens belong inside narrated animated videos.', false, 'Videos are expensive to update; volatile details belong in lightweight, easily edited job aids.'),
    mc('q-sd-sa-3', 'intermediate', C, 'Which component in a Solution Architecture is best for ensuring new skills stick on the job weeks after a workshop?', ['A longer welcome slide', 'Manager coaching cues plus short spaced reinforcement scenarios', 'A 50-question Day-1 exam', 'A certificate of attendance'], 1, 'Manager reinforcement and spaced practice drive on-the-job transfer after launch.'),
    multi('q-sd-sa-4', 'intermediate', C, 'Which THREE constraints directly shape a Solution Architecture?', ['Learner device and bandwidth access', 'Available protected learning time / shift patterns', 'Frequency of policy or tool updates', 'The designer\'s favourite authoring tool'], [0, 1, 2], 'Devices, shift time and update frequency are real architectural constraints.'),
    match('q-sd-sa-5', 'intermediate', C, 'Match each architectural component to its primary job.', [['Self-paced micro-module', 'Baseline rules and initial decision practice at scale'], ['Live lab / workshop', 'Real-time role-play, coaching and peer calibration'], ['Job aid / checklist', 'Point-of-need lookup for complex or rare steps'], ['Manager coaching guide', 'Reinforcing habits in weekly 1-on-1s']], 'Each component plays a distinct role in the system.'),
    fill('q-sd-sa-6', 'beginner', C, 'The high-level blueprint document signed off before detailed storyboarding is often called a Learning Solution ______ (LSD).', ['Design'], 'An LSD captures components, sequence, constraints, effort and evaluation in one place.'),
    order('q-sd-sa-7', 'intermediate', C, 'Order the steps to create a Solution Architecture.', ['Review TNA findings and workplace constraints', 'Select the right mix of components for each gap', 'Sequence components across Before, During and After', 'Verify maintenance effort and total time cost', 'Secure sponsor sign-off on the LSD'], 'Start from TNA/constraints, pick components, sequence, check cost/maintenance, then align.'),
    dec('q-sd-sa-8', 'decision', 'advanced', C, 'A company updates its compliance thresholds every quarter. A stakeholder wants a 40-minute narrated animated video explaining every threshold.', 'What architecture should you propose?', ['Build the 40-minute narrated video anyway', 'Build a short 15-minute scenario module on *how* to apply thresholds, paired with a live one-page web job aid that Compliance can update in 5 minutes each quarter', 'Skip compliance training', 'Re-record the video every quarter'], 1, 'Separating stable decision skills from volatile threshold tables keeps maintenance cheap and accurate.'),
    tf('q-sd-sa-9', 'intermediate', C, 'Every component in a Solution Architecture should duplicate the same content so learners hear it three times.', false, 'Avoid pointless duplication; each component should have a distinct job (prepare, practise, support, reinforce).'),
    dec('q-sd-sa-10', 'case', 'advanced', C, 'Your architecture includes a 3-hour workshop, but you forgot to factor in that 800 learners will be off the phones—costing 2,400 lost support hours.', 'What architectural check was missed?', ['Checking font sizes', 'Calculating total cost including learner and manager seat time', 'Adding a pre-test', 'Using xAPI'], 1, 'Learner and manager time is often the largest real cost of any learning architecture.'),
  ],
  caseStudyReferences: ['cs-global-rollout', 'cs-onboarding-transformation'],
  keyTakeaways: [
    'Design the full Solution Architecture (LSD) before building individual courses or storyboards.',
    'Give each component a distinct job: prepare, practise, support at work, and reinforce.',
    'Isolate fast-changing details in lightweight job aids and always account for learner/manager seat time.',
  ],
  references: [
    { citation: 'Lancaster, A. (2019). Driving Performance Through Learning. Kogan Page.', kind: 'book' },
    { citation: 'Dirksen, J. (2015). Design for How People Learn (2nd ed.). New Riders.', kind: 'book' },
  ],
};
