import type { TopicInput } from '../types';

export const whatIsId: TopicInput = {
  id: 'id-what-is-id',
  pathId: 'p1-fundamentals',
  title: 'What is Instructional Design?',
  description:
    'The discipline of designing learning experiences that change what people can do at work — and the process models (ADDIE, SAM) professionals use to do it.',
  difficulty: 'beginner',
  competency: 'instructional-design',
  estimatedMinutes: 25,
  prerequisites: [],
  learningObjectives: [
    'Explain instructional design in one sentence a business leader would accept.',
    'Describe the five phases of ADDIE and the deliverable each phase produces.',
    'Compare ADDIE with SAM and choose the right model for a given project.',
    'Distinguish a performance-focused design from an information-focused one.',
  ],
  plainEnglish:
    'Instructional design is planning how people will learn to do something — on purpose, not by accident. A teacher who just talks about a topic is sharing information. An instructional designer asks: "What must people be able to do afterwards? How will we know? What practice and support will get them there in the least time?" Then they build exactly that, and check whether it worked.',
  sections: [
    {
      heading: 'A professional definition',
      paragraphs: [
        'Instructional Design (ID) is the systematic process of analysing performance needs, designing and developing learning and performance solutions, implementing them, and evaluating their effect. In a corporate setting the goal is not "people learned something" but "people now perform in a way that improves a business result".',
        'Three ideas sit at the heart of the discipline. First, alignment: objectives, practice activities and assessments must all target the same performance. Second, evidence: decisions about content and format are based on analysis of learners, tasks and data, not on what a stakeholder happens to request. Third, iteration: designs are tested with real learners and improved.',
      ],
      callout: {
        tone: 'note',
        text: 'Instructional designer, learning designer and learning experience designer (LXD) overlap heavily. LXD puts extra emphasis on the end-to-end learner experience and user-centred design methods; ID traditionally emphasises systematic analysis and alignment. Strong practitioners do both.',
      },
    },
    {
      heading: 'Why companies invest in instructional design',
      paragraphs: [
        'Organisations spend significant money on training — and the largest hidden cost is not development, it is employee time. A two-day course for 500 people consumes 1,000 working days. Instructional design protects that investment by making sure only necessary content is built, time is spent on practice rather than slides, and results are measured.',
        'Good design also reduces risk. In regulated industries (banking, healthcare, manufacturing) poorly designed compliance training produces employees who "completed" a course but still make costly errors, which auditors and regulators notice.',
      ],
      bullets: [
        'Faster time-to-competence for new hires and new processes.',
        'Fewer errors, incidents and rework.',
        'Less time away from the job — content is trimmed to what changes performance.',
        'Credible evidence for leadership that learning spend produced results.',
      ],
    },
    {
      heading: 'The ADDIE model (established framework)',
      paragraphs: [
        'ADDIE is the most widely recognised instructional design process model. It originated in US military training development in the 1970s and is best understood as a set of phases rather than a rigid waterfall. Each phase produces a deliverable that feeds the next.',
      ],
      table: [
        ['Phase', 'Key question', 'Typical deliverable'],
        ['Analysis', 'What is the performance problem, who are the learners, is training the answer?', 'Training Needs Analysis report'],
        ['Design', 'What must learners do, how will they practise, how will we assess?', 'Instructional Design Document, objectives, assessment strategy'],
        ['Development', 'Build the assets.', 'Storyboards, eLearning, facilitator guides, job aids'],
        ['Implementation', 'Launch and support delivery.', 'Rollout plan, LMS setup, facilitator briefing'],
        ['Evaluation', 'Did performance and results change?', 'Evaluation report (often Kirkpatrick levels 1–4)'],
      ],
      callout: {
        tone: 'framework',
        text: 'ADDIE: Analysis, Design, Development, Implementation, Evaluation. Evaluation is meant to happen throughout (formative) and at the end (summative), not only as a final step.',
      },
    },
    {
      heading: 'SAM — Successive Approximation Model (established framework)',
      paragraphs: [
        'SAM, introduced by Michael Allen (Allen Interactions), responds to a common criticism of ADDIE: too much documentation before anyone sees anything. SAM starts with a short "Savvy Start" workshop where stakeholders, SMEs and designers sketch and prototype together, then iterates design–prototype–review cycles. Development then proceeds through alpha, beta and gold releases.',
        'Use SAM when requirements are uncertain, stakeholders struggle to react to documents, or the solution is highly interactive (simulations, scenarios). Use a documented ADDIE approach when you need formal sign-offs, regulatory traceability or a fixed-price vendor contract.',
      ],
    },
    {
      heading: 'How it works in a real organisation',
      paragraphs: [
        'A typical request arrives as "We need a course on X." A professional ID does not start building. They schedule a discovery conversation, ask what business metric is suffering, look at the data, talk to performers and their managers, and only then propose a solution — which might be training, a job aid, a process fix, or a combination.',
        'Day to day, a corporate ID spends time in stakeholder meetings, SME interviews, writing design documents and storyboards, reviewing builds from developers, managing review cycles, and analysing evaluation data. Building slides is a small part of the job.',
      ],
    },
  ],
  steps: [
    { title: 'Clarify the business need', detail: 'Ask what result is suffering (errors, sales, satisfaction, time-to-competence) and how it is measured today.' },
    { title: 'Analyse performance', detail: 'Compare current performance with desired performance and investigate causes. Confirm that a skill or knowledge gap exists before committing to training.' },
    { title: 'Define objectives', detail: 'Write observable, measurable objectives for what learners must do on the job.' },
    { title: 'Design practice and assessment first', detail: 'Decide how learners will practise and how competence will be judged before writing explanatory content.' },
    { title: 'Select the minimum content', detail: 'Include only the information learners need to perform the practice successfully.' },
    { title: 'Prototype and review', detail: 'Show a working sample early; gather SME accuracy and stakeholder feedback.' },
    { title: 'Develop, test, launch', detail: 'Build, run quality assurance and a pilot, then implement with manager support.' },
    { title: 'Evaluate and improve', detail: 'Measure reaction, learning, behaviour and results; feed findings into the next iteration.' },
  ],
  examples: [
    {
      title: 'Information-focused vs performance-focused design',
      body: 'A bank asks for "a course on the new loan policy". An information-focused design produces 40 slides summarising the policy and a 10-question recall quiz. A performance-focused design asks what loan officers get wrong today (they approve applications missing income verification), then builds six realistic application files learners must approve or reject, with feedback explaining the policy rule each time. The second design takes less seat time and directly targets the costly error.',
    },
    {
      title: 'Choosing SAM over ADDIE',
      body: 'A software company is building a simulation of its new CRM for 300 sales reps, but the product UI is still changing weekly. A heavy ADDIE design document would be outdated before sign-off. The ID runs a Savvy Start with product and sales leaders, builds a clickable prototype in two weeks, and iterates with five reps each sprint.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Starting development the day the request arrives.', fix: 'Run at least a light-touch analysis: one stakeholder interview, a look at the performance data, and two conversations with performers.' },
    { mistake: 'Treating ADDIE as a strict waterfall with evaluation only at the end.', fix: 'Build in formative evaluation: prototype reviews, pilots and SME checks during design and development.' },
    { mistake: 'Measuring success by completion rates alone.', fix: 'Agree a behavioural and business measure with the stakeholder during analysis.' },
    { mistake: 'Writing content before designing practice.', fix: 'Design activities and assessments first, then add only the information needed to complete them.' },
  ],
  bestPractices: [
    'Anchor every project to a business metric the sponsor already cares about.',
    'Keep objectives, practice and assessment aligned — check them side by side in your design document.',
    'Prototype early; stakeholders react better to something they can click than to a document.',
    'Separate "nice to know" from "need to know" and move nice-to-know into job aids or references.',
    'Plan evaluation during design, not after launch.',
  ],
  interviewQuestions: [
    {
      q: 'How would you explain instructional design to a business leader?',
      a: 'It is how we make sure learning investment changes on-the-job performance. We start with the business result you care about, find out what people need to do differently and why they are not doing it, then design the shortest path — training or otherwise — and measure whether performance improved.',
    },
    {
      q: 'Walk me through ADDIE and tell me its weaknesses.',
      a: 'Analysis, Design, Development, Implementation, Evaluation, each producing a deliverable. Its weakness is that, run as a strict waterfall, stakeholders see nothing tangible until late and changes are expensive. I mitigate that with prototypes and pilots, or use SAM when requirements are unstable.',
    },
    {
      q: 'When would you choose SAM instead of ADDIE?',
      a: 'When requirements are uncertain or likely to change, when the solution is highly interactive, or when stakeholders respond better to prototypes than documents. I would stay with documented ADDIE when formal sign-off or regulatory traceability is required.',
    },
  ],
  assignmentId: 'asg-tna-support',
  questions: [
    {
      id: 'q-id1-1',
      type: 'single',
      difficulty: 'beginner',
      competency: 'instructional-design',
      stem: 'In a corporate context, what is the primary goal of instructional design?',
      options: [
        { id: 'a', text: 'To produce engaging courses that employees enjoy' },
        { id: 'b', text: 'To improve on-the-job performance that contributes to business results' },
        { id: 'c', text: 'To ensure every employee completes mandatory training' },
        { id: 'd', text: 'To convert existing documents into eLearning' },
      ],
      answer: 'b',
      explanation:
        'Engagement and completion are useful signals, but corporate ID exists to change performance in ways that improve a business outcome. A course people enjoy but that changes nothing has failed.',
    },
    {
      id: 'q-id1-2',
      type: 'ordering',
      difficulty: 'beginner',
      competency: 'instructional-design',
      stem: 'Put the ADDIE phases in order.',
      items: [
        { id: 'a', text: 'Analysis' },
        { id: 'd', text: 'Design' },
        { id: 'v', text: 'Development' },
        { id: 'i', text: 'Implementation' },
        { id: 'e', text: 'Evaluation' },
      ],
      explanation: 'ADDIE = Analysis, Design, Development, Implementation, Evaluation. Formative evaluation should also happen throughout.',
    },
    {
      id: 'q-id1-3',
      type: 'matching',
      difficulty: 'beginner',
      competency: 'instructional-design',
      stem: 'Match each ADDIE phase to its typical deliverable.',
      pairs: [
        { id: 'a', left: 'Analysis', right: 'Training Needs Analysis report' },
        { id: 'd', left: 'Design', right: 'Instructional Design Document' },
        { id: 'v', left: 'Development', right: 'Storyboards and built eLearning' },
        { id: 'e', left: 'Evaluation', right: 'Report on behaviour and business impact' },
      ],
      explanation: 'Each phase produces a concrete deliverable that is reviewed before the next phase relies on it.',
    },
    {
      id: 'q-id1-4',
      type: 'truefalse',
      difficulty: 'beginner',
      competency: 'instructional-design',
      stem: 'In ADDIE, evaluation should only happen after the training has been implemented.',
      answer: false,
      explanation:
        'Summative evaluation happens after implementation, but formative evaluation — prototype reviews, SME checks, pilots — should happen throughout design and development.',
    },
    {
      id: 'q-id1-5',
      type: 'single',
      difficulty: 'intermediate',
      competency: 'instructional-design',
      stem: 'Which situation is the strongest case for using SAM instead of a document-heavy ADDIE approach?',
      options: [
        { id: 'a', text: 'A regulator requires a traceable design sign-off before rollout' },
        { id: 'b', text: 'The product being trained is still changing and stakeholders struggle to review documents' },
        { id: 'c', text: 'A fixed-price vendor contract needs a detailed specification' },
        { id: 'd', text: 'The content is a short, stable policy update' },
      ],
      answer: 'b',
      explanation:
        'SAM uses rapid prototypes and iteration, which suits changing requirements and stakeholders who react better to something tangible. Regulatory traceability and fixed-price contracts favour documented ADDIE.',
    },
    {
      id: 'q-id1-6',
      type: 'scenario',
      difficulty: 'intermediate',
      competency: 'instructional-design',
      context:
        'A sales director emails you: "Our reps don\'t know the new pricing model. Please turn this 60-slide pricing deck into an eLearning by next month."',
      stem: 'What is the most professional first response?',
      options: [
        { id: 'a', text: 'Agree and start converting the slides to meet the deadline' },
        { id: 'b', text: 'Decline because slide conversion is not good instructional design' },
        { id: 'c', text: 'Ask for a short call to understand which pricing mistakes reps make and what business impact it has' },
        { id: 'd', text: 'Send a survey to all reps asking what training they want' },
      ],
      answer: 'c',
      explanation:
        'A short discovery call keeps the relationship positive while focusing on performance: which mistakes, how often, what they cost. That information may show that a pricing calculator or job aid solves most of the problem faster than an eLearning.',
    },
    {
      id: 'q-id1-7',
      type: 'multi',
      difficulty: 'intermediate',
      competency: 'instructional-design',
      stem: 'Which THREE are core principles of professional instructional design?',
      options: [
        { id: 'a', text: 'Alignment of objectives, practice and assessment' },
        { id: 'b', text: 'Decisions based on analysis of learners, tasks and data' },
        { id: 'c', text: 'Including all available content so nothing is missed' },
        { id: 'd', text: 'Iteration and testing with real learners' },
        { id: 'e', text: 'Using the latest authoring tool for every project' },
      ],
      answers: ['a', 'b', 'd'],
      explanation:
        'Alignment, evidence and iteration are the core principles. Including all content creates cognitive overload, and tools are chosen per need, not by default.',
    },
    {
      id: 'q-id1-8',
      type: 'fill',
      difficulty: 'beginner',
      competency: 'instructional-design',
      stem: 'In SAM, the initial collaborative workshop with stakeholders and SMEs is called the ______ Start.',
      accepted: ['Savvy', 'Savvy Start'],
      explanation: 'The Savvy Start is a short, intensive workshop where the team brainstorms, sketches and prototypes before committing to a design.',
    },
    {
      id: 'q-id1-9',
      type: 'single',
      difficulty: 'intermediate',
      competency: 'instructional-design',
      stem: 'Why is employee time often the largest hidden cost of training?',
      options: [
        { id: 'a', text: 'Because authoring tool licences are cheap' },
        { id: 'b', text: 'Because every hour of seat time is multiplied by the number of learners and taken away from productive work' },
        { id: 'c', text: 'Because employees are paid more during training' },
        { id: 'd', text: 'Because LMS hosting is charged by the hour' },
      ],
      answer: 'b',
      explanation: 'A two-day course for 500 people consumes 1,000 working days. Trimming unnecessary content is one of the biggest savings an ID can deliver.',
    },
    {
      id: 'q-id1-10',
      type: 'decision',
      difficulty: 'advanced',
      competency: 'instructional-design',
      context:
        'Your design document lists the objective "Loan officers will reject applications missing income verification." The draft assessment asks learners to list the five documents required by policy.',
      stem: 'What is the main design problem?',
      options: [
        { id: 'a', text: 'The assessment has too few questions' },
        { id: 'b', text: 'The assessment measures recall, while the objective requires a judgement on real applications — they are misaligned' },
        { id: 'c', text: 'The objective should be shortened' },
        { id: 'd', text: 'There is no problem; recall is a prerequisite for performance' },
      ],
      answer: 'b',
      explanation:
        'Alignment requires the assessment to mirror the objective. Learners should review realistic applications and decide to approve or reject — that is the performance the business needs.',
    },
    {
      id: 'q-id1-11',
      type: 'truefalse',
      difficulty: 'beginner',
      competency: 'instructional-design',
      stem: 'A professional instructional designer may recommend a non-training solution, such as a job aid or process change.',
      answer: true,
      explanation: 'If analysis shows the cause is a tool, process or management issue, training will not fix it. Recommending the right intervention is part of the job.',
    },
  ],
  caseStudyReferences: ['cs-customer-support'],
  keyTakeaways: [
    'Instructional design exists to improve performance and business results, not to produce content.',
    'ADDIE structures work into phases with deliverables; SAM favours rapid prototypes and iteration.',
    'Design practice and assessment before content, and keep them aligned with objectives.',
    'Analyse before you build — sometimes the right answer is not training.',
  ],
  references: [
    { citation: 'Branson, R. et al. (1975). Interservice Procedures for Instructional Systems Development — origin of the ADDIE model.', kind: 'framework' },
    { citation: 'Allen, M. (2012). Leaving ADDIE for SAM. ASTD Press.', kind: 'book' },
    { citation: 'Dick, W., Carey, L. & Carey, J. The Systematic Design of Instruction.', kind: 'book' },
    { citation: 'Design-practice-first sequencing and the time-cost guidance are this academy\'s practitioner recommendations.', kind: 'recommendation' },
  ],
};
