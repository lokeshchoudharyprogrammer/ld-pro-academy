import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'leadership' as const;
export const p12Finals = [
  mc('pf12-1', 'beginner', C, 'Delegation involves giving…', ['Only tasks', 'Tasks plus authority and information', 'Blame', 'Deadlines only'], 1, 'Authority is part of delegation.'),
  tf('pf12-2', 'beginner', C, 'You remain accountable for delegated work.', true, 'Accountability stays with you.'),
  order('pf12-3', 'intermediate', C, 'Order the steps.', ['Choose task', 'Choose person', 'Set authority level', 'Brief', 'Monitor and review'], 'Define authority before briefing.'),
  match('pf12-4', 'intermediate', C, 'Match level to meaning.', [['Tell', 'I decide and tell you'], ['Consult', 'I ask input then decide'], ['Advise', 'I advise, you decide'], ['Delegate', 'You decide and act']], 'Authority increases.'),
  multi('pf12-5', 'intermediate', C, 'Which TWO belong in a delegation brief?', ['Outcome and why it matters', 'Check-in points', 'Vague expectations', 'A secret'], [0, 1], 'Clear outcome and checkpoints.'),
  mc('pf12-6', 'intermediate', C, 'What does SBI stand for?', ['Skill, Behaviour, Impact', 'Situation, Behaviour, Impact', 'Setting, Belief, Intent', 'Strength, Barrier, Idea'], 1, 'Situation-Behaviour-Impact.'),
  tf('pf12-7', 'beginner', C, 'Good feedback describes observable behaviour, not personality.', true, 'Behaviour can be observed and changed; personality labels trigger defensiveness without direction.'),
  mc('pf12-8', 'intermediate', C, 'Which is the best behaviour description?', ['You are disorganised', 'You arrived 15 minutes late to the review', 'You do not care', 'You are careless'], 1, 'Observable and specific.'),
  fill('pf12-9', 'intermediate', C, 'SBI was developed at the Center for Creative ______.', ['Leadership'], 'SBI was developed and popularised by the Center for Creative Leadership.'),
  dec('pf12-10', 'decision', 'advanced', C, 'A colleague becomes defensive during feedback.', 'Best response?', ['Argue louder', 'Acknowledge feelings, restate facts and ask their perspective', 'End it forever', 'Retract'], 1, 'Acknowledging feelings and asking for their view lowers defensiveness and keeps the talk useful.'),
  dec('pf12-11', 'decision', 'advanced', C, 'A delegate makes a minor error and you want to take the task back.', 'Best action?', ['Take it back', 'Coach, clarify and let them continue', 'Criticise publicly', 'Ignore'], 1, 'Development requires room to learn.'),
  mc('pf12-12', 'advanced', C, 'Which task should a manager usually keep?', ['Routine report', 'A sensitive performance conversation', 'Formatting slides', 'Booking rooms'], 1, 'Sensitive people decisions need your authority.'),
  dec('pf12-13', 'case', 'advanced', C, 'You delegated a project without stating the budget limit and the delegate overspent.', 'Main failure?', ['The delegate', 'An unclear brief on authority and boundaries', 'The budget', 'Luck'], 1, 'Boundaries belong in the brief.'),
  dec('pf12-14', 'document-review', 'advanced', C, 'Feedback: "You were unprofessional in the meeting."', 'How to improve it?', ['Longer', 'Describe situation, behaviour and impact', 'Emojis', 'Email only'], 1, 'Replace the label with the situation, the observable behaviour and its impact.'),
];
