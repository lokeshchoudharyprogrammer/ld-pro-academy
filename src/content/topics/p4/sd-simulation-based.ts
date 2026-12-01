import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdSimulationBased: TopicInput = {
  id: 'sd-simulation-based',
  pathId: 'p4-solution-design',
  title: 'Simulation-Based Learning',
  description: 'Build high-fidelity software, operational and business simulations—and weigh when the cost and effort are actually justified.',
  difficulty: 'advanced',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['sd-scenario-based', 'sd-solution-architecture'],
  learningObjectives: [
    'Distinguish simulations (dynamic systems, sandboxes, VR/physical rigs) from simpler scenarios.',
    'Match simulation fidelity (low, medium, high) to risk, budget and skill requirements.',
    'Avoid over-engineering expensive VR or 3D simulations when a 2D sandbox or role-play works better.',
  ],
  plainEnglish:
    'A simulation puts learners inside a working model of a real system—like a flight simulator, a cloned CRM sandbox, a live cyber-attack drill, or a multi-quarter business-strategy sim where every decision changes the numbers. Simulations are powerful for high-risk or complex dynamic tasks, but they are expensive to build and maintain—so you only use high fidelity when the risk and payoff justify it.',
  sections: [
    {
      heading: 'Levels of simulation fidelity',
      paragraphs: [
        'Fidelity means how closely the simulation mirrors the real environment. Higher fidelity is not automatically better—for novices, excessive visual realism can actually distract from core decision cues.',
      ],
      table: [
        ['Fidelity level', 'Example', 'Best for & cost'],
        ['Low-fidelity (Paper / tabletop)', 'Tabletop incident drill, clickable wireframe', 'Fast, cheap; great for decision flow and team roles'],
        ['Medium-fidelity (Software sandbox)', 'Cloned CRM/ERP training environment with sample data', 'Software workflows and multi-step transactions; moderate cost'],
        ['High-fidelity (Dynamic / VR / Rig)', 'Flight simulator, VR hazard rig, dynamic business sim', 'High-risk physical tasks, rare emergencies, complex systems; high cost'],
      ],
      callout: { tone: 'warning', text: 'Do not buy VR or 3D simulations just for novelty. Ask: "What physical, spatial or high-hazard skill cannot be practised safely in 2D, a sandbox or live role-play?"' },
    },
    {
      heading: 'When simulations are worth the investment',
      paragraphs: [],
      bullets: [
        'High consequence of error: Safety, medical, aviation, cybersecurity, major financial transactions.',
        'Rare events: Emergencies or system outages that staff rarely see on the job yet must handle flawlessly.',
        'Complex dynamic feedback: Decisions that ripple across time (e.g. supply-chain or budget trade-offs).',
        'Large, stable audience: High upfront build cost amortises across thousands of learners.',
      ],
    },
    {
      heading: 'Guided debriefing makes or breaks a simulation',
      paragraphs: [
        'Just like experiential learning, running a simulation without a structured debrief leaves learners wondering *why* they crashed or failed. Build in clear performance metrics, replayability and coach or system debriefs.',
      ],
    },
  ],
  steps: [
    { title: 'Justify simulation against risk and scale', detail: 'Confirm a simpler scenario, job aid or role-play cannot achieve the same outcome.' },
    { title: 'Select the minimum effective fidelity', detail: 'Choose tabletop, software sandbox or full dynamic/VR based on what cues truly matter.' },
    { title: 'Model realistic rules, data and consequences', detail: 'Base parameters and failure modes on real historical incidents.' },
    { title: 'Add scaffolding for early runs', detail: 'Provide hints or guided mode before unassisted timed runs.' },
    { title: 'Design a structured debrief and replay loop', detail: 'Show causal feedback so learners understand why outcomes occurred and try again.' },
  ],
  examples: [
    {
      title: 'Choosing a software sandbox over animated video',
      body: 'A logistics company needed 900 dispatchers to master a new routing tool where wrong inputs caused delayed trucks. Instead of passive screen-capture videos, L&D partnered with IT to spin up a cloned training sandbox loaded with 12 realistic messy orders (including weather delays and driver hour limits). Dispatchers practised rerouting live with zero risk to real freight, cutting go-live errors sharply.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Commissioning expensive VR for a soft-skill or desktop task that a role-play or 2D scenario handles better.', fix: 'Use VR only when 3D spatial awareness, physical hazard or equipment muscle memory is essential.' },
    { mistake: 'Building a software simulation by taking static screenshots of a UI that changes every month.', fix: 'Use a live training sandbox or lightweight annotated guides when UI updates frequently.' },
    { mistake: 'Skipping the post-simulation debrief.', fix: 'Always pair simulation runs with causal feedback and replay.' },
  ],
  bestPractices: [
    'Match *functional* fidelity (accurate decisions and consequences) before chasing *visual* fidelity (3D graphics).',
    'Start novices with guided runs before throwing them into full-speed, multi-variable chaos.',
    'Check IT/maintenance costs upfront—especially for software sandboxes and VR headsets.',
  ],
  interviewQuestions: [
    { q: 'How do you decide whether a problem justifies a high-fidelity simulation or VR?', a: 'I look at consequence of error, whether the real environment is too dangerous or expensive to practise in, whether 3D spatial or dynamic system feedback is essential, and audience scale. If a 2D scenario, sandbox or role-play builds the same decision skill for 10% of the cost, I choose the simpler option.' },
    { q: 'What is the difference between visual fidelity and functional fidelity?', a: 'Visual fidelity is how realistic the graphics look; functional fidelity is how accurately the simulation models real cues, rules and consequences. Functional fidelity drives learning far more than photorealistic graphics.' },
  ],
  questions: [
    mc('q-sd-sb-1', 'beginner', C, 'When is high-fidelity Simulation-Based Learning most justified?', ['For teaching a simple 3-field web form', 'For high-risk, rare or dynamic tasks where mistakes in real life are dangerous or very costly', 'Whenever budget is unlimited', 'To replace all job aids'], 1, 'High risk, rare emergencies and complex dynamic systems justify simulation investment.'),
    tf('q-sd-sb-2', 'beginner', C, 'Higher visual realism (3D graphics) always produces better learning outcomes for novices.', false, 'Excessive visual detail can distract novices; functional fidelity (accurate cues and consequences) matters more.'),
    mc('q-sd-sb-3', 'intermediate', C, 'Which simulation format is best for 500 staff learning a complex new ERP workflow?', ['A 3D VR headset programme', 'A cloned software training sandbox with realistic sample data', 'A paper crossword', 'A 60-minute podcast'], 1, 'A software sandbox lets staff practise real workflows safely without risking live customer data.'),
    multi('q-sd-sb-4', 'intermediate', C, 'Which THREE factors justify investing in a simulation?', ['High safety, financial or compliance consequence of error', 'Rare emergencies that staff seldom see live', 'Large audience size that amortises build cost', 'Desire to win a design award for 3D graphics'], [0, 1, 2], 'Risk, rarity and scale justify simulation cost—never novelty alone.'),
    match('q-sd-sb-5', 'intermediate', C, 'Match each fidelity level to a fitting example.', [['Low fidelity', 'Tabletop cybersecurity incident drill'], ['Medium fidelity', 'Cloned CRM sandbox with realistic messy tickets'], ['High fidelity', 'VR or physical rig for high-voltage switching']], 'Choose the lowest fidelity that still captures the critical cues and actions.'),
    fill('q-sd-sb-6', 'beginner', C, 'How accurately a simulation models real-world rules, cues and consequences—rather than just graphics—is called ______ fidelity.', ['functional'], 'Functional fidelity drives transfer far more than decorative visual polish.'),
    order('q-sd-sb-7', 'intermediate', C, 'Order the steps to design Simulation-Based Learning.', ['Justify simulation against risk, rarity and scale', 'Select minimum effective fidelity', 'Model realistic rules and historical failure modes', 'Add scaffolding for early runs', 'Build a structured debrief and replay loop'], 'Justify cost, pick fidelity, model real rules, scaffold novices, and debrief.'),
    dec('q-sd-sb-8', 'decision', 'advanced', C, 'A vendor pitches a $180k VR simulation for teaching office managers how to run 1-on-1 performance reviews.', 'What should you advise?', ['Buy the VR simulation immediately', 'Decline VR and use structured live role-play with peer/coach feedback and realistic prep scenarios at a fraction of the cost', 'Use a 50-question multiple-choice test', 'Cancel 1-on-1 training'], 1, 'Interpersonal 1-on-1s do not require 3D spatial/hazard simulation; live role-play is more natural and far cheaper.'),
    tf('q-sd-sb-9', 'intermediate', C, 'Running a simulation without a debrief or causal feedback limits how much learners actually learn from mistakes.', true, 'Debriefs help learners connect their choices to the underlying system rules.'),
    dec('q-sd-sb-10', 'case', 'advanced', C, 'A team built a screenshot-based software simulation in an authoring tool, but the SaaS vendor updates the UI every 3 weeks.', 'What maintenance problem will occur?', ['None—screenshots auto-update', 'The simulation will constantly break and require costly recapturing; a live sandbox or annotated guide is far more sustainable', 'Learners will learn faster', 'SCORM files will shrink'], 1, 'Static screenshot simulations break rapidly on fast-changing SaaS tools.'),
  ],
  caseStudyReferences: ['cs-cybersecurity', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Use simulations when risk, rarity, dynamic systems or scale justify the build and maintenance cost.',
    'Prioritise functional fidelity (accurate cues and consequences) over expensive 3D visual polish.',
    'Always pair simulation runs with scaffolding for novices and a structured debrief.',
  ],
  references: [
    { citation: 'Alessi, S. M. & Trollip, S. R. (2001). Multimedia for Learning: Methods and Development (3rd ed.). Allyn & Bacon.', kind: 'book' },
    { citation: 'Salas, E., Wildman, J. L. & Piccolo, R. F. (2009). Using simulation-based training to enhance management education. Academy of Management Learning & Education, 8(4), 559–573.', kind: 'framework' },
  ],
};
