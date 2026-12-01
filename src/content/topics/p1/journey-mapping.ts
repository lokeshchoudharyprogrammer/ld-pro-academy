import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const journeyMapping: TopicInput = {
  id: 'id-journey-mapping',
  pathId: 'p1-fundamentals',
  title: 'Learner Journey Mapping',
  description: 'Mapping the whole path from need to sustained performance so support exists before, between and after formal learning.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-personas'],
  learningObjectives: [
    'Describe what a learner journey map shows and why it is useful.',
    'Build a map with stages, touchpoints, actions, emotions and barriers.',
    'Use the map to find moments that matter and design interventions for them.',
  ],
  plainEnglish:
    'A learner journey map follows a persona through the whole experience of getting better at something: noticing a need, learning, trying it at work, hitting problems and sustaining the new habit. It shows where people get stuck or give up, which is often outside the formal course.',
  sections: [
    {
      heading: 'Origins and purpose',
      paragraphs: [
        'Journey mapping comes from service design and customer experience practice. Applied to learning, it shifts attention from a single event to the sequence of experiences that lead to changed performance. It is especially useful for onboarding, product adoption and behaviour-change programmes.',
      ],
    },
    {
      heading: 'Anatomy of a map',
      table: [
        ['Layer', 'Contents', 'Example (new agent)'],
        ['Stages', 'Phases of the journey', 'Pre-start, week 1, weeks 2 to 4, month 2 and beyond'],
        ['Actions', 'What the learner does', 'Shadows calls, handles first live call'],
        ['Touchpoints', 'Where they interact with learning and support', 'Classroom, buddy, knowledge base, team leader'],
        ['Thoughts and emotions', 'How they feel; confidence curve', 'Anxious before first live call'],
        ['Barriers and pain points', 'What goes wrong', 'Knowledge base search takes minutes'],
        ['Opportunities', 'Ideas to improve', 'Quick-reference card; buddy check at day 3'],
      ],
    },
    {
      heading: 'Building a map',
      bullets: [
        'Start with one persona and one goal, such as "handle billing calls independently".',
        'Use interviews and observation to capture the real journey, not the intended one.',
        'Plot emotion or confidence across the stages to reveal low points.',
        'Mark moments that matter: points where success or failure is decided.',
        'Workshop with learners, managers and support staff to validate and prioritise.',
      ],
      paragraphs: [],
      callout: { tone: 'tip', text: 'Focus on two or three moments that matter rather than fixing everything. The low points in confidence are usually the best candidates.' },
    },
    {
      heading: 'Designing from the map',
      paragraphs: [
        'Match interventions to moments: a job aid for the first live call, a manager check-in at the end of week two, a peer forum after launch. The map also helps explain to stakeholders why a course alone will not change performance and who else needs to act.',
      ],
    },
  ],
  steps: [
    { title: 'Choose persona and goal', detail: 'One group, one performance goal.' },
    { title: 'Gather journey evidence', detail: 'Interviews, observation, data.' },
    { title: 'Draft the map', detail: 'Stages, actions, touchpoints, emotions, barriers.' },
    { title: 'Identify moments that matter', detail: 'Low points and decision points.' },
    { title: 'Generate and prioritise interventions', detail: 'Include non-training fixes.' },
    { title: 'Validate and iterate', detail: 'Test with learners and update after pilot.' },
  ],
  examples: [
    {
      title: 'New-hire journey',
      body: 'Mapping the first 90 days for warehouse starters showed the lowest confidence at day 3 (first solo shift) and week 6 (first peak). The team added a day-3 buddy check and a peak-readiness huddle, and 90-day attrition at the pilot depot fell from 38% to 24%. The formal induction course itself did not change.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Mapping the intended journey instead of the real one.', fix: 'Use observation and interviews.' },
    { mistake: 'Creating a beautiful poster and doing nothing.', fix: 'Prioritise moments that matter and assign owners.' },
    { mistake: 'Mapping only the formal course.', fix: 'Include work context, managers and support.' },
  ],
  bestPractices: [
    'Co-create with learners and managers.',
    'Plot confidence across time.',
    'Assign an owner to each improvement.',
  ],
  interviewQuestions: [
    { q: 'What is a learner journey map and when do you use one?', a: 'A visual of a persona\'s experience from need to sustained performance, showing stages, touchpoints, emotions and barriers. I use it for onboarding, product adoption or behaviour change, where support outside the formal course determines success.' },
    { q: 'How do you make a journey map actionable?', a: 'I identify two or three moments that matter, usually confidence low points, propose interventions with owners, including non-training fixes, and test them in a pilot.' },
  ],
  questions: [
    mc('q-jm-1', 'beginner', C, 'A learner journey map mainly shows…', ['The course outline', 'The learner\'s whole path from need to sustained performance', 'A budget', 'A schedule of classes'], 1, 'It covers experiences before, during and after formal learning.'),
    match('q-jm-2', 'intermediate', C, 'Match the layer to an example.', [['Touchpoints', 'Buddy, knowledge base, classroom'], ['Barriers', 'Knowledge base search takes minutes'], ['Emotions', 'Anxious before first live call'], ['Opportunities', 'Day-3 buddy check']], 'Each layer informs the design.'),
    tf('q-jm-3', 'beginner', C, 'A journey map should be based on the intended journey designed by L&D.', false, 'Map the real journey from evidence.'),
    mc('q-jm-4', 'intermediate', C, 'What is a "moment that matters"?', ['The end of a course', 'A point where success or failure is largely decided', 'A break', 'A survey item'], 1, 'These are the high-leverage points to design for.'),
    multi('q-jm-5', 'intermediate', C, 'Which TWO are good sources for building a map?', ['Learner interviews', 'Observation of work', 'Assumptions alone', 'Course slides'], [0, 1], 'Interviews and observation capture the real journey.'),
    fill('q-jm-6', 'intermediate', C, 'Journey mapping comes from ______ design and customer-experience practice.', ['service'], 'It originates from service design practice.'),
    order('q-jm-7', 'intermediate', C, 'Order the mapping process.', ['Choose persona and goal', 'Gather evidence', 'Draft the map', 'Find moments that matter', 'Prioritise interventions'], 'Evidence precedes drafting.'),
    dec('q-jm-8', 'decision', 'advanced', C, 'The map shows the lowest confidence is on day 3, after the course ends. What do you add?', 'Choose the best answer.', ['A longer course', 'A day-3 buddy check and quick-reference card', 'A quiz', 'Nothing'], 1, 'Support the moment that matters.'),
    mc('q-jm-9', 'advanced', C, 'Why can a journey map help with sceptical sponsors?', ['It is colourful', 'It shows why a course alone will not change performance', 'It reduces cost', 'It removes risk'], 1, 'It makes the wider system visible.'),
    tf('q-jm-10', 'intermediate', C, 'Plotting confidence across the journey can reveal low points to target.', true, 'Low points are good candidates for intervention.'),
    dec('q-jm-11', 'case', 'advanced', C, 'After the workshop the team has 40 improvement ideas.', 'What should you do?', ['Do all 40', 'Prioritise two or three moments that matter and assign owners', 'Drop them all', 'Print them'], 1, 'Focus produces results.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Journey maps show the whole path, including outside the formal course.',
    'Use evidence and focus on moments that matter.',
    'Include non-training fixes and owners.',
  ],
  references: [
    { citation: 'Stickdorn, M. et al. (2018). This is Service Design Doing. O\'Reilly.', kind: 'book' },
    { citation: 'Kalbach, J. (2020). Mapping Experiences (2nd ed.). O\'Reilly.', kind: 'book' },
  ],
};
