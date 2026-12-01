import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'sme-management' as const;
export const p9Finals = [
  mc('pf9-1', 'beginner', C, 'Why can experts struggle to explain what they do?', ['They are unhelpful', 'Much of their knowledge is automatic and under-reported', 'They forget', 'They are lazy'], 1, 'Experts automate knowledge, so they omit steps and decisions that feel obvious (expert blind spot).'),
  mc('pf9-2', 'beginner', C, 'Which question best elicits real steps?', ['Tell me everything about claims.', 'Take the last difficult claim — what did you do first?', 'What is the policy?', 'Is it important?'], 1, 'A real case surfaces real behaviour.'),
  tf('pf9-3', 'beginner', C, 'Asking an SME to review a draft is usually faster than asking them to write one.', true, 'Reviewing is easier than creating.'),
  order('pf9-4', 'intermediate', C, 'Order the interview process.', ['Prepare', 'Open', 'Walk through a real case', 'Probe mistakes', 'Draft and verify'], 'Prepare first, probe real cases and mistakes, then verify the written draft with the SME.'),
  match('pf9-5', 'intermediate', C, 'Match technique to purpose.', [['Contrast novice and expert', 'Common errors'], ['Decision probing', 'Cues and judgement'], ['What-if', 'Edge cases'], ['Priority question', 'Scope control']], 'Each technique is chosen for the kind of information it brings out of the expert.'),
  fill('pf9-6', 'intermediate', C, 'Experts forgetting what it is like not to know is the curse of ______.', ['knowledge'], 'The curse of knowledge.'),
  multi('pf9-7', 'intermediate', C, 'Which TWO should you do before the interview?', ['Read existing material', 'Send questions ahead', 'Skip preparation', 'Invite everyone'], [0, 1], 'Reading existing material and sending questions ahead respects the expert\'s limited time.'),
  dec('pf9-8', 'decision', 'advanced', C, 'An SME hands you 90 slides and says cover all of it.', 'Best response?', ['Convert all', 'Ask for a real case, find the key decisions and agree priorities with the business owner', 'Refuse', 'Delete half'], 1, 'Scope by performance need.'),
  dec('pf9-9', 'case', 'advanced', C, 'Two SMEs give conflicting steps.', 'What do you do?', ['Choose randomly', 'Record both, test against the goal and escalate to the business owner', 'Ignore', 'Remove the step'], 1, 'Conflicts are recorded and resolved by the business owner against the performance goal.'),
  tf('pf9-10', 'intermediate', C, 'Interviewing a single SME risks idiosyncratic practice.', true, 'Use multiple sources.'),
  mc('pf9-11', 'advanced', C, 'The best use of a second SME session is usually to…', ['Repeat the first', 'Review your draft and rank priorities', 'Write the storyboard', 'Test learners'], 1, 'Verification and priority.'),
  dec('pf9-12', 'document-review', 'advanced', C, 'Notes say "SME explained the policy. Very detailed."', 'What is missing?', ['Nothing', 'Decisions, cues, mistakes and priorities', 'A title', 'Names'], 1, 'Capture performance, not just topic.'),
  mc('pf9-13', 'intermediate', C, 'Which method formalises decision elicitation?', ['Critical decision method', 'Gantt chart', 'SWOT', 'Pareto'], 0, 'Klein and colleagues described it.'),
  mc('pf9-14', 'advanced', C, 'An SME fears simplifying will cause errors. Best approach?', ['Dismiss it', 'Agree what must be exact, and put detail in job aids', 'Cut accuracy', 'Ignore'], 1, 'Respect accuracy; separate must-know from reference.'),
];
