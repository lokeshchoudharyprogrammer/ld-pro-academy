import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const competencyMapping: TopicInput = {
  id: 'tna-competency-mapping',
  pathId: 'p2-tna',
  title: 'Competency Mapping',
  description: 'Define the observable behaviours and proficiency levels a role needs so skill gaps and development paths are clear and fair.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['tna-task-analysis', 'id-competency-based'],
  learningObjectives: [
    'Build a role competency map with clear behavioural indicators across proficiency levels.',
    'Keep competency frameworks practical and observable rather than vague HR buzzwords.',
    'Use competency maps to anchor TNA assessments and career pathways.',
  ],
  plainEnglish:
    'A competency map spells out what "good" looks like for a role—not in vague words like "strategic thinker", but in observable behaviours at each level (developing, proficient, advanced). When a competency map is sharp, managers, employees and L&D all agree on what needs to be learned and how readiness is judged.',
  sections: [
    {
      heading: 'Anatomy of a usable competency map',
      paragraphs: [
        'Many corporate competency frameworks gather dust because they list 25 abstract traits. A practical L&D competency map stays focused on 6–10 critical competencies per role, each defined by observable behaviours.',
      ],
      table: [
        ['Element', 'What it is', 'Example (Customer Support Lead)'],
        ['Competency name', 'Short capability label', 'Escalation De-escalation'],
        ['Definition', 'Plain-English summary of why it matters', 'Resolves high-emotion customer escalations while protecting policy and retention'],
        ['Level 1: Developing', 'Needs guidance; handles routine cases', 'Follows script on calm calls; escalates when customer raises voice'],
        ['Level 2: Proficient', 'Independent on standard & tough cases', 'Acknowledges emotion, isolates core issue, proposes compliant resolution independently'],
        ['Level 3: Mastery', 'Coaches others; handles systemic issues', 'Resolves executive escalations and coaches peers on call calibration'],
      ],
    },
    {
      heading: 'Keeping competency mapping grounded in real work',
      paragraphs: [],
      bullets: [
        'Derive competencies from Task Analysis and top-performer interviews—not copied from a generic HR library.',
        'Use observable verbs ("verifies", "documents", "negotiates") instead of unmeasurable traits ("passionate", "dynamic").',
        'Distinguish technical/functional competencies from leadership or core competencies.',
        'Review and prune yearly as tools, products and regulations evolve.',
      ],
      callout: { tone: 'warning', text: 'If a manager and a designer cannot tell whether a behaviour happened by watching a 10-minute work sample, the indicator is too vague.' },
    },
    {
      heading: 'Connecting competencies to learning and hiring',
      paragraphs: [
        'Once validated, a competency map becomes the shared backbone for skill gap assessments, onboarding milestones, coaching rubrics and targeted learning paths—replacing ad-hoc course requests with structured capability building.',
      ],
    },
  ],
  steps: [
    { title: 'Select the target role or job family', detail: 'Start with one critical role rather than trying to map the whole company at once.' },
    { title: 'Extract core capabilities from task data', detail: 'Group related job tasks and decisions into 6–10 distinct competencies.' },
    { title: 'Write behavioural indicators per proficiency level', detail: 'Describe what Developing, Proficient and Mastery look like in action.' },
    { title: 'Validate with high performers and managers', detail: 'Test whether two managers rating the same work sample agree on the level.' },
    { title: 'Link to assessments and learning paths', detail: 'Map each competency gap to targeted practice, coaching or job aids.' },
  ],
  examples: [
    {
      title: 'Turning "Good Communication" into observable behaviours',
      body: 'A consulting firm\'s competency framework listed "Strong Communication" with no detail, so managers rated everyone differently. By interviewing top engagement leads, L&D replaced it with three concrete behaviours: (1) opens client updates with the decision needed, (2) quantifies risks with options, and (3) confirms next steps in writing within 24 hours. Calibration disagreements dropped and onboarding feedback became specific.',
    },
  ],
  templateIds: ['tpl-skills-gap-matrix'],
  mistakes: [
    { mistake: 'Creating 30+ competencies per role.', fix: 'Focus on the 6–10 capabilities that actually drive performance differences.' },
    { mistake: 'Writing vague personality traits ("Shows passion", "Is proactive").', fix: 'Rewrite as observable actions and outputs.' },
    { mistake: 'Copying a generic competency dictionary without validating against the real job.', fix: 'Anchor every indicator in your Task Analysis and top-performer evidence.' },
  ],
  bestPractices: [
    'Use 3–4 clear proficiency levels (e.g. Developing, Proficient, Mastery) rather than a confusing 10-point scale.',
    'Check inter-rater reliability: ask two managers to score a sample case using your rubric.',
    'Keep the language plain so employees can self-reflect and plan growth without HR translation.',
  ],
  interviewQuestions: [
    { q: 'What makes a competency map actually useful in TNA rather than shelfware?', a: 'Brevity and observable indicators. Keeping it to 6–10 role-critical competencies, derived from real task analysis and written as behaviours managers can actually observe, makes it usable for gap assessment and coaching.' },
    { q: 'How do you fix a vague competency like "Strategic Thinking"?', a: 'I ask high performers and leaders: "What does someone who is strong at this actually do differently in a meeting or deliverable?" Then I translate those answers into observable indicators across proficiency levels.' },
  ],
  questions: [
    mc('q-tna-cm-1', 'beginner', C, 'What is the primary purpose of Competency Mapping in TNA?', ['To list every employee\'s salary band', 'To define the observable behaviours and proficiency levels required for effective performance in a role', 'To pick an LMS colour scheme', 'To replace all job aids'], 1, 'Competency mapping defines required capabilities and observable proficiency levels for a role.'),
    tf('q-tna-cm-2', 'beginner', C, 'A good competency map should include 30 to 40 competencies per role so nothing is left out.', false, 'Bloated frameworks become unusable; 6–10 role-critical competencies are far more practical.'),
    mc('q-tna-cm-3', 'intermediate', C, 'Which behavioural indicator is most observable and usable?', ['"Demonstrates a positive, proactive mindset"', '"Identifies root cause of customer billing errors and documents resolution within 10 minutes"', '"Is a great team player"', '"Understands company culture"'], 1, 'Observable actions and measurable outputs let managers and learners assess gaps consistently.'),
    multi('q-tna-cm-4', 'intermediate', C, 'Which THREE sources should inform a role competency map?', ['Task analysis data', 'Interviews/observation of top performers', 'Manager calibration on real work samples', 'Random buzzwords from an unrelated industry'], [0, 1, 2], 'Task data, top-performer evidence and manager calibration ground competencies in reality.'),
    match('q-tna-cm-5', 'intermediate', C, 'Match the proficiency level to its typical description.', [['Developing', 'Needs guidance; handles routine tasks with support'], ['Proficient', 'Performs independently to standard on routine and tough cases'], ['Mastery', 'Handles complex exceptions and coaches others']], 'Three clear levels help distinguish onboarding needs from advanced development.'),
    fill('q-tna-cm-6', 'beginner', C, 'Competency indicators should describe ______ behaviours rather than vague personality traits.', ['observable'], 'Observable behaviours make assessment fair, specific and actionable.'),
    order('q-tna-cm-7', 'intermediate', C, 'Order the steps to build a role competency map.', ['Select the target role', 'Extract 6–10 core competencies from task data', 'Write observable indicators per proficiency level', 'Validate and calibrate with top performers and managers', 'Link competencies to gap assessments and learning paths'], 'Scope the role, group tasks into competencies, define levels, calibrate, then link to TNA/learning.'),
    dec('q-tna-cm-8', 'decision', 'advanced', C, 'Two team leads use your new competency rubric on the same recorded call: one scores the agent "Developing" and the other scores "Mastery".', 'What does this indicate?', ['The agent changed mid-call', 'The behavioural indicators are too vague and need sharper observable criteria and calibration', 'The rubric is too short', 'Observation never works'], 1, 'Large rater disagreement means the level descriptors lack clear observable anchors.'),
    tf('q-tna-cm-9', 'intermediate', C, 'Competency maps should be reviewed periodically as tools, products and regulations change.', true, 'Outdated competency maps misdirect hiring, coaching and training.'),
    dec('q-tna-cm-10', 'document-review', 'advanced', C, 'Draft competency for Account Managers: "Executive Presence — commands the room and inspires confidence."', 'How should you improve this?', ['Keep it as-is', 'Replace with observable behaviours such as "Leads QBRs with a 3-point business impact summary and handles C-suite objections with data"', 'Add 5 more synonyms for confidence', 'Remove executive communication entirely'], 1, 'Translating "executive presence" into concrete meeting and objection-handling behaviours makes it coachable and assessable.'),
  ],
  caseStudyReferences: ['cs-leadership-program', 'cs-technical-skills'],
  keyTakeaways: [
    'Keep role competency maps focused on 6–10 critical capabilities.',
    'Write observable behaviours at each proficiency level, not vague personality traits.',
    'Calibrate indicators with managers and top performers so ratings are consistent.',
  ],
  references: [
    { citation: 'Campion, M. A. et al. (2011). Doing competencies well: Best practices in competency modeling. Personnel Psychology, 64(1), 225–262.', kind: 'framework' },
    { citation: 'Dubois, D. D. & Rothwell, W. J. (2004). Competency-Based Human Resource Management. Davies-Black.', kind: 'book' },
  ],
};
