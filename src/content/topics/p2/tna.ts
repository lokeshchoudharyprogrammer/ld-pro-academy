import type { TopicInput } from '../types';

export const whatIsTna: TopicInput = {
  id: 'tna-what-is-tna',
  pathId: 'p2-tna',
  title: 'What is Training Needs Analysis?',
  description: 'The process of finding out whether a performance problem needs training — and if so, for whom and on what — before money is spent.',
  difficulty: 'intermediate',
  competency: 'tna',
  estimatedMinutes: 25,
  prerequisites: ['id-what-is-id'],
  learningObjectives: [
    'Explain the purpose of TNA and the three classic levels of analysis.',
    'Distinguish training needs from non-training needs.',
    'Plan a proportionate TNA for a given business request.',
  ],
  plainEnglish:
    'Before building training, a professional checks three things: is there really a performance gap, what is causing it, and would training fix it? That checking is Training Needs Analysis (TNA). Skipping it is how companies spend months building courses that change nothing.',
  sections: [
    {
      heading: 'Definition and the three levels (established framework)',
      paragraphs: [
        'TNA (also called Training Needs Assessment or Learning Needs Analysis) systematically identifies gaps between current and required performance and determines which gaps training can close. McGehee and Thayer (1961) described three levels that are still used today:',
      ],
      table: [
        ['Level', 'Question', 'Typical sources'],
        ['Organisational analysis', 'Where in the organisation is training needed, given strategy, resources and culture?', 'Strategy documents, business metrics, leadership interviews'],
        ['Task (operational) analysis', 'What must be done in the job, to what standard, with what knowledge and skills?', 'Job descriptions, SOPs (Standard Operating Procedures), observation, SMEs'],
        ['Person (individual) analysis', 'Who needs training, and on what?', 'Performance data, assessments, manager input, self-assessment'],
      ],
    },
    {
      heading: 'Not every performance problem is a training problem',
      paragraphs: [
        'This is the most important principle in the path. Performance depends on the environment as well as the individual. If people lack tools, information, clear expectations, feedback or incentives, training will not help — and it may even be resented.',
        'A quick test, attributed to Robert Mager and Peter Pipe: "If their life depended on it, could they do it?" If yes, the problem is not a lack of skill — look at the environment, consequences or motivation.',
      ],
      bullets: [
        'Lack of knowledge → information, training, job aids',
        'Lack of skill → practice with feedback, coaching',
        'Lack of motivation → consequences, incentives, meaning',
        'Poor processes → process redesign',
        'Lack of tools → resources, system fixes',
        'Unclear expectations → clear standards and feedback',
        'Management issues → manager capability, coaching time',
      ],
      callout: { tone: 'framework', text: 'Mager & Pipe\'s Analyzing Performance Problems and Gilbert\'s Behavior Engineering Model are the classic frameworks for separating training from non-training causes.' },
    },
    {
      heading: 'Proportionate analysis',
      paragraphs: [
        'TNA does not have to take months. Scale it to the decision: a low-risk request may need one stakeholder conversation, a look at the data and two performer conversations; a $500k programme deserves multiple data sources and observation. A rapid, focused analysis delivered on time is better than a perfect one that arrives after the stakeholder has hired a vendor.',
      ],
    },
  ],
  steps: [
    { title: 'Clarify the request and business goal', detail: 'What result is suffering and how is it measured?' },
    { title: 'Define desired vs actual performance', detail: 'Describe both in observable terms with data.' },
    { title: 'Collect evidence from multiple sources', detail: 'Data, interviews, observation, surveys — triangulate.' },
    { title: 'Identify causes', detail: 'Classify each as knowledge, skill, motivation, process, tool, expectation or management.' },
    { title: 'Match interventions to causes', detail: 'Training only for knowledge/skill gaps; other owners for the rest.' },
    { title: 'Prioritise and report', detail: 'Recommend by business impact; define success measures.' },
  ],
  examples: [
    { title: 'A request that was not a training need', body: 'A logistics firm asked for "Excel training" because monthly reports were late. TNA found analysts were skilled; the delay came from waiting 4 days for data extracts from IT. The fix was an automated extract — no training. Estimated saving: 160 analyst hours a month, and no course to build.' },
  ],
  templateIds: ['tpl-tna-questionnaire', 'tpl-tna-report'],
  mistakes: [
    { mistake: 'Asking employees "what training do you want?"', fix: 'Ask about the job, the problems, and the results instead.' },
    { mistake: 'Using one data source.', fix: 'Triangulate: data + interviews + observation.' },
    { mistake: 'Making TNA so long it becomes irrelevant.', fix: 'Time-box it to the decision\'s size and urgency.' },
  ],
  bestPractices: [
    'Always connect the analysis to a business metric.',
    'Segment data — problems are rarely uniform.',
    'Talk to high performers to learn what "good" looks like.',
    'Report non-training findings as clearly as training ones, with owners.',
  ],
  interviewQuestions: [
    { q: 'A director asks for training. How do you decide whether it\'s needed?', a: 'I run a proportionate TNA: clarify the business result, compare actual and desired performance with data, investigate causes through interviews, observation and data, and classify them. I recommend training only for knowledge or skill gaps and propose other interventions for the rest.' },
    { q: 'What are the three levels of TNA?', a: 'Organisational, task and person analysis — where training is needed, what the job requires, and who needs what.' },
  ],
  assignmentId: 'asg-tna-support',
  questions: [
    { id: 'q-tna1-1', type: 'single', difficulty: 'beginner', competency: 'tna', stem: 'What is the primary purpose of a Training Needs Analysis?', options: [{ id: 'a', text: 'To decide which LMS to buy' }, { id: 'b', text: 'To determine whether a performance gap exists, what causes it, and whether training can close it' }, { id: 'c', text: 'To ask employees what courses they would like' }, { id: 'd', text: 'To justify a training budget already approved' }], answer: 'b', explanation: 'TNA establishes the gap, the causes and the right interventions before investment.' },
    { id: 'q-tna1-2', type: 'matching', difficulty: 'beginner', competency: 'tna', stem: 'Match each TNA level to its question.', pairs: [{ id: 'o', left: 'Organisational', right: 'Where is training needed given strategy and resources?' }, { id: 't', left: 'Task', right: 'What does the job require, to what standard?' }, { id: 'p', left: 'Person', right: 'Who needs training, and on what?' }], explanation: 'The three levels from McGehee & Thayer.' },
    { id: 'q-tna1-3', type: 'truefalse', difficulty: 'beginner', competency: 'tna', stem: 'If employees could perform the task correctly "if their life depended on it", the problem is probably not a skill gap.', answer: true, explanation: 'This Mager & Pipe test points to environment, consequences or motivation instead.' },
    { id: 'q-tna1-4', type: 'scenario', difficulty: 'intermediate', competency: 'tna', context: 'Field engineers skip a safety check. Observation shows the check takes 12 minutes, they are measured on jobs per day, and the checklist app often crashes.', stem: 'What is the most likely primary cause?', options: [{ id: 'a', text: 'Knowledge gap' }, { id: 'b', text: 'Environmental and incentive barriers' }, { id: 'c', text: 'Poor attitude' }, { id: 'd', text: 'Lack of experience' }], answer: 'b', explanation: 'Time pressure from metrics and a failing tool are environmental causes. Training would not fix them.' },
    { id: 'q-tna1-5', type: 'multi', difficulty: 'intermediate', competency: 'tna', stem: 'Which THREE are non-training causes of poor performance?', options: [{ id: 'a', text: 'Missing or broken tools' }, { id: 'b', text: 'Unclear performance expectations' }, { id: 'c', text: 'Never having practised a complex procedure' }, { id: 'd', text: 'Incentives that reward the wrong behaviour' }, { id: 'e', text: 'Not knowing a new regulation' }], answers: ['a', 'b', 'd'], explanation: 'Tools, expectations and incentives are environmental. Practice and new knowledge are training needs.' },
    { id: 'q-tna1-6', type: 'single', difficulty: 'intermediate', competency: 'tna', stem: 'Why should a TNA use multiple data sources?', options: [{ id: 'a', text: 'To make the report longer' }, { id: 'b', text: 'To triangulate — each source has blind spots, and agreement between sources increases confidence' }, { id: 'c', text: 'Because surveys are always wrong' }, { id: 'd', text: 'Regulations require it' }], answer: 'b', explanation: 'Interviews capture perceptions, data shows patterns, observation shows actual behaviour.' },
    { id: 'q-tna1-7', type: 'decision', difficulty: 'advanced', competency: 'tna', context: 'A request arrives for a small 15-minute policy update for 40 people, needed in 2 weeks.', stem: 'What scale of TNA is appropriate?', options: [{ id: 'a', text: 'A full three-level TNA over 6 weeks' }, { id: 'b', text: 'A light-touch check: confirm what changes in behaviour, who is affected and how you\'ll know it worked' }, { id: 'c', text: 'No analysis at all' }, { id: 'd', text: 'An organisation-wide survey' }], answer: 'b', explanation: 'Scale analysis to the decision\'s size and risk.' },
    { id: 'q-tna1-8', type: 'ordering', difficulty: 'intermediate', competency: 'tna', stem: 'Order the TNA steps.', items: [{ id: '1', text: 'Clarify the business goal' }, { id: '2', text: 'Define desired vs actual performance' }, { id: '3', text: 'Collect evidence' }, { id: '4', text: 'Identify causes' }, { id: '5', text: 'Match interventions and report' }], explanation: 'Goal → gap → evidence → causes → interventions.' },
    { id: 'q-tna1-9', type: 'single', difficulty: 'intermediate', competency: 'tna', stem: 'Which question is LEAST useful in a TNA interview?', options: [{ id: 'a', text: 'What changed recently?' }, { id: 'b', text: 'What do your best performers do differently?' }, { id: 'c', text: 'Which training topics would you like?' }, { id: 'd', text: 'How is this performance measured?' }], answer: 'c', explanation: 'Asking for topics invites solutions before diagnosis.' },
    { id: 'q-tna1-10', type: 'fill', difficulty: 'beginner', competency: 'tna', stem: 'TNA stands for Training Needs ______.', accepted: ['Analysis', 'Assessment'], explanation: 'Training Needs Analysis (sometimes Assessment).' },
    { id: 'q-tna1-11', type: 'truefalse', difficulty: 'intermediate', competency: 'tna', stem: 'A TNA report should include non-training recommendations with named owners when they are found.', answer: true, explanation: 'Reporting all causes with owners is what makes TNA valuable to the business.' },
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'TNA confirms the gap, its causes and whether training is the right fix.',
    'Not every performance problem is a training problem.',
    'Triangulate evidence and scale the analysis to the decision.',
  ],
  references: [
    { citation: 'McGehee, W. & Thayer, P. (1961). Training in Business and Industry.', kind: 'framework' },
    { citation: 'Mager, R. & Pipe, P. Analyzing Performance Problems.', kind: 'book' },
    { citation: 'Gilbert, T. (1978). Human Competence: Engineering Worthy Performance.', kind: 'framework' },
  ],
};

