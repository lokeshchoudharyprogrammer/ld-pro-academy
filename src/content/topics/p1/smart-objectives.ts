import type { TopicInput } from '../types';

export const smartObjectives: TopicInput = {
  id: 'id-smart-objectives',
  pathId: 'p1-fundamentals',
  title: 'SMART Learning Objectives',
  description: 'Write objectives that describe observable on-the-job performance, using SMART and Mager\'s condition–behaviour–criterion structure.',
  difficulty: 'beginner',
  competency: 'instructional-design',
  estimatedMinutes: 25,
  prerequisites: ['id-blooms'],
  learningObjectives: [
    'Write performance objectives with a condition, observable behaviour and criterion.',
    'Evaluate objectives against SMART criteria.',
    'Distinguish learning objectives from business goals and course descriptions.',
  ],
  plainEnglish:
    'A learning objective says exactly what someone will be able to do after the learning, in what situation, and how well. "Understand customer service" is a wish. "Given an angry customer on the phone, resolve the complaint using the four-step model without escalation in at least 4 of 5 practice calls" is an objective.',
  sections: [
    {
      heading: 'Mager\'s three-part objective (established framework)',
      paragraphs: ['Robert Mager\'s Preparing Instructional Objectives defines a performance objective with three parts:'],
      table: [
        ['Part', 'Question it answers', 'Example'],
        ['Condition', 'In what situation / with what tools?', 'Given a customer\'s billing history in the CRM…'],
        ['Behaviour (performance)', 'What will the learner do? (observable verb)', '…explain each line of the bill…'],
        ['Criterion', 'How well?', '…with no inaccuracies, in under 3 minutes.'],
      ],
    },
    {
      heading: 'SMART (widely used practitioner framework)',
      paragraphs: [
        'SMART originated in management goal-setting (Doran, 1981) and is widely applied to learning objectives: Specific, Measurable, Achievable, Relevant, Time-bound. For learning objectives, "time-bound" may mean "by the end of the programme" or "within 30 days on the job".',
      ],
      bullets: [
        'Specific — one clear performance, not a topic.',
        'Measurable — you can observe or test it.',
        'Achievable — realistic given time and prior knowledge.',
        'Relevant — tied to the job and business goal.',
        'Time-bound — when the performance is expected.',
      ],
    },
    {
      heading: 'Business goal vs learning objective vs topic',
      paragraphs: [
        'These are often confused. A business goal is organisational ("Reduce refund errors by 40% in 6 months"). A learning objective is individual and observable ("Given a refund request, apply the correct refund rule"). A topic is just content ("Refund policy"). Stakeholders usually speak in topics; your job is to translate topics into objectives that serve the goal.',
      ],
      callout: { tone: 'tip', text: 'Learner-facing objectives can be written more conversationally ("By the end you\'ll be able to…"). Keep the precise version in the design document.' },
    },
  ],
  steps: [
    { title: 'Start from the business goal', detail: 'Which result must change?' },
    { title: 'Identify the critical on-the-job actions', detail: 'What do people need to do differently?' },
    { title: 'Choose an observable verb', detail: 'At the right Bloom level.' },
    { title: 'Add the condition', detail: 'Tools, information or situation the performer faces.' },
    { title: 'Add the criterion', detail: 'Accuracy, time, quality standard.' },
    { title: 'Check SMART and alignment', detail: 'Can you design practice and assessment that test exactly this?' },
  ],
  examples: [
    { title: 'Rewriting weak objectives', body: 'Weak: "Learn about the new expense system." Strong: "Given a set of receipts, submit an expense claim in the new system with correct cost codes and no rejected items." Weak: "Be aware of phishing." Strong: "Given 10 emails, identify the phishing attempts and report them using the Report button, with at least 9 correct."' },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Objectives that describe the course ("This module covers…").', fix: 'Describe what the learner will do.' },
    { mistake: 'Unmeasurable verbs (understand, appreciate, know).', fix: 'Use observable verbs.' },
    { mistake: 'Too many objectives for a short module.', fix: 'Focus on the 3–5 performances that drive the business goal.' },
  ],
  bestPractices: [
    'Write objectives before content.',
    'Make the criterion realistic — mirror the job standard.',
    'Review objectives with the stakeholder: "If people can do these, will your problem improve?"',
  ],
  interviewQuestions: [
    { q: 'What makes a good learning objective?', a: 'It describes an observable performance, in a realistic condition, with a clear criterion — and it is tied to the business goal. I use Mager\'s structure and check it against SMART.' },
    { q: 'A stakeholder gives you a list of topics. How do you turn it into objectives?', a: 'I ask what people should do differently on the job and how we will know. Then I translate each relevant topic into a performance with conditions and criteria, and drop topics that don\'t support a performance.' },
  ],
  assignmentId: 'asg-idd',
  questions: [
    { id: 'q-so-1', type: 'single', difficulty: 'beginner', competency: 'instructional-design', stem: 'Which is a well-formed performance objective?', options: [{ id: 'a', text: 'Understand the complaints procedure' }, { id: 'b', text: 'This module covers complaint handling' }, { id: 'c', text: 'Given a written customer complaint, draft a response that follows the 4-step model with no policy errors' }, { id: 'd', text: 'Appreciate the importance of complaints' }], answer: 'c', explanation: 'It has a condition, an observable behaviour and a criterion.' },
    { id: 'q-so-2', type: 'matching', difficulty: 'beginner', competency: 'instructional-design', stem: 'Match each part of this objective to Mager\'s components: "Given a patient chart, calculate the correct dosage with 100% accuracy."', pairs: [{ id: 'a', left: 'Given a patient chart', right: 'Condition' }, { id: 'b', left: 'Calculate the correct dosage', right: 'Behaviour' }, { id: 'c', left: 'With 100% accuracy', right: 'Criterion' }], explanation: 'Condition, behaviour, criterion.' },
    { id: 'q-so-3', type: 'fill', difficulty: 'beginner', competency: 'instructional-design', stem: 'In SMART, the "M" stands for ______.', accepted: ['Measurable'], explanation: 'Specific, Measurable, Achievable, Relevant, Time-bound.' },
    { id: 'q-so-4', type: 'single', difficulty: 'intermediate', competency: 'instructional-design', stem: '"Reduce refund errors by 40% within six months" is best described as a…', options: [{ id: 'a', text: 'Learning objective' }, { id: 'b', text: 'Business goal' }, { id: 'c', text: 'Topic' }, { id: 'd', text: 'Assessment item' }], answer: 'b', explanation: 'It is an organisational outcome. Learning objectives describe individual performance that contributes to it.' },
    { id: 'q-so-5', type: 'truefalse', difficulty: 'beginner', competency: 'instructional-design', stem: 'Every objective should be written before the content is developed.', answer: true, explanation: 'Objectives drive practice, assessment and content selection.' },
    { id: 'q-so-6', type: 'document-review', difficulty: 'intermediate', competency: 'instructional-design', context: 'Draft objective: "Sales reps will know all 14 product features."', stem: 'Which revision best fixes it?', options: [{ id: 'a', text: 'Sales reps will deeply know all 14 features' }, { id: 'b', text: 'Given a customer\'s stated needs, sales reps will recommend the two most relevant features and explain their benefit in the customer\'s terms' }, { id: 'c', text: 'Sales reps will understand product features' }, { id: 'd', text: 'Sales reps will complete the product module' }], answer: 'b', explanation: 'It replaces recall of everything with the job performance: matching features to needs.' },
    { id: 'q-so-7', type: 'multi', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Which THREE verbs are observable and measurable?', options: [{ id: 'a', text: 'Calculate' }, { id: 'b', text: 'Appreciate' }, { id: 'c', text: 'Prioritise' }, { id: 'd', text: 'Be familiar with' }, { id: 'e', text: 'Demonstrate' }], answers: ['a', 'c', 'e'], explanation: 'Calculate, prioritise and demonstrate can be observed.' },
    { id: 'q-so-8', type: 'scenario', difficulty: 'advanced', competency: 'instructional-design', context: 'A stakeholder insists: "The objective is that everyone completes the course by March."', stem: 'What is the best response?', options: [{ id: 'a', text: 'Accept it — completion is measurable' }, { id: 'b', text: 'Agree completion is a delivery milestone, then ask what people should do differently afterwards and how that will show in results' }, { id: 'c', text: 'Refuse to proceed' }, { id: 'd', text: 'Add "and enjoy it"' }], answer: 'b', explanation: 'Completion is a project milestone, not a learning objective. Reframe towards performance.' },
    { id: 'q-so-9', type: 'single', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Who wrote "Preparing Instructional Objectives"?', options: [{ id: 'a', text: 'Robert Mager' }, { id: 'b', text: 'Cathy Moore' }, { id: 'c', text: 'Jack Phillips' }, { id: 'd', text: 'Michael Allen' }], answer: 'a', explanation: 'Robert Mager\'s book established the three-part objective.' },
    { id: 'q-so-10', type: 'truefalse', difficulty: 'intermediate', competency: 'instructional-design', stem: 'A 20-minute module should normally have 10 or more objectives to be thorough.', answer: false, explanation: 'Focus on the few performances that matter; too many objectives dilute practice.' },
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Objectives describe observable performance: condition, behaviour, criterion.',
    'SMART is a useful quality check for objectives and goals.',
    'Translate stakeholder topics into performances that serve the business goal.',
  ],
  references: [
    { citation: 'Mager, R. (1997). Preparing Instructional Objectives (3rd ed.).', kind: 'book' },
    { citation: 'Doran, G. (1981). There\'s a S.M.A.R.T. way to write management\'s goals and objectives. Management Review.', kind: 'framework' },
  ],
};
