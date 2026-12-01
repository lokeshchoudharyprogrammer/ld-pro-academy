import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'stakeholder-management' as const;
export const p8Finals = [
  mc('pf8-1', 'beginner', C, 'The main purpose of a kickoff meeting is…', ['Presenting all content', 'Aligning on goals, roles, plan and risks', 'Celebrating', 'Testing learners'], 1, 'Alignment and decisions.'),
  multi('pf8-2', 'beginner', C, 'Which TWO belong at a kickoff?', ['The sponsor', 'Key SMEs or their managers', 'Everyone in the company', 'Competitors'], [0, 1], 'Include decision makers and resource owners.'),
  order('pf8-3', 'intermediate', C, 'Order the kickoff process.', ['Define outputs', 'Invite and send pre-read', 'Facilitate for decisions', 'Send summary', 'Follow up'], 'Prepare, run, record, follow up.'),
  tf('pf8-4', 'beginner', C, 'A kickoff should end with named owners and dates.', true, 'Outputs are decisions and actions.'),
  fill('pf8-5', 'intermediate', C, 'A matrix of Responsible, Accountable, Consulted and Informed is a ______.', ['RACI'], 'RACI clarifies roles.'),
  mc('pf8-6', 'intermediate', C, 'Why have the sponsor open the meeting?', ['Tradition', 'It signals importance and authority', 'Save time', 'Avoid questions'], 1, 'Sponsor backing helps commitment.'),
  mc('pf8-7', 'advanced', C, 'An SME agrees but their manager is absent. Best action?', ['Assume fine', 'Confirm time commitment with the manager and record it', 'Cancel', 'Pay the SME'], 1, 'SME time depends on manager agreement.'),
  match('pf8-8', 'intermediate', C, 'Match agenda item to output.', [['Goal and measures', 'Agreed metric'], ['RACI', 'Named owners'], ['Risks', 'Owners and mitigations'], ['Next steps', 'Dated actions']], 'Each item produces something.'),
  dec('pf8-9', 'decision', 'advanced', C, 'The sponsor cancels an hour before kickoff.', 'Best response?', ['Hold it and ignore', 'Reschedule or secure a short message and treat absence as a risk', 'Cancel the project', 'Send slides'], 1, 'Sponsor presence matters.'),
  dec('pf8-10', 'case', 'advanced', C, 'After kickoff two actions have no owner.', 'What do you do?', ['Assume', 'Assign owners in the summary and confirm by reply', 'Drop them', 'Wait'], 1, 'Every action needs an owner.'),
  tf('pf8-11', 'intermediate', C, 'A kickoff summary should go out within about 24 hours.', true, 'Speed keeps momentum.'),
  dec('pf8-12', 'document-review', 'advanced', C, 'Agenda: 12 slides of content, 5 minutes for questions.', 'Main problem?', ['Too short', 'No time for decisions, roles and risks', 'Too many questions', 'Nothing'], 1, 'A kickoff must leave time for decisions, roles and risks, not only a content overview.'),
  mc('pf8-13', 'intermediate', C, 'Which pre-read helps most before kickoff?', ['The full course', 'A one-page charter with goal, scope and timeline', 'A glossary', 'A catalogue'], 1, 'A short charter aligns expectations.'),
  mc('pf8-14', 'advanced', C, 'IT reveals at kickoff that the sandbox will be late. What is the benefit of having IT present?', ['None', 'The plan can be re-sequenced early', 'IT can run the meeting', 'It avoids all risk'], 1, 'Early surfacing of dependencies.'),
];
