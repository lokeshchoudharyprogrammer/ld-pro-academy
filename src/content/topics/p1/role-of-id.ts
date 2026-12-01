import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const roleOfId: TopicInput = {
  id: 'id-role',
  pathId: 'p1-fundamentals',
  title: 'Role of an Instructional Designer',
  description: 'What instructional designers do across the project cycle, the skills the role needs and how it grows from production to consulting.',
  difficulty: 'beginner',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['id-what-is-id'],
  learningObjectives: [
    'Describe the main responsibilities of an instructional designer across a project.',
    'Distinguish the designer from adjacent roles such as developer, facilitator and SME.',
    'Map the skills that separate a junior designer from a senior designer or consultant.',
  ],
  plainEnglish:
    'An instructional designer works out what people need to be able to do, designs the learning that gets them there, and checks that it worked. They are not just course builders: the job sits between the business, the experts and the learners, and a large part of it is asking good questions before anything is built.',
  sections: [
    {
      heading: 'What the role covers',
      paragraphs: [
        'The role is often described through the phases of a design process such as ADDIE (analysis, design, development, implementation, evaluation). In practice a designer moves through them repeatedly rather than in a straight line.',
      ],
      table: [
        ['Phase', 'Typical designer activities'],
        ['Analyse', 'Clarify the business problem, interview stakeholders, profile learners, review data'],
        ['Design', 'Write objectives, choose strategy and modalities, outline content, design practice and assessment'],
        ['Develop', 'Write scripts and storyboards, brief developers, build or review materials, run SME reviews'],
        ['Implement', 'Pilot, brief facilitators and managers, support launch'],
        ['Evaluate', 'Plan measures, collect data, report and improve'],
      ],
    },
    {
      heading: 'Neighbouring roles',
      paragraphs: [
        'Job titles vary widely between organisations, and in small teams one person may do everything. It helps to separate the work from the title.',
      ],
      bullets: [
        'Subject matter expert (SME): knows the content and the job; is not responsible for how people learn it.',
        'Developer / multimedia producer: builds the course in an authoring tool or produces video and graphics.',
        'Facilitator / trainer: delivers live sessions and manages the room.',
        'Project manager: owns scope, schedule, budget and risk.',
        'Performance consultant: works with the business to diagnose performance problems before choosing any solution.',
      ],
    },
    {
      heading: 'Skills and professional standards',
      paragraphs: [
        'Professional bodies publish competency standards for the role. The International Board of Standards for Training, Performance and Instruction (IBSTPI) lists competencies for instructional designers, covering professional foundations, planning and analysis, design and development, evaluation and management. The Association for Talent Development (ATD) publishes a capability model for the wider talent-development profession. Use them as checklists, not as a guarantee of quality.',
      ],
      callout: { tone: 'note', text: 'Employers rarely use these standards verbatim. Read a job description for the real mix of analysis, design, development and consulting it expects.' },
    },
    {
      heading: 'From production to consulting',
      paragraphs: [
        'Junior designers are typically valued for turning approved content into good materials. Senior designers are valued for deciding what should be built at all: they challenge requests, diagnose causes, shape the strategy, manage stakeholders and prove value. The jump is less about tools than about business understanding, influence and evidence.',
      ],
    },
  ],
  steps: [
    { title: 'Learn the business context', detail: 'Understand the organisation, its metrics and the audience before designing anything.' },
    { title: 'Practise asking diagnostic questions', detail: 'Move from "what do you want?" to "what result needs to change?".' },
    { title: 'Build design fundamentals', detail: 'Objectives, practice, assessment and feedback.' },
    { title: 'Learn to work with SMEs and developers', detail: 'Brief clearly, review efficiently, give and receive feedback.' },
    { title: 'Add measurement', detail: 'Learn to plan evaluation and read basic performance data.' },
    { title: 'Grow into consulting', detail: 'Take on needs analysis and stakeholder-facing work.' },
  ],
  examples: [
    {
      title: 'Same request, different roles',
      body: 'A manager asks for "a course on handling complaints". The order-taking designer asks for the content and starts storyboarding. The consulting designer first asks which complaints, what the cost is and what agents do differently when they handle them well, then recommends a mix of a job aid, manager coaching and a 20-minute scenario practice. Both are working; only one is solving the problem.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Treating the role as "making courses".', fix: 'Anchor every project to a performance problem and a measure.' },
    { mistake: 'Doing the SME\'s job or the developer\'s job without agreeing it.', fix: 'Clarify roles and decision rights at the start.' },
    { mistake: 'Relying on tool skills as the main career asset.', fix: 'Build analysis, consulting and evaluation skills alongside tools.' },
  ],
  bestPractices: [
    'Keep a portfolio that shows the problem, your role, the design choices and the result, not just screenshots.',
    'Ask for feedback from learners, SMEs and developers at each project.',
    'Learn enough about each neighbouring role to brief and review it well.',
  ],
  interviewQuestions: [
    { q: 'How would you describe the role of an instructional designer?', a: 'I work out what people need to do differently to meet a business need, design learning and support that gets them there, and make sure we can see whether it worked. I work between stakeholders, experts, developers and learners, so analysis and communication matter as much as design and tools.' },
    { q: 'How is a senior designer different from a junior one?', a: 'A junior designer is strong at turning approved content into effective materials. A senior designer decides whether and what to build: they diagnose causes, challenge requests with evidence, manage stakeholders and scope, and measure results.' },
  ],
  questions: [
    mc('q-role-1', 'beginner', C, 'Which activity belongs mainly to the analysis phase?', ['Building the final module in an authoring tool', 'Interviewing stakeholders to clarify the business problem', 'Running the live launch session', 'Publishing to the LMS'], 1, 'Analysis clarifies the problem and audience before design begins.'),
    match('q-role-2', 'beginner', C, 'Match the role to its main responsibility.', [['SME', 'Knows the content and the job'], ['Developer', 'Builds the course or media'], ['Facilitator', 'Delivers live sessions'], ['Project manager', 'Owns scope, schedule and budget']], 'Roles overlap in small teams, but the responsibilities are distinct.'),
    tf('q-role-3', 'beginner', C, 'An instructional designer is only responsible for building eLearning in an authoring tool.', false, 'Tool building is one possible activity; the role also covers analysis, design strategy and evaluation.'),
    mc('q-role-4', 'intermediate', C, 'What most separates a senior designer from a junior one?', ['Knowing more authoring tools', 'Deciding whether and what to build using evidence and business understanding', 'Working faster', 'Writing longer documents'], 1, 'Seniority is largely about diagnosis, influence and proof of results.'),
    order('q-role-5', 'beginner', C, 'Order the phases of ADDIE.', ['Analyse', 'Design', 'Develop', 'Implement', 'Evaluate'], 'ADDIE lists the phases in this order, though real projects iterate.'),
    mc('q-role-6', 'intermediate', C, 'A manager asks for a complaints course. Which first response is most consultative?', ['Ask for the slide content', 'Ask what result is suffering and what top performers do differently', 'Quote a price', 'Start a storyboard'], 1, 'The consulting move is to explore the performance problem first.'),
    multi('q-role-7', 'intermediate', C, 'Which TWO are usually designer responsibilities rather than SME responsibilities?', ['Writing measurable objectives', 'Designing practice and assessment', 'Being the final authority on technical facts', 'Knowing how the job is done in detail'], [0, 1], 'SMEs own accuracy and job knowledge; designers shape how people learn it.'),
    fill('q-role-8', 'beginner', C, 'IBSTPI stands for the International Board of Standards for Training, Performance and ______.', ['Instruction'], 'IBSTPI publishes competency standards for instructional designers.'),
    dec('q-role-9', 'decision', 'advanced', C, 'A team lead asks you to also do all the multimedia production because "you are the designer".', 'What is the best response?', ['Agree silently and absorb the work', 'Clarify roles and capacity, and agree who produces the media or what is dropped', 'Refuse any production work', 'Ask the SME to do it'], 1, 'Making role boundaries and trade-offs explicit protects quality and timelines.'),
    mc('q-role-10', 'intermediate', C, 'Why do job titles for this role vary so much?', ['The role is regulated differently everywhere', 'Organisations bundle analysis, design, development and consulting differently', 'Titles are chosen at random', 'There are no standards at all'], 1, 'Judge the role by the work it involves, not the title.'),
    dec('q-role-11', 'case', 'advanced', C, 'You are asked to join a project after the content has been written and approved. The business metric behind it is unclear.', 'What do you do first?', ['Start formatting slides', 'Ask the sponsor what measurable result the programme supports and how it will be judged', 'Wait for instructions', 'Rewrite the content'], 1, 'Reconnecting the work to a measurable outcome is part of the role even late in a project.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'The role spans analysis, design, development support and evaluation, not just building courses.',
    'Seniority comes from diagnosis, influence and evidence of results.',
    'Clarify roles with SMEs, developers and project managers early.',
  ],
  references: [
    { citation: 'IBSTPI (2012). Instructional Designer Competencies: The Standards (4th ed.).', kind: 'standard' },
    { citation: 'ATD. Talent Development Capability Model.', kind: 'standard' },
  ],
};
