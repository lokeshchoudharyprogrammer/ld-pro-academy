import type { TopicInput } from '../types';

export const adultLearning: TopicInput = {
  id: 'id-adult-learning',
  pathId: 'p1-fundamentals',
  title: 'Adult Learning Principles',
  description: 'How adults learn differently from children — Knowles\' andragogy — and what it means for corporate learning design.',
  difficulty: 'beginner',
  competency: 'instructional-design',
  estimatedMinutes: 20,
  prerequisites: ['id-what-is-id'],
  learningObjectives: [
    'Describe Knowles\' six assumptions of adult learners.',
    'Contrast andragogy with pedagogy.',
    'Apply adult learning principles to redesign a lecture-based session.',
  ],
  plainEnglish:
    'Adults learn best when they understand why something matters, when it helps with a real problem they have now, when they are treated as capable people who can direct themselves, and when their experience is respected. If training feels like school — sit, listen, memorise — adults switch off.',
  sections: [
    {
      heading: 'Andragogy: Knowles\' assumptions (established framework)',
      paragraphs: [
        'Malcolm Knowles popularised the term andragogy ("leading adults") in the 1970s to describe how adult learners differ from children. His model is a set of assumptions, not a proven scientific law, but it is widely used as a practical design guide.',
      ],
      table: [
        ['Assumption', 'What it means', 'Design implication'],
        ['Need to know', 'Adults want to know why they should learn something', 'Open with the business reason and the cost of getting it wrong'],
        ['Self-concept', 'Adults see themselves as responsible and self-directing', 'Give choices, let them skip what they already know'],
        ['Experience', 'Adults bring rich experience — a resource and a bias', 'Use their stories, ask them to compare with past practice'],
        ['Readiness', 'Adults learn what helps them deal with real situations now', 'Time the learning close to when it will be used'],
        ['Orientation', 'Adults are problem-centred, not subject-centred', 'Organise around tasks and problems, not topics'],
        ['Motivation', 'Internal motivators (growth, quality of work) matter most', 'Show how it makes their work easier or better'],
      ],
    },
    {
      heading: 'Pedagogy vs andragogy',
      paragraphs: [
        'Pedagogy traditionally places the teacher in control: the teacher decides what, when and how to learn, and learners depend on the teacher. Andragogy shifts control towards the learner. In practice it is a spectrum. A brand-new employee learning a completely unfamiliar safety procedure may need a structured, teacher-directed approach first; an experienced manager learning to coach benefits from a self-directed, experience-based approach.',
      ],
      callout: { tone: 'warning', text: 'Do not over-apply andragogy. Novices in a new domain often need more structure and worked examples, regardless of age. Match the level of direction to prior knowledge.' },
    },
    {
      heading: 'Why it matters in corporate learning',
      paragraphs: [
        'Employees are busy and measured on their day job. Training that ignores adult learning principles is perceived as a waste of time, gets low engagement and — more importantly — does not transfer to the job. Designs that start from real problems and use learners\' experience produce more application.',
      ],
      bullets: [
        'Problem-centred designs make the link to the job obvious, which improves transfer.',
        'Respecting experience reduces resistance from seasoned employees.',
        'Choice and relevance increase voluntary engagement with optional learning.',
      ],
    },
  ],
  steps: [
    { title: 'Lead with "why"', detail: 'State the business problem and what goes wrong today in the first two minutes.' },
    { title: 'Organise around real tasks', detail: 'Structure content by the problems learners face, not by chapters of a policy.' },
    { title: 'Activate experience', detail: 'Ask learners how they handle the situation today before showing a better approach.' },
    { title: 'Offer control', detail: 'Provide pre-tests that let experienced people skip, and optional deep-dives.' },
    { title: 'Practise on realistic problems', detail: 'Use cases from their own work context and let them apply immediately.' },
  ],
  examples: [
    {
      title: 'Redesigning a data-privacy briefing',
      body: 'Original: a 60-minute lecture on GDPR (General Data Protection Regulation) articles. Redesign: start with a real breach at a competitor and its fine; learners sort 12 everyday situations from their own department into "OK / ask / never"; experienced staff share where they have been unsure; a one-page decision guide replaces the article-by-article walkthrough. Same time, far more relevant.',
    },
  ],
  templateIds: [],
  mistakes: [
    { mistake: 'Starting with definitions and history.', fix: 'Start with a problem learners recognise from their own work.' },
    { mistake: 'Forcing experts through basic content.', fix: 'Use a diagnostic pre-test or test-out option.' },
    { mistake: 'Assuming adults never need structure.', fix: 'Give novices worked examples and clear guidance before open problems.' },
  ],
  bestPractices: [
    'Explain the "why" in business and personal terms.',
    'Use the learners\' own scenarios and language.',
    'Let learners choose paths where competence differs.',
    'Schedule learning close to the moment of need.',
  ],
  interviewQuestions: [
    { q: 'How do adult learning principles influence your designs?', a: 'I start from the learner\'s real problems and the reason the learning matters, use their experience in activities, give them choice where their competence varies, and focus on immediate application. I also adjust structure for novices, because andragogy is a guide, not a rule.' },
    { q: 'An experienced team resists a mandatory course. What do you do?', a: 'Acknowledge their experience, offer a test-out or diagnostic, involve respected team members as co-designers or examples, and reframe the course around the problems they still find hard.' },
  ],
  assignmentId: undefined,
  questions: [
    { id: 'q-al-1', type: 'single', difficulty: 'beginner', competency: 'instructional-design', stem: 'Who popularised the term andragogy in the context of adult education?', options: [{ id: 'a', text: 'Benjamin Bloom' }, { id: 'b', text: 'Malcolm Knowles' }, { id: 'c', text: 'Donald Kirkpatrick' }, { id: 'd', text: 'Robert Gagné' }], answer: 'b', explanation: 'Malcolm Knowles popularised andragogy in the 1970s. Bloom is known for the taxonomy, Kirkpatrick for evaluation and Gagné for the nine events of instruction.' },
    { id: 'q-al-2', type: 'matching', difficulty: 'beginner', competency: 'instructional-design', stem: 'Match each andragogy assumption to its design implication.', pairs: [{ id: 'a', left: 'Need to know', right: 'Explain why it matters first' }, { id: 'b', left: 'Experience', right: 'Use learners\' stories as a resource' }, { id: 'c', left: 'Orientation to learning', right: 'Organise around real problems' }, { id: 'd', left: 'Self-concept', right: 'Give learners choice and control' }], explanation: 'Each assumption translates into a concrete design decision.' },
    { id: 'q-al-3', type: 'truefalse', difficulty: 'beginner', competency: 'instructional-design', stem: 'According to andragogy, adults are primarily subject-centred rather than problem-centred.', answer: false, explanation: 'Adults are described as problem-centred — they want learning that helps them solve real problems.' },
    { id: 'q-al-4', type: 'scenario', difficulty: 'intermediate', competency: 'instructional-design', context: 'You are designing training for warehouse supervisors with 10+ years of experience on a new scheduling system.', stem: 'Which opening best applies adult learning principles?', options: [{ id: 'a', text: 'A 20-minute overview of the system architecture' }, { id: 'b', text: 'Ask supervisors which scheduling headaches cost them most today, then show how the system handles two of them' }, { id: 'c', text: 'A history of why the company chose this vendor' }, { id: 'd', text: 'A pre-reading pack of the full user manual' }], answer: 'b', explanation: 'Starting from their real problems uses experience, readiness and problem orientation together.' },
    { id: 'q-al-5', type: 'multi', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Which THREE design choices reflect andragogy?', options: [{ id: 'a', text: 'A test-out option for experienced staff' }, { id: 'b', text: 'Activities using situations from the learners\' own jobs' }, { id: 'c', text: 'Mandatory reading of all background theory first' }, { id: 'd', text: 'Explaining the business consequence of the problem upfront' }, { id: 'e', text: 'Strict, identical paths for every learner' }], answers: ['a', 'b', 'd'], explanation: 'Test-out (self-concept), real situations (experience/orientation) and the "why" (need to know) reflect andragogy.' },
    { id: 'q-al-6', type: 'single', difficulty: 'intermediate', competency: 'instructional-design', stem: 'When is a more structured, teacher-directed (pedagogical) approach appropriate for adults?', options: [{ id: 'a', text: 'Never — adults always prefer self-direction' }, { id: 'b', text: 'When learners are complete novices in an unfamiliar, high-risk domain' }, { id: 'c', text: 'When learners are senior leaders' }, { id: 'd', text: 'When the course is online' }], answer: 'b', explanation: 'Novices benefit from structure and worked examples regardless of age. Andragogy and pedagogy are a spectrum.' },
    { id: 'q-al-7', type: 'fill', difficulty: 'beginner', competency: 'instructional-design', stem: 'Andragogy literally means "leading ______".', accepted: ['adults', 'men', 'man'], explanation: 'From the Greek "andr-" (man/adult) and "agogos" (leading).' },
    { id: 'q-al-8', type: 'decision', difficulty: 'advanced', competency: 'instructional-design', context: 'A mandatory annual compliance course gets 2.1/5 ratings. Comments: "same as last year", "I know this already".', stem: 'What is the best redesign?', options: [{ id: 'a', text: 'Add gamification badges' }, { id: 'b', text: 'Add a scenario-based diagnostic: people who handle 8 realistic cases correctly test out; others get targeted practice on the cases they missed' }, { id: 'c', text: 'Make the course shorter by removing all scenarios' }, { id: 'd', text: 'Send stronger reminders from leadership' }], answer: 'b', explanation: 'A test-out respects experience and self-concept, while targeted practice focuses time where it is needed.' },
    { id: 'q-al-9', type: 'truefalse', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Learners\' prior experience can be both a resource and a source of bias or resistance.', answer: true, explanation: 'Experience enriches learning but can also make people resistant to new approaches — designs should surface and work with it.' },
    { id: 'q-al-10', type: 'ordering', difficulty: 'intermediate', competency: 'instructional-design', stem: 'Order a problem-centred session for experienced learners.', items: [{ id: '1', text: 'Present a real problem and its business impact' }, { id: '2', text: 'Ask learners how they handle it today' }, { id: '3', text: 'Introduce a better approach' }, { id: '4', text: 'Practise on realistic cases' }, { id: '5', text: 'Plan how to apply it next week' }], explanation: 'Why → experience → new approach → practice → application plan.' },
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Adults need to know why, want relevance to real problems, and bring experience.',
    'Andragogy is a practical guide, not a strict rule — novices still need structure.',
    'Organise learning around tasks and problems, not subject chapters.',
  ],
  references: [
    { citation: 'Knowles, M., Holton, E. & Swanson, R. The Adult Learner (8th ed.). Routledge.', kind: 'book' },
    { citation: 'Test-out diagnostics and the "structure for novices" adjustment are this academy\'s practitioner recommendations.', kind: 'recommendation' },
  ],
};
