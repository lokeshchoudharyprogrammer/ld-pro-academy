import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'project-management' as const;
export const p7Finals = [
  mc('pf7-1', 'beginner', C, 'Why present an estimate as a range?', ['Complexity', 'It reflects uncertainty and builds trust', 'Rule', 'Speed'], 1, 'Estimates are predictions with uncertainty.'),
  mc('pf7-2', 'intermediate', C, 'Optimistic 6, likely 12, pessimistic 30. What is the PERT estimate?', ['12', '14', '16', '18'], 1, '(6 + 4x12 + 30) / 6 = 14.'),
  fill('pf7-3', 'intermediate', C, 'Optimistic 10, likely 16, pessimistic 40 gives a PERT estimate of ______ days.', ['19'], '(10 + 64 + 40) / 6 = 19.'),
  tf('pf7-4', 'beginner', C, 'Review and approval waits can exceed production time.', true, 'Estimate elapsed time separately.'),
  mc('pf7-5', 'beginner', C, 'Scope creep is…', ['Planned growth', 'Uncontrolled growth without adjusting time, cost or resources', 'A bug', 'A method'], 1, 'Uncontrolled growth.'),
  order('pf7-6', 'intermediate', C, 'Order change control.', ['Log request', 'Assess impact', 'Offer options', 'Decide', 'Update baseline'], 'Make trade-offs visible then decide.'),
  mc('pf7-7', 'intermediate', C, 'Best response to "just one more module"?', ['Sure', 'No', 'Ask about the goal, show impact and offer options', 'Ignore'], 2, 'Turn refusal into a choice.'),
  match('pf7-8', 'intermediate', C, 'Match change option to meaning.', [['Add', 'Extend date or budget'], ['Swap', 'Replace lower-priority scope'], ['Defer', 'Move to later phase'], ['Decline', 'Keep scope']], 'The four options give the sponsor a real choice instead of a flat refusal.'),
  multi('pf7-9', 'intermediate', C, 'Which TWO commonly cause scope creep?', ['Vague scope', 'Late-joining stakeholders', 'A signed baseline', 'A change process'], [0, 1], 'Ambiguity and new voices.'),
  dec('pf7-10', 'decision', 'advanced', C, 'The sponsor wants delivery in half the time.', 'Best response?', ['Say yes', 'Offer options trading scope, resources or risk', 'Cut quality', 'Stop'], 1, 'Be transparent about trade-offs.'),
  mc('pf7-11', 'advanced', C, 'Frequent major changes most likely signal…', ['Engagement only', 'Gaps in analysis or alignment', 'Speed', 'Nothing'], 1, 'Frequent major changes usually point to gaps in analysis or stakeholder alignment.'),
  tf('pf7-12', 'intermediate', C, 'Thresholds can let small changes be approved within contingency.', true, 'Right-size the process.'),
  mc('pf7-13', 'advanced', C, 'Which is a testable assumption?', ['It will go well', 'Two review rounds with SME feedback in 3 working days', 'We will try hard', 'No risks'], 1, 'Specific and testable.'),
  dec('pf7-14', 'case', 'advanced', C, 'Three SMEs each review for a week, one after another.', 'How do you plan?', ['Assume one day', 'Include sequential waits or run reviews in parallel', 'Ignore', 'Skip reviews'], 1, 'Elapsed time matters.'),
];
