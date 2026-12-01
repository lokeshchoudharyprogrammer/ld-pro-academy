import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'project-management' as const;

export const pmScopeCreep: TopicInput = {
  id: 'pm-scope-creep',
  pathId: 'p7-project-management',
  title: 'Scope Creep & Change Control',
  description: 'Recognising uncontrolled scope growth and using a simple change-control process that keeps trust while protecting time, cost and quality.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['pm-estimation'],
  learningObjectives: [
    'Define scope creep and identify its common causes in learning projects.',
    'Apply a change-request process with impact analysis and decision options.',
    'Have a constructive conversation when a stakeholder asks for "just one more thing".',
  ],
  plainEnglish:
    'Scope creep is when a project quietly grows — more modules, more reviews, more features — without anyone adjusting time, money or people. It is rarely malicious. The fix is not to say no, but to make every change visible, estimated and decided.',
  sections: [
    {
      heading: 'Why it happens',
      paragraphs: [
        'Common causes are vague scope, missing sign-off, SMEs who see content as incomplete, new stakeholders joining late, and learning requests that emerge as people see prototypes. In L&D, content is also easy to add, which disguises the cost.',
      ],
    },
    {
      heading: 'Change control in five steps',
      table: [
        ['Step', 'Purpose'],
        ['1. Log the request', 'Make it visible with who asked and why'],
        ['2. Assess impact', 'Time, cost, quality, risk, dependencies'],
        ['3. Offer options', 'Add with new date/cost; swap for something; defer; decline'],
        ['4. Decide', 'The sponsor or change board decides'],
        ['5. Update baseline', 'Revise plan, IDD and communicate'],
      ],
      paragraphs: [],
      callout: { tone: 'framework', text: 'Change control is not bureaucracy; it is making trade-offs visible so the right person decides.' },
    },
    {
      heading: 'The conversation',
      paragraphs: [
        'Start from the stakeholder\'s goal: "What are you hoping this addition achieves?" Then show the impact: "To add this we would need two more weeks or to drop module 4. Which do you prefer?" This turns a refusal into a choice and keeps the relationship.',
      ],
    },
    {
      heading: 'Right-sizing the process',
      paragraphs: [
        'Not every change needs a form. Agree thresholds in advance: small changes within a contingency may be approved by the project manager; larger ones go to the sponsor. Keep the process light enough that people use it.',
      ],
    },
  ],
  steps: [
    { title: 'Baseline the scope', detail: 'Use a signed IDD and plan.' },
    { title: 'Agree a change process and thresholds', detail: 'At kickoff, with the sponsor.' },
    { title: 'Log each request', detail: 'Record who, what and why.' },
    { title: 'Assess and present options', detail: 'Impact on time, cost, quality, risk.' },
    { title: 'Record the decision', detail: 'Update plan and communicate.' },
    { title: 'Review patterns', detail: 'Frequent changes may signal poor analysis.' },
  ],
  examples: [
    {
      title: 'A swap instead of a no',
      body: 'Midway through a leadership programme, the HR director asked for a new module on remote teams. The PM showed it would add 3 weeks. The director chose to swap it for a lower-priority module already in scope. The change log recorded the decision; the date held.',
    },
  ],
  templateIds: ['tpl-change-request'],
  mistakes: [
    { mistake: 'Absorbing small changes silently.', fix: 'Log them; they add up.' },
    { mistake: 'Saying no without options.', fix: 'Offer trade-offs.' },
    { mistake: 'No baseline to compare against.', fix: 'Get sign-off on scope first.' },
  ],
  bestPractices: [
    'Agree the change process at kickoff.',
    'Quantify impact in days and money.',
    'Keep a change log visible to the sponsor.',
    'Treat repeated changes as a signal to revisit analysis.',
  ],
  interviewQuestions: [
    { q: 'How do you handle scope creep from a senior stakeholder?', a: 'I ask about the goal behind the request, assess the impact against the baseline and present options — add with more time or cost, swap, defer or decline — so the sponsor decides with full visibility.' },
    { q: 'How do you prevent scope creep?', a: 'A signed IDD as baseline, an agreed change process at kickoff, regular stakeholder checkpoints and early prototypes that surface needs before build.' },
  ],
  assignmentId: 'asg-scope-change',
  questions: [
    mc('q-pm2-1', 'beginner', C, 'Scope creep is…', ['A planned expansion', 'Uncontrolled growth in scope without adjusting time, cost or resources', 'A software bug', 'A training topic'], 1, 'It is uncontrolled growth.'),
    order('q-pm2-2', 'intermediate', C, 'Order change control.', ['Log request', 'Assess impact', 'Offer options', 'Decide', 'Update baseline'], 'Make trade-offs visible then decide.'),
    tf('q-pm2-3', 'beginner', C, 'The aim of change control is to refuse all changes.', false, 'It is to make trade-offs visible.'),
    mc('q-pm2-4', 'intermediate', C, 'Which response best handles "just one more module"?', ['Sure', 'No', 'Ask about the goal, then show impact and offer options', 'Ignore'], 2, 'Turn refusal into a choice.'),
    multi('q-pm2-5', 'intermediate', C, 'Which TWO are common causes of scope creep?', ['Vague initial scope', 'Late-joining stakeholders', 'A signed baseline', 'Clear change process'], [0, 1], 'Ambiguity and new voices.'),
    fill('q-pm2-6', 'beginner', C, 'A signed IDD acts as the scope ______.', ['baseline'], 'Compare changes against the baseline.'),
    match('q-pm2-7', 'intermediate', C, 'Match option to meaning.', [['Add', 'Extend date or budget'], ['Swap', 'Replace lower-priority scope'], ['Defer', 'Move to later phase'], ['Decline', 'Keep scope as is']], 'Four standard options.'),
    dec('q-pm2-8', 'decision', 'advanced', C, 'An SME keeps adding "small" slides each week.', 'Best action?', ['Absorb all', 'Log cumulative impact, show it to the sponsor and agree a threshold', 'Quit', 'Delete slides'], 1, 'Small changes accumulate.'),
    mc('q-pm2-9', 'advanced', C, 'Frequent major changes most likely signal…', ['Good engagement only', 'Gaps in analysis or stakeholder alignment', 'A fast team', 'Nothing'], 1, 'Frequent major changes usually point to gaps in analysis or alignment, so revisit the root cause.'),
    tf('q-pm2-10', 'intermediate', C, 'Thresholds can let small changes be approved by the PM within contingency.', true, 'Right-size the process.'),
    dec('q-pm2-11', 'case', 'advanced', C, 'The sponsor asks for a new compliance module with the same go-live date. Team is at capacity.', 'What do you present?', ['Accept silently', 'Options: move date, drop scope, add resources, accept risk', 'Refuse', 'Skip testing'], 1, 'Offer decision options.'),
    dec('q-pm2-12', 'document-review', 'advanced', C, 'A change request says only "Add more content. Needs doing. Thanks."', 'What is missing?', ['Nothing', 'Impact assessment, owner, options and decision', 'A signature only', 'A logo'], 1, 'A change request needs impact and a decision.'),
  ],
  caseStudyReferences: [],
  keyTakeaways: [
    'Scope creep is uncontrolled change; change control makes it visible.',
    'Always offer options: add, swap, defer or decline.',
    'Agree the process at kickoff.',
  ],
  references: [
    { citation: 'PMI. A Guide to the Project Management Body of Knowledge (PMBOK Guide).', kind: 'standard' },
  ],
};
