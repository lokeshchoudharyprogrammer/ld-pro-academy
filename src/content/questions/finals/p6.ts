import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'instructional-design' as const;
export const p6Finals = [
  mc('pf6-1', 'beginner', C, 'The main purpose of an IDD is…', ['To market the course', 'To record an agreed design before development', 'To track learners', 'To replace analysis'], 1, 'It is the approved blueprint.'),
  multi('pf6-2', 'beginner', C, 'Which TWO are typical IDD sections?', ['Audience analysis', 'Performance objectives', 'Payroll', 'Facilities'], [0, 1], 'Audience and objectives are core.'),
  tf('pf6-3', 'beginner', C, 'A signed IDD can act as the scope baseline.', true, 'Changes are managed against it.'),
  mc('pf6-4', 'intermediate', C, 'Why start an IDD with a one-page summary?', ['Style', 'Senior reviewers may read only that', 'Law', 'Habit'], 1, 'Senior reviewers often read only the first page, so it must carry the decision.'),
  mc('pf6-5', 'intermediate', C, 'Which objective is best?', ['Appreciate safety', 'Given a jam, decide whether to isolate the machine and justify the choice', 'Know the manual', 'Be aware of risk'], 1, 'Observable performance verbs.'),
  match('pf6-6', 'intermediate', C, 'Match section to content.', [['Audience analysis', 'Prior knowledge and constraints'], ['Objectives', 'Observable outcomes'], ['Evaluation plan', 'Metrics and data'], ['Risks', 'Assumptions and dependencies']], 'Each IDD section has a distinct job, and knowing them helps you check completeness.'),
  mc('pf6-7', 'intermediate', C, 'A director requests more modules after sign-off. First response?', ['Add them', 'Raise a change request with impact', 'Refuse', 'Hide it'], 1, 'Changes after sign-off are handled through change control against the baseline.'),
  order('pf6-8', 'intermediate', C, 'Order the IDD process.', ['Collect analysis', 'Write summary and objectives', 'Design strategy and outline', 'Specify assessment', 'Review and sign off'], 'Analysis first, approval last.'),
  fill('pf6-9', 'beginner', C, 'IDD stands for Instructional Design ______.', ['Document'], 'IDD is the Instructional Design Document, the approved blueprint.'),
  dec('pf6-10', 'decision', 'advanced', C, 'SMEs add 30 slides after approval.', 'Best action?', ['Add them', 'Check against objectives and use change control', 'Ignore', 'Delete'], 1, 'Tie content to objectives.'),
  mc('pf6-11', 'advanced', C, 'Which is the best evidence of alignment in an IDD?', ['A cover page', 'A matrix linking goals, objectives, activities and assessment', 'A glossary', 'A logo'], 1, 'Traceability matrix.'),
  tf('pf6-12', 'intermediate', C, 'Technical requirements such as the tracking standard belong in the IDD.', true, 'Developers and IT need them early.'),
  dec('pf6-13', 'document-review', 'advanced', C, 'IDD objective: "Learners will be aware of the importance of quality."', 'What is wrong?', ['Nothing', 'It is not measurable or observable', 'Too long', 'It uses quality'], 1, 'Use observable verbs.'),
  mc('pf6-14', 'advanced', C, 'Who should review an IDD for accuracy?', ['No one', 'SMEs, plus stakeholders for approval', 'Only the designer', 'Learners only'], 1, 'Accuracy and approval need different reviewers.'),
];
