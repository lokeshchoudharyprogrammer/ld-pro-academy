import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const ksa: TopicInput = {
  id: 'id-ksa',
  pathId: 'p1-fundamentals',
  title: 'Knowledge, Skills and Attitudes',
  description: 'Separating what people need to know, do and believe, and choosing the right design strategy for each.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-learning-objectives'],
  learningObjectives: [
    'Define knowledge, skills and attitudes (KSA) and give job-based examples of each.',
    'Match each type to appropriate design strategies and assessment.',
    'Recognise when an apparent "attitude problem" is really a knowledge, skill or environment issue.',
  ],
  plainEnglish:
    'Most job performance needs three ingredients: knowing things (knowledge), being able to do things (skills) and being willing to do them (attitudes, including values and confidence). Each is taught and assessed differently. Treating them all as "information to present" is a common reason training fails.',
  sections: [
    {
      heading: 'The three domains',
      paragraphs: [
        'KSA maps loosely onto Bloom\'s three domains of learning: cognitive (knowledge and thinking), psychomotor (physical skills) and affective (feelings, values and attitudes). Krathwohl and colleagues (1964) described the affective domain; psychomotor taxonomies were developed by Simpson, Harrow and Dave in the 1970s.',
      ],
      table: [
        ['Type', 'Meaning', 'Job example', 'Typical strategy', 'Typical assessment'],
        ['Knowledge', 'Facts, concepts, rules the person must understand', 'Refund policy thresholds', 'Explanation, examples, job aids', 'Questions, case analysis'],
        ['Skill', 'Ability to perform a task or procedure', 'Process a refund; de-escalate a call', 'Demonstration, practice, coaching, feedback', 'Observation, simulation'],
        ['Attitude', 'Beliefs, values, confidence, willingness to act', 'Willingness to escalate a concern', 'Stories, role models, safe practice, discussion', 'Observation over time, scenarios, surveys'],
      ],
    },
    {
      heading: 'Designing for each',
      bullets: [
        'Knowledge: minimise what must be memorised; provide reference where possible.',
        'Skills: practice with feedback until fluent; fade support.',
        'Attitudes: seldom changed by telling. Use credible role models, experiences that show consequences, safe space to discuss and consistent management behaviour.',
      ],
      paragraphs: [],
      callout: { tone: 'tip', text: 'Before accepting "they have a bad attitude", ask whether they lack knowledge, lack skill, face a broken process or have been rewarded for the opposite behaviour.' },
    },
    {
      heading: 'Attitudes and the environment',
      paragraphs: [
        'Attitudes are influenced by norms, incentives and leaders. A course on speaking up cannot succeed if people who speak up are punished. Design the learning event and the environment together, and measure attitudes cautiously: self-reports are easily biased, so combine them with observed behaviour.',
      ],
    },
  ],
  steps: [
    { title: 'List what the job requires', detail: 'Tasks, decisions and the context.' },
    { title: 'Classify each element as K, S or A', detail: 'Ask: must they know it, do it or be willing to do it?' },
    { title: 'Check non-learning barriers', detail: 'Tools, process, incentives, management.' },
    { title: 'Choose strategies by type', detail: 'Explanation, practice, role models and experience.' },
    { title: 'Choose matching assessment', detail: 'Test knowledge, observe skills, track attitudes through behaviour.' },
    { title: 'Review with SMEs and managers', detail: 'Confirm that the classification matches the job.' },
  ],
  examples: [
    {
      title: 'Speaking-up in a hospital',
      body: 'Nurses knew the escalation rule (knowledge) and could use the SBAR script (skill) but junior staff rarely challenged senior doctors (attitude/environment). The programme added role-modelled scenarios with senior clinicians, a leader commitment to thank those who speak up and a visible no-blame review. Observed escalations by juniors rose after leaders changed their responses, not after the lecture.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Teaching skills through information only.', fix: 'Provide practice and feedback.' },
    { mistake: 'Trying to change attitudes by lecture.', fix: 'Use experiences, role models and environment change.' },
    { mistake: 'Calling every problem an attitude problem.', fix: 'Diagnose knowledge, skill, tools and incentives first.' },
  ],
  bestPractices: [
    'Create a KSA list for each objective during design.',
    'Prefer behavioural evidence to self-rated attitudes.',
    'Involve managers in reinforcing attitudes.',
  ],
  interviewQuestions: [
    { q: 'How do you design for attitudes?', a: 'I rarely try to change attitudes by telling. I use credible role models, realistic scenarios that show consequences, safe discussion and, importantly, changes to the environment such as leader behaviour and incentives, then I look for observed behaviour changes.' },
    { q: 'How do you tell a skill gap from an attitude problem?', a: 'I observe and ask: can they do it when supported or in a simulation? If yes, the barrier is probably environment or motivation; if no, it is a knowledge or skill gap. I also check incentives and tools.' },
  ],
  questions: [
    match('q-ksa-1', 'beginner', C, 'Match the example to the type.', [['Knowing the refund thresholds', 'Knowledge'], ['De-escalating an angry caller', 'Skill'], ['Willingness to escalate a concern', 'Attitude']], 'Types require different strategies.'),
    mc('q-ksa-2', 'beginner', C, 'Which strategy best builds a skill?', ['A lecture', 'Practice with feedback', 'A reading list', 'A poster'], 1, 'Skills develop through practice and feedback.'),
    tf('q-ksa-3', 'beginner', C, 'Attitudes are usually changed effectively by presenting information.', false, 'Experiences, role models and environment matter more.'),
    mc('q-ksa-4', 'intermediate', C, 'Which assessment best fits a psychomotor skill?', ['Multiple-choice quiz', 'Observation of performance', 'A survey', 'An essay'], 1, 'Skills need to be observed in action.'),
    multi('q-ksa-5', 'intermediate', C, 'Which TWO should you check before labelling a problem an attitude problem?', ['Skill and knowledge gaps', 'Incentives and process barriers', 'The learner\'s age', 'The font used'], [0, 1], 'Rule out other causes first.'),
    fill('q-ksa-6', 'beginner', C, 'Bloom\'s three domains are cognitive, psychomotor and ______.', ['affective'], 'The affective domain covers feelings, values and attitudes.'),
    mc('q-ksa-7', 'intermediate', C, 'A course on speaking up fails because people who speak up are punished. The root issue is…', ['Insufficient content', 'The environment contradicts the desired attitude', 'Poor slides', 'Lack of knowledge'], 1, 'Environment and norms drive attitudes.'),
    order('q-ksa-8', 'intermediate', C, 'Order the KSA design process.', ['List job requirements', 'Classify as K, S or A', 'Check non-learning barriers', 'Choose strategies', 'Choose assessment'], 'Classify before choosing strategies.'),
    dec('q-ksa-9', 'decision', 'advanced', C, 'A manager says "my team has a bad attitude to safety". What do you do first?', 'Choose the best answer.', ['Schedule an attitude course', 'Observe behaviour and check knowledge, skills, incentives and tools', 'Discipline the team', 'Do nothing'], 1, 'Diagnose before labelling.'),
    tf('q-ksa-10', 'advanced', C, 'Self-reported attitude surveys are the most reliable measure of attitude change on their own.', false, 'They are prone to bias; combine with behavioural evidence.'),
    dec('q-ksa-11', 'case', 'advanced', C, 'New starters know the policy and can use the tool but avoid asking questions. Which is most likely?', 'Choose the best answer.', ['Knowledge gap', 'An attitude or climate issue such as fear of looking incompetent', 'Skill gap', 'Tool failure'], 1, 'This points to psychological safety and climate.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Classify requirements as knowledge, skill or attitude and design accordingly.',
    'Skills need practice and feedback; attitudes need experience, role models and supportive environments.',
    'Diagnose before calling something an attitude problem.',
  ],
  references: [
    { citation: 'Krathwohl, D., Bloom, B. & Masia, B. (1964). Taxonomy of Educational Objectives: Affective Domain.', kind: 'framework' },
    { citation: 'Anderson, L. & Krathwohl, D. (2001). A Taxonomy for Learning, Teaching, and Assessing.', kind: 'framework' },
  ],
};
