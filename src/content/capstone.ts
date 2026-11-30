import type { CaseInput } from './cases/types';

/**
 * Capstone: "Become the L&D Project Owner".
 * Runs on the same simulation engine as case studies, with an unexpected
 * event injected at the start of every stage after the first.
 */
export const CAPSTONE: CaseInput = {
  id: 'capstone',
  number: 99,
  title: 'Become the L&D Project Owner',
  company: 'Meridian Health Logistics',
  industry: 'Healthcare logistics',
  difficulty: 'expert',
  estimatedMinutes: 75,
  prerequisitePaths: ['p2-tna', 'p3-action-mapping', 'p7-project-management'],
  summary:
    'A 2,000-person company has performance problems across several departments. The CEO has made you responsible for transforming its learning strategy in 90 days.',
  background:
    'Meridian Health Logistics distributes medical supplies to 340 hospitals. It runs warehouses, a transport fleet, a customer service centre and an inside-sales team. Growth of 30% in two years has stretched every function.',
  orgStructure:
    'CEO → Executive Sponsor (COO Elena Fischer) → Heads of Warehousing (Ken Ito), Customer Service (Grace Adebayo) and Sales (Victor Hale). You lead a team of five: two IDs (one junior), one developer, one LMS administrator and one learning coordinator. SMEs exist in each department.',
  challenge:
    'Order picking errors have risen to 2.9% (target 1%), customer complaints are up 45%, and new sales reps take 7 months to become productive. Each department head believes their problem is the most urgent and wants "a training programme".',
  constraints: [
    '90 days to show measurable progress to the executive team.',
    'Budget: $250,000.',
    'Team of five, one of them junior.',
    'Warehouses run 24/7 in three shifts.',
    'The organisation has no learning strategy and an under-used LMS.',
  ],
  startingBudget: 250000,
  timelineDays: 90,
  initialData: [
    ['Department', 'Headcount', 'Key metric', 'Current', 'Target'],
    ['Warehousing', '1,150', 'Picking error rate', '2.9%', '1.0%'],
    ['Customer Service', '220', 'Complaints / month', '610', '350'],
    ['Inside Sales', '90', 'Months to productivity', '7', '4'],
    ['Transport', '380', 'On-time delivery', '94%', '96%'],
  ],
  stakeholders: [
    { id: 'cap-elena', name: 'Elena Fischer', title: 'COO / Executive Sponsor', personality: 'Calm, strategic.', goals: 'Visible operational improvement for the board.', concerns: 'Busy initiatives without impact.', communicationStyle: 'One hard question, then silence.', hiddenPriority: 'Will fund L&D long-term only if this shows business impact.' },
    { id: 'cap-ken', name: 'Ken Ito', title: 'Head of Warehousing', personality: 'Blunt, operational.', goals: 'Cut picking errors.', concerns: 'Losing pickers from the floor.', communicationStyle: 'Short, data-light.', hiddenPriority: 'Scanner hardware is failing and he has not told the COO.' },
    { id: 'cap-grace', name: 'Grace Adebayo', title: 'Head of Customer Service', personality: 'Collaborative, anxious.', goals: 'Reduce complaints.', concerns: 'Being blamed for warehouse errors.', communicationStyle: 'Detailed, emotional.', hiddenPriority: 'Most complaints are caused by wrong deliveries, not service.' },
    { id: 'cap-victor', name: 'Victor Hale', title: 'Head of Sales', personality: 'Charismatic, demanding.', goals: 'Faster ramp-up of reps.', concerns: 'Missing revenue targets.', communicationStyle: 'Big asks, little detail.', hiddenPriority: 'Wants a branded "Sales Academy" for his profile.' },
  ],
  stages: [
    {
      id: 'c1',
      title: 'Stage 1 — Understand the business & set priorities',
      brief: 'Day 1. Three department heads each want a training programme. You cannot do everything. Investigate and set priorities with the sponsor.',
      investigations: [
        {
          id: 'ci-link', label: 'Trace customer complaints to their root category', source: 'CRM complaint data', cost: { days: 2 }, value: 'critical',
          why: 'Problems in one department often originate in another. Tracing causes across functions finds the highest-leverage priority.',
          reveal: { title: 'Complaints start in the warehouse', body: '64% of complaints relate to wrong or missing items — picking errors. Only 18% relate to how service agents handled the call.', data: [['Complaint category', 'Share'], ['Wrong / missing item', '64%'], ['Late delivery', '12%'], ['Agent handling', '18%'], ['Billing', '6%']] },
        },
        {
          id: 'ci-cost', label: 'Ask Finance for the cost of each problem', source: 'Finance', cost: { days: 1 }, value: 'critical',
          why: 'Prioritising by business cost makes trade-offs defensible to executives.',
          reveal: { title: 'Cost of the problems', body: 'Picking errors: ~$3.2M/year (returns, re-delivery, credits). Slow sales ramp-up: ~$1.1M/year in delayed margin. Complaint handling overhead: ~$0.4M/year.' },
        },
        {
          id: 'ci-lms', label: 'Audit all existing courses in the LMS', source: 'LMS', cost: { days: 3 }, value: 'low',
          why: 'Useful eventually, but an LMS audit does not help you prioritise business problems this week.',
          reveal: { title: 'LMS audit', body: '212 courses, 70% not opened in a year. Interesting, not urgent.' },
        },
      ],
      decisions: [
        {
          id: 'cd-priority', prompt: 'How do you set priorities for the first 90 days?', competency: 'business-analysis',
          hint: 'Prioritise by business impact and causal links between departments, then agree with the sponsor.',
          options: [
            { id: 'a', label: 'Start three training programmes in parallel to keep every head happy.', score: 2, effects: { budget: -60000, quality: -12, trust: 4 }, consequence: 'Your team of five is spread across three builds; none is analysed properly.', explanation: 'Spreading thin satisfies everyone briefly and delivers nothing well. Portfolio management means choosing.' },
            { id: 'b', label: 'Propose to Elena: priority 1 is warehouse picking accuracy (largest cost, also drives 64% of complaints); priority 2 is sales ramp-up; customer service agent training is deferred because most complaints originate upstream.', score: 10, requires: 'ci-link', effects: { trust: 10, impact: 12, quality: 6 }, consequence: 'Elena: "That\'s the first time anyone connected those dots." She backs the priorities in the exec meeting.', explanation: 'You prioritised by business cost and causal linkage, and gave the sponsor a defensible rationale. Fixing the upstream problem also reduces complaints.' },
            { id: 'c', label: 'Start with Sales because Victor is the most senior and vocal.', score: 3, effects: { trust: -4, impact: -8 }, consequence: 'Victor is delighted; warehouse errors continue to drive complaints.', explanation: 'Volume of advocacy is not a prioritisation criterion.' },
          ],
        },
      ],
    },
    {
      id: 'c2',
      title: 'Stage 2 — Training Needs Analysis in the warehouse',
      brief: 'Diagnose why picking errors have risen.',
      event: { id: 'ce-budget', title: 'Unexpected: budget cut', body: 'Finance announces a 20% reduction in all discretionary budgets. Your budget drops by $50,000.', effects: { budget: -50000 } },
      investigations: [
        {
          id: 'ci-floor', label: 'Observe picking on all three shifts', source: 'Floor observation', cost: { days: 3 }, value: 'critical',
          why: 'Observation reveals environmental causes that interviews miss.',
          reveal: { title: 'What you see on the floor', body: '30% of handheld scanners fail to read labels at least once per hour; pickers then key in codes manually, where most errors occur. Night shift has twice the error rate and no team lead present after 02:00. New pickers (40% of staff) shadow for one day only.' },
        },
        {
          id: 'ci-errors', label: 'Analyse error data by shift, tenure and product zone', source: 'WMS data', cost: { days: 2 }, value: 'critical',
          why: 'Segmenting error data locates where the problem is concentrated.',
          reveal: { title: 'Error patterns', body: 'Manual key-in errors account for 58% of mistakes. Pickers under 3 months tenure make 2.4× more errors. Look-alike products in zone C account for 21%.' },
        },
      ],
      decisions: [
        {
          id: 'cd-rca', prompt: 'What intervention mix do you recommend for warehouse errors?', competency: 'tna',
          hint: 'Map each cause to the right owner. Training only solves the skill part.',
          options: [
            { id: 'a', label: 'A full-day picking accuracy course for all 1,150 warehouse staff.', score: 2, effects: { budget: -90000, days: 10, impact: -10 }, consequence: 'Scanners still fail; errors barely move.', explanation: 'Training cannot fix failing hardware or missing supervision.' },
            { id: 'b', label: 'Non-training: replace failing scanners (Ken/IT), separate look-alike products in zone C, add a night-shift lead. Training: a structured 5-day onboarding with practice for new pickers, and a manual key-in check routine job aid.', score: 10, requires: 'ci-floor', effects: { budget: -30000, impact: 15, quality: 10, trust: 6 }, consequence: 'Ken admits the scanner problem to Elena, who funds replacements from the operations budget.', explanation: 'A precise diagnosis splits the solution between operations and L&D, putting your shrinking budget where it changes performance.' },
            { id: 'c', label: 'Tell Ken it\'s a hardware problem and close the request.', score: 4, effects: { trust: -6, impact: 2 }, consequence: 'Scanners get fixed, but new pickers still make 2.4× more errors.', explanation: 'There is a real onboarding skill gap too; walking away leaves it unaddressed.' },
          ],
        },
      ],
    },
    {
      id: 'c3',
      title: 'Stage 3 — Action map & solution design',
      brief: 'Design the new-picker onboarding and the sales ramp-up solution.',
      event: { id: 'ce-sme', title: 'Unexpected: SME resigns', body: 'Your warehouse SME, the senior trainer who knows every picking procedure, resigns with two weeks\' notice.', effects: { days: 3, quality: -4 } },
      investigations: [
        {
          id: 'ci-best', label: 'Identify the three most accurate pickers and record how they work', source: 'Top performers', cost: { days: 2 }, value: 'critical',
          why: 'Exemplary performers can replace a single SME and show what "good" looks like.',
          reveal: { title: 'Expert routines', body: 'Top pickers verify the product image on screen before scanning, read the last 4 digits aloud when keying in manually, and do a 10-second tote check before sealing.' },
        },
      ],
      decisions: [
        {
          id: 'cd-sme', prompt: 'How do you respond to the SME\'s resignation?', competency: 'sme-management',
          hint: 'Capture knowledge fast and spread dependence across several people.',
          options: [
            { id: 'a', label: 'Pause design until a replacement trainer is hired.', score: 2, effects: { days: 30, trust: -6 }, consequence: 'Hiring takes 2 months; your 90 days evaporate.', explanation: 'Single points of failure should be mitigated, not waited out.' },
            { id: 'b', label: 'Book four recorded knowledge-capture sessions in the SME\'s notice period, validate with the three top pickers, and appoint a shift lead as the ongoing reviewer.', score: 10, requires: 'ci-best', effects: { quality: 8, days: 2 }, consequence: 'Knowledge is captured and validated by people who do the job daily.', explanation: 'You turned a risk into a stronger SME model: documented expertise plus practitioner validation.' },
            { id: 'c', label: 'Write the content yourself from the procedure manual.', score: 4, effects: { quality: -6 }, consequence: 'The manual is outdated; pickers spot errors in the pilot.', explanation: 'Documentation rarely reflects how expert work is really done.' },
          ],
        },
        {
          id: 'cd-design', prompt: 'Which design do you choose for new-picker onboarding?', competency: 'action-mapping',
          hint: 'Practise the expert routines in the real environment, with support at the point of work.',
          options: [
            { id: 'a', label: 'A 90-minute eLearning on warehouse procedures.', score: 3, effects: { budget: -15000, quality: -6 }, consequence: 'Pickers pass the quiz and still mis-key codes.', explanation: 'The critical actions are physical routines that need on-the-floor practice.' },
            { id: 'b', label: '5-day structured onboarding: daily floor practice of the 3 expert routines with a buddy, accuracy checks at day 3 and 5, scanner-side job aid, and a 15-minute shift-lead coaching huddle weekly.', score: 10, effects: { budget: -25000, quality: 12, impact: 10 }, consequence: 'Ken likes that pickers are productive from day 2.', explanation: 'Practice mirrors the job, support sits at the point of work, and supervisors reinforce it.' },
            { id: 'c', label: 'A classroom day covering everything the old trainer used to teach.', score: 4, effects: { budget: -20000, days: 4 }, consequence: 'Night-shift pickers can\'t attend.', explanation: 'Classroom on a 24/7 operation is hard to schedule and still lacks real practice.' },
          ],
        },
      ],
    },
    {
      id: 'c4',
      title: 'Stage 4 — Plan the project & run kickoffs',
      brief: 'Build the plan for both workstreams and kick them off.',
      event: { id: 'ce-exec', title: 'Unexpected: new executive requirement', body: 'The CEO announces that all managers must complete a new "Leading with Data" programme this quarter — and asks L&D to deliver it.', effects: { trust: -2 } },
      investigations: [
        {
          id: 'ci-capacity', label: 'Map your team\'s capacity for the next 10 weeks', source: 'Team resource plan', cost: { days: 1 }, value: 'critical',
          why: 'You cannot negotiate a new demand without knowing your capacity.',
          reveal: { title: 'Capacity', body: 'Your team has ~1,600 hours available. Warehouse and sales workstreams need ~1,300. A custom "Leading with Data" programme would need ~600 more.' },
        },
      ],
      decisions: [
        {
          id: 'cd-newreq', prompt: 'How do you handle the CEO\'s new requirement?', competency: 'stakeholder-management',
          hint: 'Show the capacity trade-off and offer options that meet the CEO\'s intent.',
          options: [
            { id: 'a', label: 'Accept and build it in-house on top of everything else.', score: 2, effects: { quality: -12, days: 15 }, consequence: 'Your team burns out; both priority workstreams slip.', explanation: 'Accepting work beyond capacity guarantees failure somewhere.' },
            { id: 'b', label: 'Show Elena the capacity map; propose licensing an off-the-shelf data-literacy course plus two internal facilitated sessions, protecting the two priority workstreams.', score: 10, requires: 'ci-capacity', effects: { budget: -18000, trust: 8 }, consequence: 'The CEO gets the programme this quarter; your priorities stay intact.', explanation: 'Build-vs-buy decisions and transparent capacity data let you meet executive intent without derailing priorities.' },
            { id: 'c', label: 'Decline — L&D is at capacity.', score: 3, effects: { trust: -12 }, consequence: 'The CEO asks Elena why L&D said no.', explanation: 'A flat no to the CEO without options damages L&D\'s standing.' },
          ],
        },
        {
          id: 'cd-kickoff', prompt: 'How do you kick off the warehouse workstream?', competency: 'project-management',
          hint: 'Clarify goal, scope, roles, milestones, review turnaround and risks with all three shifts represented.',
          options: [
            { id: 'a', label: 'A kickoff with Ken, shift leads from all three shifts, IT and your team: goal (errors 2.9% → 1.5% in 90 days), scope, RACI, milestones, review turnaround, RAID log.', score: 10, effects: { trust: 6, quality: 6 }, consequence: 'Night-shift leads feel included for the first time.', explanation: 'A structured, inclusive kickoff prevents misalignment and builds ownership.' },
            { id: 'b', label: 'A quick chat with Ken only.', score: 4, effects: { trust: -2 }, consequence: 'Shift leads hear about the project from pickers.', explanation: 'The people who must reinforce the change were not engaged.' },
          ],
        },
      ],
    },
    {
      id: 'c5',
      title: 'Stage 5 — Manage SMEs, approvals & your team',
      brief: 'Development is under way on both workstreams.',
      event: { id: 'ce-approval', title: 'Unexpected: content approval delayed', body: 'Victor has not reviewed the sales storyboards for 12 days. His deadline was 3 days. Meanwhile, Aisha (your junior ID) reports "on track" but her sales scenarios are half-built.', effects: { days: 6 } },
      investigations: [
        {
          id: 'ci-aisha', label: 'Have a private 1:1 with Aisha about her workload', source: 'Your junior ID', cost: { days: 0 }, value: 'critical',
          why: 'Team members who say "on track" while blocked need a safe space to tell you.',
          reveal: { title: 'What Aisha tells you', body: 'Victor\'s sales SME keeps changing the scenarios and Aisha did not want to look incapable by escalating. She is two weeks behind.' },
        },
      ],
      decisions: [
        {
          id: 'cd-approval', prompt: 'How do you unblock Victor\'s approval?', competency: 'stakeholder-management',
          hint: 'Make it easy to approve and make the cost of delay visible.',
          options: [
            { id: 'a', label: 'Book a 30-minute walkthrough with Victor, highlight 5 decisions you need from him, and state that each further week of delay moves launch by a week.', score: 10, effects: { trust: 6, days: -3 }, consequence: 'Victor approves in the meeting with two small changes.', explanation: 'A focused walkthrough reduces the reviewer\'s effort; making the trade-off explicit creates urgency.' },
            { id: 'b', label: 'Launch without approval.', score: 1, effects: { trust: -15, quality: -5 }, consequence: 'Victor publicly rejects the programme.', explanation: 'Bypassing approval destroys sponsorship.' },
            { id: 'c', label: 'Keep sending reminder emails.', score: 3, effects: { days: 7 }, consequence: 'Another week passes.', explanation: 'Repeating what is not working is not escalation.' },
          ],
        },
        {
          id: 'cd-team', prompt: 'How do you support Aisha?', competency: 'leadership',
          hint: 'Address the blocker and the behaviour, privately and constructively.',
          options: [
            { id: 'a', label: 'Use SBI feedback privately about the status reporting, agree a change-control rule with the sales SME, pair her with the senior ID for SME sessions for two weeks, and set a weekly check-in.', score: 10, requires: 'ci-aisha', effects: { quality: 8, trust: 4 }, consequence: 'Aisha catches up and starts flagging risks early.', explanation: 'You solved the system problem (SME changes), gave specific feedback and built her capability.' },
            { id: 'b', label: 'Reassign her scenarios to the senior ID.', score: 4, effects: { quality: 2 }, consequence: 'The work gets done; Aisha\'s confidence drops further.', explanation: 'Rescuing the work without developing the person creates long-term dependence.' },
            { id: 'c', label: 'Raise it in the team stand-up as a warning to everyone.', score: 1, effects: { trust: -8 }, consequence: 'Aisha is embarrassed; the team stops reporting problems.', explanation: 'Public criticism discourages honest status reporting.' },
          ],
        },
      ],
    },
    {
      id: 'c6',
      title: 'Stage 6 — Development & quality',
      brief: 'Final build before pilot.',
      event: { id: 'ce-dev', title: 'Unexpected: development resource shortage', body: 'Your developer goes on unplanned medical leave for three weeks.', effects: { days: 5 } },
      investigations: [],
      decisions: [
        {
          id: 'cd-dev', prompt: 'How do you keep delivery on track?', competency: 'project-management',
          hint: 'Re-prioritise by impact; use simpler formats where the design allows.',
          options: [
            { id: 'a', label: 'Re-plan: warehouse materials are mostly job aids and floor guides (build in-house in a rapid tool), use contingency for a contractor on the sales scenarios, update the RAID log and inform Elena.', score: 10, effects: { budget: -12000, trust: 4 }, consequence: 'Warehouse pilot holds its date; sales slips one week with sponsor agreement.', explanation: 'Prioritised, transparent re-planning with deliberate use of contingency.' },
            { id: 'b', label: 'Ask the team to work weekends for three weeks.', score: 3, effects: { quality: -6, trust: -4 }, consequence: 'Mistakes creep in; morale drops.', explanation: 'Sustained overtime is a short-term patch that harms quality and people.' },
            { id: 'c', label: 'Say nothing and hope the developer returns early.', score: 1, effects: { days: 15, trust: -10 }, consequence: 'Both workstreams slip without warning.', explanation: 'Unmanaged risks become surprises for sponsors.' },
          ],
        },
      ],
    },
    {
      id: 'c7',
      title: 'Stage 7 — Pilot & launch',
      brief: 'The warehouse onboarding pilots on two shifts.',
      event: { id: 'ce-scores', title: 'Unexpected: poor assessment scores', body: 'Day-5 accuracy checks show only 55% of pilot pickers meet the 99% accuracy standard.', effects: { impact: -4 } },
      investigations: [
        {
          id: 'ci-pilotdata', label: 'Break down failed accuracy checks by error type', source: 'Pilot assessment data', cost: { days: 1 }, value: 'critical',
          why: 'Assessment data shows exactly where the design is not working.',
          reveal: { title: 'Pilot failure analysis', body: '80% of failures happen in zone C look-alike products — which have not yet been physically separated because the operations change is delayed. Buddies on night shift skipped the tote-check routine.' },
        },
      ],
      decisions: [
        {
          id: 'cd-pilot', prompt: 'What do you do with the pilot results?', competency: 'evaluation',
          hint: 'Find out whether the problem is the training, the environment or the reinforcement.',
          options: [
            { id: 'a', label: 'Add a day of classroom theory.', score: 2, effects: { budget: -10000, days: 3 }, consequence: 'Scores do not improve.', explanation: 'The failures are environmental and reinforcement-related, not knowledge.' },
            { id: 'b', label: 'Escalate the delayed zone C change to Ken with the data, brief night-shift buddies on the tote check, add a zone C look-alike drill, then re-check.', score: 10, requires: 'ci-pilotdata', effects: { impact: 10, quality: 6 }, consequence: 'Re-check pass rate rises to 91%.', explanation: 'Using assessment data to separate environmental, reinforcement and design causes is mature evaluation practice.' },
            { id: 'c', label: 'Lower the standard to 95% so more people pass.', score: 1, effects: { quality: -12 }, consequence: 'More people pass; errors stay high.', explanation: 'Lowering the bar hides the problem.' },
          ],
        },
      ],
    },
    {
      id: 'c8',
      title: 'Stage 8 — Drive adoption',
      brief: 'Sales ramp-up programme is live.',
      event: { id: 'ce-engagement', title: 'Unexpected: low learner engagement', body: 'Only 35% of new sales reps are completing the weekly practice scenarios. Reps say "my manager just wants me on the phone".', effects: { impact: -4 } },
      investigations: [],
      decisions: [
        {
          id: 'cd-engage', prompt: 'How do you raise engagement in the sales programme?', competency: 'leadership',
          hint: 'Engagement follows what managers reinforce and what is measured.',
          options: [
            { id: 'a', label: 'Add badges and a leaderboard.', score: 4, effects: { impact: 2 }, consequence: 'A small bump among already-engaged reps.', explanation: 'Gamification cannot overcome a manager signal that practice is not valued.' },
            { id: 'b', label: 'Work with Victor to add scenario practice to sales managers\' weekly 1:1 agenda, show managers early data that practising reps book more meetings, and protect a 45-minute weekly practice slot.', score: 10, effects: { impact: 12, trust: 6 }, consequence: 'Completion rises to 82% in three weeks.', explanation: 'Manager reinforcement and protected time are the strongest drivers of learning transfer.' },
            { id: 'c', label: 'Make the scenarios mandatory with compliance reminders.', score: 3, effects: { trust: -4 }, consequence: 'Reps click through without thinking.', explanation: 'Mandates produce completion, not engagement.' },
          ],
        },
      ],
    },
    {
      id: 'c9',
      title: 'Stage 9 — Evaluate & present to the executive team',
      brief: 'Day 88. The executive meeting is in two days.',
      event: { id: 'ce-priority', title: 'Unexpected: business priority change', body: 'Meridian has won a national hospital contract. The CEO says the next quarter\'s priority is onboarding 300 new warehouse staff quickly — and wants your recommendation in the meeting.', effects: { trust: 2 } },
      investigations: [
        {
          id: 'ci-results', label: 'Compile results with comparison data', source: 'WMS, CRM, sales data', cost: { days: 1 }, value: 'critical',
          why: 'A credible executive case requires business results with honest attribution.',
          reveal: { title: '90-day results', body: 'Picking errors: 2.9% → 1.4% (scanner replacement and zone C changes contributed). New-picker error rate now 1.2× experienced pickers (was 2.4×). Wrong-item complaints down 38%. Sales: reps in the new programme booked their first meeting 3 weeks earlier than the previous cohort.', data: [['Metric', 'Before', 'After 90 days'], ['Picking error rate', '2.9%', '1.4%'], ['New vs experienced error ratio', '2.4×', '1.2×'], ['Wrong-item complaints / month', '390', '242'], ['Weeks to first sales meeting', '9', '6']] },
        },
      ],
      decisions: [
        {
          id: 'cd-present', prompt: 'How do you structure the executive presentation?', competency: 'evaluation',
          hint: 'Lead with business results, credit other contributors, and answer the new priority with a recommendation.',
          options: [
            { id: 'a', label: 'One page: results vs targets with honest attribution (operations fixes + onboarding), lessons learned, and a recommendation to scale the 5-day onboarding to the 300 new hires with a cost and timeline.', score: 10, requires: 'ci-results', effects: { trust: 14, impact: 8 }, consequence: 'Elena: "This is how L&D should operate." The CEO approves the scale-up and a permanent learning-strategy role for you.', explanation: 'Executives value concise, credible evidence and a clear recommendation tied to their new priority.' },
            { id: 'b', label: 'A 40-slide deck covering every activity your team completed.', score: 3, effects: { trust: -4 }, consequence: 'The CEO stops you at slide 6: "What changed?"', explanation: 'Activity reports bury the result executives need.' },
            { id: 'c', label: 'Claim training reduced errors by 52%.', score: 2, effects: { trust: -10 }, consequence: 'Ken points out the scanner replacement. Credibility lost.', explanation: 'Over-attribution undermines L&D\'s credibility with executives.' },
          ],
        },
      ],
    },
  ],
  scoringRubric: [
    { criterion: 'Strategic prioritisation', description: 'Prioritised by business cost and causal links across departments.' },
    { criterion: 'Diagnosis', description: 'Separated training from operational causes and assigned owners.' },
    { criterion: 'Design quality', description: 'Practice-based design anchored in expert performance.' },
    { criterion: 'Project & risk control', description: 'Handled budget cuts, resource loss and new demands transparently.' },
    { criterion: 'Leadership', description: 'Developed the team and drove manager reinforcement.' },
    { criterion: 'Executive impact', description: 'Credible evaluation and a forward-looking recommendation.' },
  ],
  modelSolution:
    'A strong Project Owner traces complaints back to warehouse picking errors and prioritises by cost, diagnoses environmental causes (scanners, layout, supervision) alongside a genuine onboarding skill gap, and splits the solution between operations and L&D. They capture knowledge before the SME leaves, design practice around expert routines, protect capacity when new executive demands arrive (buy vs build), unblock approvals with focused walkthroughs, coach their junior designer privately, re-plan transparently when resources disappear, use pilot data to find non-training causes, drive adoption through managers, and present credible results with honest attribution plus a recommendation for the new priority.',
  competencies: ['business-analysis', 'tna', 'action-mapping', 'project-management', 'stakeholder-management', 'sme-management', 'evaluation', 'leadership'],
};
