import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const learningTransfer: TopicInput = {
  id: 'id-transfer',
  pathId: 'p1-fundamentals',
  title: 'Learning Transfer',
  description: 'Why training often fails to change work, what research says about the three groups of influence and how to design for application.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['id-learning-outcomes'],
  learningObjectives: [
    'Define transfer of training and explain why it is the real goal of workplace learning.',
    'Use the Baldwin and Ford model to analyse influences before, during and after training.',
    'Design interventions that raise the likelihood of application on the job.',
  ],
  plainEnglish:
    'Transfer is when people actually use what they learned back at work, correctly and over time. A course can be excellent and still fail if the manager does not support it, the system does not allow it or people forget it. Designing for transfer means planning for the workplace, not just the classroom.',
  sections: [
    {
      heading: 'What research shows',
      paragraphs: [
        'Baldwin and Ford (1988) proposed a widely used model: transfer is influenced by trainee characteristics (ability, motivation), training design (principles of learning, sequencing, content relevance) and work environment (support, opportunity to use). Later reviews, including Blume et al. (2010), found the work environment, especially supervisor and peer support and opportunity to perform, consistently matters.',
        'You may see claims that "only 10% of training transfers" or "90% is lost". These figures circulate widely but are not reliably sourced. Rather than quote them, say that transfer is often lower than hoped and varies enormously with the environment.',
      ],
      callout: { tone: 'warning', text: 'Do not cite a percentage for transfer unless you can point to the study and its context.' },
    },
    {
      heading: 'The three influence groups',
      table: [
        ['Group', 'Examples', 'Design action'],
        ['Learner', 'Motivation, self-efficacy, perceived relevance', 'Link to real tasks; build confidence with practice and feedback'],
        ['Training design', 'Realistic practice, spaced repetition, behavioural modelling, error management', 'Practise in job-like conditions; space practice; include relapse prevention'],
        ['Work environment', 'Manager support, opportunity to use, peer norms, incentives, tools', 'Brief managers; remove barriers; provide job aids; align measures'],
      ],
      paragraphs: [],
    },
    {
      heading: 'Before, during and after',
      bullets: [
        'Before: manager conversation about goals; link to a work task; pre-work that sets expectations.',
        'During: job-like practice; action planning; identification of likely obstacles and how to handle them.',
        'After: manager check-ins; spaced reminders and scenarios; peer groups; job aids; recognition for application.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Forgetting',
      paragraphs: [
        'Ebbinghaus\' forgetting-curve research (1885) showed that memory for new material falls quickly without rehearsal. Spacing and retrieval practice slow forgetting, and job aids reduce the need to remember. Decide what must be remembered and what can be looked up.',
      ],
    },
  ],
  steps: [
    { title: 'Define the on-the-job behaviour', detail: 'What exactly should be applied, where and when?' },
    { title: 'Check the environment', detail: 'Can people apply it? What barriers exist?' },
    { title: 'Involve managers early', detail: 'Brief them and give a simple coaching guide.' },
    { title: 'Practise in realistic conditions', detail: 'Use work artefacts and likely obstacles.' },
    { title: 'Plan reinforcement', detail: 'Spaced scenarios, check-ins and job aids.' },
    { title: 'Measure application', detail: 'Observation, manager reports and system data.' },
  ],
  examples: [
    {
      title: 'Manager brief and follow-up',
      body: 'A negotiation programme sent each participant\'s manager a one-page brief before the session (objective, observable behaviours, two coaching questions) and a reminder one week after. In the pilot, 71% of participants whose manager held the check-in applied the technique within a month, versus 38% where managers did not.',
    },
  ],
  templateIds: ['tpl-evaluation-plan'],
  mistakes: [
    { mistake: 'Treating training as complete when the session ends.', fix: 'Plan reinforcement and application support.' },
    { mistake: 'Ignoring managers.', fix: 'Brief managers and give them a role.' },
    { mistake: 'Practising in unrealistic conditions.', fix: 'Use job-like artefacts, time pressure and obstacles.' },
  ],
  bestPractices: [
    'Include an action plan agreed with the manager.',
    'Use spaced follow-up scenarios.',
    'Remove environmental barriers before launch where possible.',
    'Do not quote unsourced transfer percentages.',
  ],
  interviewQuestions: [
    { q: 'How do you design for transfer?', a: 'I define the on-the-job behaviour, check the environment for barriers, brief and equip managers, build job-like practice with obstacle planning, add spaced reinforcement and job aids, and measure application with observation and system data. I use the Baldwin and Ford model of learner, design and environment influences.' },
    { q: 'What do you say to someone who claims 90% of training is wasted?', a: 'That the figure is not reliably sourced. The robust finding is that transfer varies widely and is strongly influenced by the work environment, so we should design and measure for application rather than rely on a number.' },
  ],
  questions: [
    mc('q-tr-1', 'beginner', C, 'Transfer of training means…', ['Completing a course', 'Applying learning on the job over time', 'Attending sessions', 'Passing a quiz'], 1, 'Transfer is application at work.'),
    match('q-tr-2', 'intermediate', C, 'Match the influence group to an example.', [['Learner', 'Self-efficacy'], ['Training design', 'Job-like practice'], ['Work environment', 'Manager support']], 'Baldwin and Ford identified these three groups.'),
    tf('q-tr-3', 'beginner', C, 'The work environment has little influence on whether learning is applied.', false, 'Research consistently finds it matters.'),
    mc('q-tr-4', 'intermediate', C, 'Which action most directly addresses the work-environment influence?', ['A longer course', 'Briefing managers and removing barriers to applying the skill', 'More slides', 'A new font'], 1, 'Managers and barriers are environment factors.'),
    multi('q-tr-5', 'intermediate', C, 'Which TWO are good "after training" actions?', ['Spaced follow-up scenarios', 'Manager check-ins', 'Closing the project immediately', 'Removing job aids'], [0, 1], 'Reinforcement supports transfer.'),
    fill('q-tr-6', 'intermediate', C, 'The model of trainee characteristics, training design and work environment is by Baldwin and ______.', ['Ford'], 'Baldwin and Ford published it in 1988.'),
    mc('q-tr-7', 'advanced', C, 'A sponsor says "only 10% of training transfers". Best response?', ['Repeat it', 'Say the figure is not reliably sourced and that transfer varies with environment, then propose measuring application', 'Ignore', 'Double it'], 1, 'Avoid quoting unsourced figures.'),
    order('q-tr-8', 'intermediate', C, 'Order the transfer design steps.', ['Define on-the-job behaviour', 'Check the environment', 'Involve managers', 'Practise realistically', 'Plan reinforcement and measure'], 'Start with the behaviour, end with measurement.'),
    dec('q-tr-9', 'decision', 'advanced', C, 'Participants return from training but the CRM does not allow the new process.', 'What do you do?', ['Blame the participants', 'Escalate the system barrier to its owner and provide an interim job aid', 'Repeat the training', 'Remove the process'], 1, 'Remove barriers; training cannot override the environment.'),
    tf('q-tr-10', 'intermediate', C, 'Spacing and retrieval practice slow forgetting.', true, 'They are well-supported ways to retain learning.'),
    dec('q-tr-11', 'case', 'advanced', C, 'A manager refuses to release staff to practise the new skill at work.', 'Best approach?', ['Accept it', 'Share the business case, agree a small low-risk application task and ask the sponsor to endorse it', 'Skip the application', 'Complain publicly'], 1, 'Secure opportunity to apply with a small, agreed step.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Transfer depends on the learner, the design and the work environment.',
    'Managers, barriers and reinforcement matter as much as the session.',
    'Avoid quoting unsourced transfer percentages.',
  ],
  references: [
    { citation: 'Baldwin, T. & Ford, J. (1988). Transfer of training: a review and directions for future research. Personnel Psychology.', kind: 'framework' },
    { citation: 'Blume, B. et al. (2010). Transfer of training: a meta-analytic review. Journal of Management.', kind: 'framework' },
    { citation: 'Ebbinghaus, H. (1885). Memory: A Contribution to Experimental Psychology.', kind: 'framework' },
  ],
};