export const performanceGap: TopicInput = {
  id: 'tna-performance-gap',
  pathId: 'p2-tna',
  title: 'Performance Gap Analysis',
  description: 'Quantify the difference between current and desired performance so you can size the problem and measure improvement.',
  difficulty: 'intermediate',
  competency: 'tna',
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna'],
  learningObjectives: [
    'Write a performance gap statement with baseline, target and measure.',
    'Segment performance data to locate where a gap is concentrated.',
    'Estimate the business cost of a gap.',
  ],
  plainEnglish:
    'A performance gap is the distance between how people perform today and how they need to perform. You describe both in numbers, find where the gap is biggest, and work out what it costs. That tells you whether solving it is worth the effort.',
  sections: [
    {
      heading: 'The gap statement',
      paragraphs: [
        'A good gap statement names the population, the measure, the current level, the desired level and the timeframe: "New claims handlers (0–6 months) process 9 claims a day at 88% accuracy; the standard is 14 claims at 97% accuracy within 3 months of hire."',
        'Without numbers, you cannot prioritise or evaluate. If data does not exist, agree a proxy measure and a baseline before designing anything.',
      ],
    },
    {
      heading: 'Segmenting to find where the gap lives',
      paragraphs: [
        'Averages hide the story. Break the data down by tenure, team, site, shift, product or contact type. A gap concentrated in one segment points to a specific cause (e.g., new hires → onboarding; one site → local management or tools).',
      ],
      table: [
        ['Segment', 'Accuracy'],
        ['All handlers', '91%'],
        ['0–6 months', '84%'],
        ['6–24 months', '95%'],
        ['Site B only', '86%'],
      ],
    },
    {
      heading: 'Costing the gap',
      paragraphs: [
        'Translate the gap into money or risk: rework hours × cost per hour, lost revenue, penalties, churn, safety incidents. A gap costing $40k a year does not justify a $200k programme; one costing $3M does. This is also the foundation for later ROI calculations.',
      ],
      callout: { tone: 'tip', text: 'State your assumptions when costing a gap. Finance teams accept estimates; they reject hidden assumptions.' },
    },
  ],
  steps: [
    { title: 'Define the measure', detail: 'Choose the metric that reflects the performance.' },
    { title: 'Establish the baseline', detail: 'Current level, with the source and date range.' },
    { title: 'Agree the target', detail: 'Desired level and timeframe with the stakeholder.' },
    { title: 'Segment', detail: 'Find where the gap is concentrated.' },
    { title: 'Cost the gap', detail: 'Estimate impact with stated assumptions.' },
  ],
  examples: [
    { title: 'Sizing an onboarding gap', body: 'Claims handlers under 6 months make 16% errors vs 5% for experienced staff. 60 new handlers × 9 claims/day × 11% extra errors × $35 rework = ~$4,500 per day, roughly $1M a year. That justifies a substantial onboarding redesign.' },
  ],
  templateIds: ['tpl-skills-gap-matrix'],
  mistakes: [
    { mistake: 'Describing the gap in vague terms ("poor quality").', fix: 'Use a measure, baseline and target.' },
    { mistake: 'Looking only at averages.', fix: 'Segment the data.' },
    { mistake: 'Not costing the gap.', fix: 'Estimate impact so you can prioritise.' },
  ],
  bestPractices: ['Agree the measure with the stakeholder early.', 'Capture the baseline before any intervention.', 'Keep a simple gap table you can reuse in evaluation.'],
  interviewQuestions: [
    { q: 'How do you quantify a performance gap?', a: 'I agree a measure with the stakeholder, establish a baseline from real data, set a target and timeframe, segment the data to find where the gap is concentrated, and estimate the cost of the gap with stated assumptions.' },
    { q: 'What if there is no data?', a: 'I agree a proxy measure and collect a quick baseline — for example, sampling 50 transactions or observing a week of work — before designing.' },
  ],
  questions: [
    { id: 'q-gap-1', type: 'single', difficulty: 'beginner', competency: 'tna', stem: 'Which is the best performance gap statement?', options: [{ id: 'a', text: 'Agents are not good at billing' }, { id: 'b', text: 'Agents under 6 months resolve 49% of billing calls first time; target is 70% within 4 months' }, { id: 'c', text: 'Billing training is needed' }, { id: 'd', text: 'Customers are unhappy' }], answer: 'b', explanation: 'It names the population, measure, baseline, target and timeframe.' },
    { id: 'q-gap-2', type: 'truefalse', difficulty: 'beginner', competency: 'tna', stem: 'Averages across the whole workforce are usually enough to identify the cause of a gap.', answer: false, explanation: 'Segmenting reveals where the gap is concentrated, which points to causes.' },
    { id: 'q-gap-3', type: 'scenario', difficulty: 'intermediate', competency: 'tna', context: 'Error rates: Site A 3%, Site B 11%, Site C 4%. Same processes and systems; Site B had 3 managers leave this year.', stem: 'What does segmentation suggest?', options: [{ id: 'a', text: 'Everyone needs retraining' }, { id: 'b', text: 'Investigate Site B specifically — management turnover may be a cause' }, { id: 'c', text: 'The system is faulty' }, { id: 'd', text: 'Nothing useful' }], answer: 'b', explanation: 'A concentrated gap plus a local change points to a local cause.' },
    { id: 'q-gap-4', type: 'single', difficulty: 'intermediate', competency: 'tna', stem: 'Why cost a performance gap?', options: [{ id: 'a', text: 'To decide whether the solution is worth its cost and to prioritise' }, { id: 'b', text: 'To impress stakeholders' }, { id: 'c', text: 'It is required by SCORM' }, { id: 'd', text: 'To set the course length' }], answer: 'a', explanation: 'The size of the gap justifies the size of the investment.' },
    { id: 'q-gap-5', type: 'multi', difficulty: 'intermediate', competency: 'tna', stem: 'Which THREE are useful ways to segment performance data?', options: [{ id: 'a', text: 'Tenure' }, { id: 'b', text: 'Site or team' }, { id: 'c', text: 'Employee\'s favourite colour' }, { id: 'd', text: 'Product or contact type' }], answers: ['a', 'b', 'd'], explanation: 'Segments should plausibly relate to causes.' },
    { id: 'q-gap-6', type: 'fill', difficulty: 'beginner', competency: 'tna', stem: 'The current measured level of performance before any intervention is called the ______.', accepted: ['baseline'], explanation: 'A baseline is essential for later evaluation.' },
    { id: 'q-gap-7', type: 'decision', difficulty: 'advanced', competency: 'tna', context: 'A gap costs ~$60k a year. The stakeholder wants a $250k custom simulation programme.', stem: 'What should you advise?', options: [{ id: 'a', text: 'Build it — simulations are best practice' }, { id: 'b', text: 'Show that the solution costs over 4 years of the problem; propose a lighter solution proportionate to the gap' }, { id: 'c', text: 'Do nothing' }, { id: 'd', text: 'Ask for a bigger budget' }], answer: 'b', explanation: 'Investment should be proportionate to the value of closing the gap.' },
    { id: 'q-gap-8', type: 'ordering', difficulty: 'intermediate', competency: 'tna', stem: 'Order the gap analysis steps.', items: [{ id: '1', text: 'Define the measure' }, { id: '2', text: 'Establish the baseline' }, { id: '3', text: 'Agree the target' }, { id: '4', text: 'Segment the data' }, { id: '5', text: 'Cost the gap' }], explanation: 'Measure → baseline → target → segment → cost.' },
    { id: 'q-gap-9', type: 'truefalse', difficulty: 'intermediate', competency: 'tna', stem: 'When costing a gap, you should state your assumptions explicitly.', answer: true, explanation: 'Transparent assumptions make estimates credible to finance.' },
    { id: 'q-gap-10', type: 'single', difficulty: 'intermediate', competency: 'tna', stem: 'No data exists for the performance you need to improve. What do you do?', options: [{ id: 'a', text: 'Skip measurement' }, { id: 'b', text: 'Agree a proxy measure and collect a quick baseline sample' }, { id: 'c', text: 'Use satisfaction scores' }, { id: 'd', text: 'Use course completion rates' }], answer: 'b', explanation: 'A sampled baseline makes later evaluation possible.' },
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: ['Describe gaps with measure, baseline, target and timeframe.', 'Segment data to find where the gap lives.', 'Cost the gap to size and prioritise the solution.'],
  references: [
    { citation: 'Rummler, G. & Brache, A. Improving Performance: How to Manage the White Space on the Organization Chart.', kind: 'book' },
    { citation: 'Gap-costing approach is this academy\'s practitioner recommendation.', kind: 'recommendation' },
  ],
};
