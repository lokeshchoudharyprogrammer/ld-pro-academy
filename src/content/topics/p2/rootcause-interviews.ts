import type { TopicInput } from '../types';

export const rootCause: TopicInput = {
  id: 'tna-root-cause',
  pathId: 'p2-tna',
  title: 'Root Cause Analysis',
  description: 'Use 5 Whys, fishbone diagrams and Gilbert\'s Behavior Engineering Model to find why performance falls short — and which causes training can fix.',
  difficulty: 'intermediate',
  competency: 'tna',
  estimatedMinutes: 25,
  prerequisites: ['tna-performance-gap'],
  learningObjectives: [
    'Apply 5 Whys and a fishbone diagram to a performance problem.',
    'Classify causes using Gilbert\'s Behavior Engineering Model.',
    'Match each cause to an appropriate intervention and owner.',
  ],
  plainEnglish:
    'Root cause analysis means asking "why?" until you reach something you can actually fix. Most performance problems have several causes, and most of them are about the work environment — information, tools, incentives — rather than the person.',
  sections: [
    {
      heading: '5 Whys and fishbone (established quality tools)',
      paragraphs: [
        '5 Whys (from Toyota\'s production system) repeatedly asks why a problem occurs until an actionable cause emerges. It is quick but can follow a single path, so use it alongside other tools.',
        'The fishbone (Ishikawa) diagram groups possible causes into categories — often People, Process, Tools, Environment, Management, Measures — so the team considers all of them before settling on one.',
      ],
    },
    {
      heading: 'Gilbert\'s Behavior Engineering Model (established framework)',
      paragraphs: ['Thomas Gilbert proposed six categories of factors that drive performance. The top row is the environment; the bottom row is the individual. Gilbert argued that environmental factors are usually the biggest and cheapest levers.'],
      table: [
        ['', 'Information', 'Instrumentation', 'Motivation'],
        ['Environment', 'Data, expectations, feedback', 'Tools, resources, processes', 'Incentives, consequences'],
        ['Individual', 'Knowledge & skills', 'Capacity (selection, fit)', 'Motives'],
      ],
      callout: { tone: 'framework', text: 'Only the "Knowledge & skills" cell is directly addressed by training. Check the environment row first.' },
    },
    {
      heading: 'From causes to interventions',
      paragraphs: [
        'Each confirmed cause needs a matched intervention with an owner: an outdated knowledge base needs a content owner, an incentive conflict needs a metrics change from leadership, a skill gap needs practice. Presenting this map is often more valuable to leaders than any course.',
      ],
    },
  ],
  steps: [
    { title: 'State the gap precisely', detail: 'Use the gap statement.' },
    { title: 'Brainstorm causes by category', detail: 'Fishbone with stakeholders and performers.' },
    { title: 'Drill down with 5 Whys', detail: 'For the most likely branches.' },
    { title: 'Validate with evidence', detail: 'Observation and data, not opinion.' },
    { title: 'Classify with Gilbert\'s BEM', detail: 'Environment vs individual.' },
    { title: 'Match interventions and owners', detail: 'One per cause.' },
  ],
  examples: [
    { title: 'Late invoice approvals', body: 'Why are invoices late? Managers approve late. Why? They don\'t see the notifications. Why? Notifications go to a shared inbox. Why? The system was set up that way during migration. Root cause: a configuration issue (Environment / Instrumentation). Fix: route notifications to individuals. Training managers on "the importance of timely approvals" would have achieved nothing.' },
  ],
  templateIds: ['tpl-root-cause'],
  mistakes: [
    { mistake: 'Stopping at the first plausible cause.', fix: 'Use a fishbone to consider all categories.' },
    { mistake: 'Blaming individuals by default.', fix: 'Check the environment row of Gilbert\'s model first.' },
    { mistake: 'Accepting causes without evidence.', fix: 'Validate with observation or data.' },
  ],
  bestPractices: ['Run root-cause sessions with performers, not just managers.', 'Record the evidence behind each cause.', 'Name an owner for every non-training cause.'],
  interviewQuestions: [
    { q: 'How do you find the root cause of a performance problem?', a: 'I combine a fishbone to cover all categories with 5 Whys on the likely branches, validate with observation and data, and classify causes using Gilbert\'s Behavior Engineering Model so environmental causes are not mistaken for skill gaps.' },
    { q: 'What would you do if most causes are non-training?', a: 'Report them clearly with owners and evidence, offer to support the change, and limit training to the genuine knowledge or skill gaps.' },
  ],
  questions: [
    { id: 'q-rc-1', type: 'single', difficulty: 'beginner', competency: 'tna', stem: 'Which tool groups possible causes into categories such as People, Process and Tools?', options: [{ id: 'a', text: 'Gantt chart' }, { id: 'b', text: 'Fishbone (Ishikawa) diagram' }, { id: 'c', text: 'RACI matrix' }, { id: 'd', text: 'Kirkpatrick model' }], answer: 'b', explanation: 'The fishbone diagram organises causes into categories.' },
    { id: 'q-rc-2', type: 'single', difficulty: 'intermediate', competency: 'tna', stem: 'In Gilbert\'s Behavior Engineering Model, which cell does training directly address?', options: [{ id: 'a', text: 'Environmental incentives' }, { id: 'b', text: 'Individual knowledge & skills' }, { id: 'c', text: 'Environmental instrumentation' }, { id: 'd', text: 'Individual capacity' }], answer: 'b', explanation: 'Training targets knowledge and skills; the other cells need different interventions.' },
    { id: 'q-rc-3', type: 'truefalse', difficulty: 'beginner', competency: 'tna', stem: 'Gilbert argued that environmental factors are often the largest and cheapest levers for improving performance.', answer: true, explanation: 'He recommended addressing the environment before the individual.' },
    { id: 'q-rc-4', type: 'matching', difficulty: 'intermediate', competency: 'tna', stem: 'Match each cause to the best intervention.', pairs: [{ id: 'a', left: 'Outdated knowledge base', right: 'Assign a content owner and update articles' }, { id: 'b', left: 'Metric rewards speed over quality', right: 'Change the performance metric' }, { id: 'c', left: 'New hires never practised a procedure', right: 'Practice with feedback' }, { id: 'd', left: 'Unclear quality standard', right: 'Publish standards and give feedback' }], explanation: 'Each cause needs its own intervention.' },
    { id: 'q-rc-5', type: 'scenario', difficulty: 'intermediate', context: 'Nurses document vital signs late. Observation: the only two computers on the ward are often in use; nurses write on paper and enter data at the end of shift.', competency: 'tna', stem: 'Root cause category?', options: [{ id: 'a', text: 'Knowledge' }, { id: 'b', text: 'Environment — instrumentation (resources)' }, { id: 'c', text: 'Motives' }, { id: 'd', text: 'Capacity' }], answer: 'b', explanation: 'Lack of devices is an environmental resource issue.' },
    { id: 'q-rc-6', type: 'ordering', difficulty: 'intermediate', competency: 'tna', stem: 'Order the root cause process.', items: [{ id: '1', text: 'State the gap' }, { id: '2', text: 'Brainstorm causes by category' }, { id: '3', text: 'Drill down with 5 Whys' }, { id: '4', text: 'Validate with evidence' }, { id: '5', text: 'Match interventions and owners' }], explanation: 'Broad first, then deep, then validated.' },
    { id: 'q-rc-7', type: 'multi', difficulty: 'intermediate', competency: 'tna', stem: 'Which TWO are weaknesses of using 5 Whys alone?', options: [{ id: 'a', text: 'It can follow a single path and miss other causes' }, { id: 'b', text: 'It relies on the knowledge of whoever is asking' }, { id: 'c', text: 'It is too slow' }, { id: 'd', text: 'It requires statistical software' }], answers: ['a', 'b'], explanation: 'Combine it with a fishbone and evidence.' },
    { id: 'q-rc-8', type: 'fill', difficulty: 'beginner', competency: 'tna', stem: 'The fishbone diagram is also named after Kaoru ______.', accepted: ['Ishikawa'], explanation: 'Ishikawa popularised the cause-and-effect diagram.' },
    { id: 'q-rc-9', type: 'decision', difficulty: 'advanced', competency: 'tna', context: 'Your analysis finds 3 causes: a broken tool, a confusing policy and a skill gap in 20% of staff.', stem: 'What do you recommend?', options: [{ id: 'a', text: 'Training for everyone on all three' }, { id: 'b', text: 'Tool fix (IT), policy rewrite (Policy owner), targeted practice for the 20% (L&D), each with a measure' }, { id: 'c', text: 'Only the tool fix' }, { id: 'd', text: 'A communications campaign' }], answer: 'b', explanation: 'Match each cause to an owner and intervention.' },
    { id: 'q-rc-10', type: 'truefalse', difficulty: 'intermediate', competency: 'tna', stem: 'A cause suggested by a senior manager can be accepted without further evidence.', answer: false, explanation: 'All causes should be validated with evidence.' },
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: ['Use broad (fishbone) and deep (5 Whys) tools together.', 'Check environmental causes before individual ones.', 'Every cause needs a matched intervention and owner.'],
  references: [
    { citation: 'Gilbert, T. (1978). Human Competence.', kind: 'framework' },
    { citation: 'Ishikawa, K. Guide to Quality Control.', kind: 'framework' },
    { citation: 'Ohno, T. Toyota Production System (origin of 5 Whys).', kind: 'book' },
  ],
};

export const stakeholderInterviews: TopicInput = {
  id: 'tna-stakeholder-interviews',
  pathId: 'p2-tna',
  title: 'Stakeholder Interviews',
  description: 'Plan and run discovery interviews that surface business outcomes, real causes and hidden constraints — without leading the witness.',
  difficulty: 'intermediate',
  competency: 'business-analysis',
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna'],
  learningObjectives: [
    'Prepare an interview guide for different stakeholder groups.',
    'Use open, probing and clarifying questions effectively.',
    'Summarise and confirm findings with interviewees.',
  ],
  plainEnglish:
    'Stakeholder interviews are structured conversations with the people who own, feel or cause a problem. Good interviewers ask open questions, listen far more than they talk, dig for examples and numbers, and repeat back what they heard to make sure it is right.',
  sections: [
    {
      heading: 'Who to interview',
      paragraphs: ['Interview across levels: the sponsor (business outcome), managers (barriers and environment), performers including top performers (what really happens), and adjacent teams (dependencies). Each group sees a different part of the problem.'],
    },
    {
      heading: 'Question types',
      paragraphs: ['Open questions ("Walk me through…") gather stories. Probing questions ("What happened next?", "Can you give an example?") add depth. Clarifying questions ("When you say slow, how slow?") turn opinions into data. Avoid leading questions ("Don\'t you think training would help?").'],
      table: [
        ['Type', 'Example'],
        ['Open', 'Walk me through what happens when a complex claim arrives.'],
        ['Probing', 'What makes that part difficult?'],
        ['Clarifying', 'When you say "often", roughly how many times a week?'],
        ['Hypothesis-testing', 'Some people mentioned the system times out. Is that your experience?'],
      ],
    },
    {
      heading: 'Running the interview',
      paragraphs: ['Open with purpose and confidentiality, keep to time, take notes in the interviewee\'s words, and close by summarising and asking "What did I not ask that I should have?" Send a short summary afterwards for confirmation — it builds trust and catches misunderstandings.'],
    },
  ],
  steps: [
    { title: 'Define what you need to learn', detail: 'List the 3–5 questions your analysis must answer.' },
    { title: 'Select interviewees across levels', detail: 'Sponsor, managers, performers, adjacent teams.' },
    { title: 'Draft the guide', detail: 'Open questions first, probes underneath.' },
    { title: 'Conduct and listen', detail: 'Aim for the interviewee talking 80% of the time.' },
    { title: 'Summarise and confirm', detail: 'Play back key points and send a written summary.' },
  ],
  examples: [{ title: 'Uncovering a hidden constraint', body: 'In a sales enablement TNA, the sponsor wanted "negotiation training". Asking a top performer "Walk me through your last lost deal" revealed reps could not offer discounts above 5% without a 3-day approval. Deals were lost to faster competitors. The fix was an approval policy change.' }],
  templateIds: ['tpl-stakeholder-interview'],
  mistakes: [
    { mistake: 'Leading questions that confirm the requested solution.', fix: 'Ask open, neutral questions about the problem.' },
    { mistake: 'Interviewing only senior people.', fix: 'Include performers and top performers.' },
    { mistake: 'Not confirming what you heard.', fix: 'Summarise during and after the interview.' },
  ],
  bestPractices: ['Ask for specific examples and numbers.', 'Interview top performers to define "good".', 'Use "What did I not ask?" to close.'],
  interviewQuestions: [
    { q: 'How do you prepare for a stakeholder interview?', a: 'I define what the analysis must answer, review existing data so I don\'t waste their time, draft open questions with probes, share the purpose in advance, and plan how I\'ll confirm findings afterwards.' },
    { q: 'How do you handle a stakeholder who only wants to talk about the solution?', a: 'I acknowledge their idea, then ask what result it should achieve and how we would know — moving the conversation to the problem without dismissing them.' },
  ],
  questions: [
    { id: 'q-si-1', type: 'single', difficulty: 'beginner', competency: 'business-analysis', stem: 'Which is an open question?', options: [{ id: 'a', text: 'Is the system slow?' }, { id: 'b', text: 'Walk me through what happens when a complex claim arrives.' }, { id: 'c', text: 'Do you agree training is needed?' }, { id: 'd', text: 'How many years have you worked here?' }], answer: 'b', explanation: 'Open questions invite stories and detail.' },
    { id: 'q-si-2', type: 'single', difficulty: 'beginner', competency: 'business-analysis', stem: 'Which is a leading question to avoid?', options: [{ id: 'a', text: 'What makes this task difficult?' }, { id: 'b', text: 'Don\'t you think more training would fix this?' }, { id: 'c', text: 'Can you give me an example?' }, { id: 'd', text: 'What changed recently?' }], answer: 'b', explanation: 'It suggests the answer and biases findings.' },
    { id: 'q-si-3', type: 'matching', difficulty: 'intermediate', competency: 'business-analysis', stem: 'Match the question type to its example.', pairs: [{ id: 'o', left: 'Open', right: 'Tell me about your last difficult customer.' }, { id: 'p', left: 'Probing', right: 'What happened next?' }, { id: 'c', left: 'Clarifying', right: 'When you say often, how many times a week?' }], explanation: 'Each type serves a different purpose.' },
    { id: 'q-si-4', type: 'truefalse', difficulty: 'beginner', competency: 'business-analysis', stem: 'In a discovery interview, the interviewer should do most of the talking.', answer: false, explanation: 'Aim for the interviewee to talk most of the time.' },
    { id: 'q-si-5', type: 'multi', difficulty: 'intermediate', competency: 'business-analysis', stem: 'Which THREE groups should a TNA interview plan normally include?', options: [{ id: 'a', text: 'The sponsor' }, { id: 'b', text: 'Managers of the performers' }, { id: 'c', text: 'Top performers' }, { id: 'd', text: 'Only the HR team' }], answers: ['a', 'b', 'c'], explanation: 'Different levels see different parts of the problem.' },
    { id: 'q-si-6', type: 'scenario', difficulty: 'intermediate', competency: 'business-analysis', context: 'A manager says: "My team is just slow."', stem: 'Best follow-up?', options: [{ id: 'a', text: 'So they need time-management training?' }, { id: 'b', text: 'Can you walk me through a recent example where the team was slow — what took the time?' }, { id: 'c', text: 'Why do you hire slow people?' }, { id: 'd', text: 'OK, noted.' }], answer: 'b', explanation: 'Ask for a specific example to turn a judgement into evidence.' },
    { id: 'q-si-7', type: 'ordering', difficulty: 'intermediate', competency: 'business-analysis', stem: 'Order the interview process.', items: [{ id: '1', text: 'Define what you need to learn' }, { id: '2', text: 'Select interviewees' }, { id: '3', text: 'Draft the guide' }, { id: '4', text: 'Conduct and listen' }, { id: '5', text: 'Summarise and confirm' }], explanation: 'Prepare, select, draft, conduct, confirm.' },
    { id: 'q-si-8', type: 'single', difficulty: 'intermediate', competency: 'business-analysis', stem: 'Why send a written summary after an interview?', options: [{ id: 'a', text: 'Legal requirement' }, { id: 'b', text: 'To confirm accuracy and build trust' }, { id: 'c', text: 'To assign homework' }, { id: 'd', text: 'To replace the TNA report' }], answer: 'b', explanation: 'It catches misunderstandings and shows you listened.' },
    { id: 'q-si-9', type: 'fill', difficulty: 'beginner', competency: 'business-analysis', stem: 'A good closing question is: "What did I not ______ that I should have?"', accepted: ['ask'], explanation: 'It surfaces topics you missed.' },
    { id: 'q-si-10', type: 'decision', difficulty: 'advanced', competency: 'stakeholder-management', context: 'The sponsor keeps steering the interview back to the course she wants.', stem: 'What do you do?', options: [{ id: 'a', text: 'Agree to the course to save time' }, { id: 'b', text: 'Acknowledge the idea, then ask what the course should achieve and how success would be measured' }, { id: 'c', text: 'Tell her the course is a bad idea' }, { id: 'd', text: 'End the interview' }], answer: 'b', explanation: 'Move from solution to outcome without dismissing her.' },
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: ['Interview across levels, including top performers.', 'Use open, probing and clarifying questions; avoid leading ones.', 'Summarise and confirm what you heard.'],
  references: [
    { citation: 'Robinson, D. & Robinson, J. Performance Consulting.', kind: 'book' },
    { citation: 'Question taxonomy shown is this academy\'s practitioner guidance.', kind: 'recommendation' },
  ],
};
