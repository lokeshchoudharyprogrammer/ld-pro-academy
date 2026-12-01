import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const tnaReport: TopicInput = {
  id: 'tna-report',
  pathId: 'p2-tna',
  title: 'Training Needs Assessment Report',
  description: 'Structure an executive-ready TNA report that states the business problem, evidence, root causes, and clear training and non-training recommendations.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-performance-gap', 'tna-root-cause'],
  learningObjectives: [
    'Structure a concise, decision-oriented TNA report that busy leaders actually read.',
    'Present triangulated evidence, root causes and both training and non-training recommendations with owners.',
    'Define success metrics and next steps for sponsor sign-off.',
  ],
  plainEnglish:
    'A great analysis is wasted if it sits in a 40-page document nobody reads. A strong TNA Report reads like an executive decision memo: here is the business gap, here is what the evidence showed, here are the root causes (both skill and system), and here is the prioritised action plan with owners, effort and success measures.',
  sections: [
    {
      heading: 'The 6-part executive TNA report structure',
      paragraphs: [],
      table: [
        ['Section', 'What goes in it', 'Target length'],
        ['1. Executive summary', 'Business goal, key findings, top 3 recommendations and expected impact', '0.5–1 page'],
        ['2. Business & performance gap', 'Baseline vs target metrics, affected cohorts, cost of the gap', '0.5–1 page'],
        ['3. Methodology & sources', 'Who was consulted, data reviewed, sample sizes and limitations', '0.5 page'],
        ['4. Root causes (Evidence)', 'Knowledge/skill gaps vs environmental/process/incentive barriers', '1–2 pages'],
        ['5. Recommendations & owners', 'Training interventions AND non-training fixes with named owners and effort', '1–2 pages'],
        ['6. Success metrics & next steps', 'How impact will be measured, risks, and decision needed today', '0.5 page'],
      ],
      callout: { tone: 'tip', text: 'Put raw interview notes, full survey tables and detailed task lists in an Appendix—keep the main report to 3–6 crisp pages.' },
    },
    {
      heading: 'Making recommendations actionable',
      paragraphs: [],
      bullets: [
        'Separate what L&D owns (courses, practice labs, job aids) from what Ops/IT/Management own (tool fixes, KPI alignment, coaching).',
        'Include rough effort/cost and sequencing (e.g. "Fix CRM field validation first, then launch 20-minute practice lab").',
        'Explicitly state what you recommend *not* building—and why—to save wasted budget.',
      ],
    },
    {
      heading: 'Presenting the report for decision',
      paragraphs: [
        'Treat the TNA report as a conversation starter, not a final verdict dropped in an inbox. Walk the sponsor through the one-page summary live, confirm agreement on the root causes, and lock in owners and target dates before leaving the meeting.',
      ],
    },
  ],
  steps: [
    { title: 'Synthesise findings around the business goal', detail: 'Lead with what matters to the sponsor, not how hard you worked.' },
    { title: 'Separate evidence from interpretation', detail: 'Cite specific metrics, quotes and observation counts cleanly.' },
    { title: 'Group causes into training vs non-training', detail: 'Make sure system and management barriers are visible with owners.' },
    { title: 'Draft prioritised recommendations', detail: 'Include scope, target audience, owner, rough timeline and what NOT to build.' },
    { title: 'Walk through live with the sponsor', detail: 'Never just email a TNA report cold—present the summary and agree on next steps.' },
  ],
  examples: [
    {
      title: 'A 4-page report that redirected $80k',
      body: 'Instead of sending a 38-page slide deck, an L&D lead delivered a 4-page TNA report on onboarding delays. Page 1 showed the cost ($14k/week in overtime) and three findings: (1) missing sandbox access in week 1 (IT owner), (2) inconsistent buddy checklists (Ops owner), and (3) a real skill gap in exception handling (L&D owner). The sponsor approved all three tracks in a 20-minute meeting.',
    },
  ],
  templateIds: ['tpl-tna-report'],
  mistakes: [
    { mistake: 'Writing a 40-page academic report with the recommendations buried on page 36.', fix: 'Lead with an executive summary and put raw data in appendices.' },
    { mistake: 'Listing only training recommendations even when process/tool barriers were found.', fix: 'Report all root causes honestly with named operational owners.' },
    { mistake: 'Emailing the report without a walkthrough meeting.', fix: 'Book 20–30 minutes to walk the sponsor through findings and get sign-off.' },
  ],
  bestPractices: [
    'Use visuals—gap tables, root-cause summaries and heatmaps—so leaders scan fast.',
    'State sample sizes and any data limitations transparently.',
    'End with a clear decision prompt: "Approve Phase 1 scope and assign Ops owner by Friday."',
  ],
  interviewQuestions: [
    { q: 'What sections belong in a TNA report?', a: 'Executive summary, business and performance gap with baseline/target, brief methodology and sample sizes, root-cause findings (separating training from environmental causes), prioritised recommendations with owners, and success metrics plus next steps.' },
    { q: 'How do you present non-training findings in a TNA report without sounding defensive?', a: 'I frame them around the sponsor\'s business goal: "To hit your target, we need both a skill fix that L&D will build and a workflow fix that IT/Ops can unlock—here is the evidence and estimated impact of each."' },
  ],
  assignmentId: 'asg-tna-support',
  questions: [
    mc('q-tna-rep-1', 'beginner', C, 'Where should the key findings and top recommendations appear in a TNA report?', ['In Appendix C', 'In the Executive Summary on page 1', 'Only in the speaker notes', 'After 20 pages of raw survey tables'], 1, 'Busy leaders need the business gap, key findings and recommendations upfront on page 1.'),
    tf('q-tna-rep-2', 'beginner', C, 'Raw interview transcripts and full survey tables belong in the main body of a TNA report rather than an appendix.', false, 'Keep the main report crisp (3–6 pages) and place raw data in appendices.'),
    mc('q-tna-rep-3', 'intermediate', C, 'Why should a TNA report include named owners for non-training recommendations?', ['To blame other departments', 'So environmental and process fixes actually get actioned rather than falling through the cracks', 'Because L&D must fix every IT bug itself', 'To make the table look fuller'], 1, 'Naming owners (Ops, IT, Management) turns non-training findings into real action.'),
    multi('q-tna-rep-4', 'intermediate', C, 'Which THREE items belong in the Methodology & Sources section of a TNA report?', ['Data sources used (e.g. QA logs, interviews, observation)', 'Sample sizes and participant segments', 'Key data limitations or response-rate caveats', 'Every word of every interview transcript'], [0, 1, 2], 'Sources, sample sizes and limitations establish credibility without drowning the reader in transcripts.'),
    match('q-tna-rep-5', 'intermediate', C, 'Match each TNA report section to its main purpose.', [['Executive summary', 'Give leaders the bottom-line findings and decision needed in 2 minutes'], ['Business & performance gap', 'Show baseline, target and cost of the problem'], ['Root causes', 'Separate knowledge/skill gaps from environmental barriers'], ['Recommendations & owners', 'Specify training and non-training actions, sequence and owners']], 'Each section serves a clear decision-making role.'),
    fill('q-tna-rep-6', 'beginner', C, 'To keep the main TNA report concise and readable, detailed survey tables and interview notes should go in an ______.', ['appendix'], 'Appendices preserve full evidence without cluttering the executive narrative.'),
    order('q-tna-rep-7', 'intermediate', C, 'Order the sections of a standard executive TNA report.', ['Executive summary', 'Business & performance gap', 'Methodology & sources', 'Root causes (Evidence)', 'Recommendations & owners', 'Success metrics & next steps'], 'Lead with summary, establish the gap and method, show causes, then present actions and metrics.'),
    dec('q-tna-rep-8', 'decision', 'advanced', C, 'Your TNA report is ready. Should you email the PDF to the VP with "Let me know your thoughts" or schedule a 25-minute walkthrough?', 'Choose the best action.', ['Email it cold and wait', 'Schedule a 25-minute walkthrough to present the 1-page summary, align on non-training owners and get sign-off', 'Post it in a public Slack channel without context', 'Wait until next quarter\'s review'], 1, 'A live walkthrough prevents misreading, handles objections constructively and secures clear decisions.'),
    tf('q-tna-rep-9', 'intermediate', C, 'Explicitly stating what training you recommend NOT building can be one of the most valuable parts of a TNA report.', true, 'Preventing unnecessary courses saves learner hours and budget while building L&D credibility.'),
    dec('q-tna-rep-10', 'document-review', 'advanced', C, 'A TNA report concludes: "Staff need better communication. Recommend a 2-day workshop for all 300 employees." No baseline metric, root cause breakdown or non-training factors are mentioned.', 'What is the biggest weakness of this report?', ['It is too short', 'It skips baseline metrics, root-cause evidence and segmentation—jumping straight to a blanket course', 'It includes an executive summary', 'It names too many owners'], 1, 'Without baseline metrics, root causes and segmentation, the report is an unsupported opinion rather than a TNA.'),
  ],
  caseStudyReferences: ['cs-customer-support', 'cs-org-transformation'],
  keyTakeaways: [
    'Keep the main TNA report to 3–6 decision-focused pages, with raw data in appendices.',
    'Present both training and non-training recommendations with named owners and sequencing.',
    'Always walk the sponsor through the report live to secure alignment and next steps.',
  ],
  references: [
    { citation: 'Gupta, K., Sleezer, C. M. & Russ-Eft, D. F. (2007). A Practical Guide to Needs Assessment (2nd ed.). Pfeiffer.', kind: 'book' },
    { citation: 'Robinson, D. G. et al. (2015). Performance Consulting (3rd ed.). Berrett-Koehler.', kind: 'framework' },
  ],
};
