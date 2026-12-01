import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'solution-architecture' as const;
export const p4Finals = [
  mc('pf4-1', 'beginner', C, 'Blended learning is best described as…', ['Online plus classroom for variety', 'A designed sequence where each modality does what it does best', 'Only live sessions', 'Only video'], 1, 'Each element has a job tied to the action map.'),
  order('pf4-2', 'intermediate', C, 'Order a common blended sequence.', ['Prepare', 'Practise', 'Apply', 'Reinforce'], 'Prepare, practise, apply, reinforce.'),
  mc('pf4-3', 'intermediate', C, 'Which is the best use of live session time?', ['Reading slides', 'Practice with feedback and discussion', 'Registration', 'Reading policy'], 1, 'Use live time for what needs people.'),
  tf('pf4-4', 'beginner', C, 'Scenario-based learning suits judgement in ambiguous situations.', true, 'Scenarios build judgement.'),
  mc('pf4-5', 'intermediate', C, 'Which scenario structure is cheapest while keeping consequences?', ['Full branching', 'Branch-and-return', 'None', 'A game engine'], 1, 'Wrong choices lead to short consequences and rejoin.'),
  mc('pf4-6', 'intermediate', C, 'Where should the best path in a scenario be written first?', ['After the distractors', 'Before adding tempting wrong paths', 'Never', 'By the vendor'], 1, 'Write the expert path first.'),
  multi('pf4-7', 'intermediate', C, 'Which TWO are costs often missed in a blend?', ['Learner time', 'Manager time', 'Logo colours', 'Fonts'], [0, 1], 'Time of learners and managers is large.'),
  mc('pf4-8', 'advanced', C, 'Audience: 2,000 shift workers with 10 minutes free. Which blend fits best?', ['Two-day workshop', 'Short mobile modules plus manager-led huddles', 'A 90-minute webinar', 'A long PDF'], 1, 'Short mobile modules plus manager-led huddles fit limited time and large scale.'),
  match('pf4-9', 'intermediate', C, 'Match need to modality.', [['Consistent knowledge at scale', 'Self-paced digital'], ['Practising conversations', 'Facilitated practice'], ['Frequent updates', 'Job aid'], ['Real application', 'Manager-supported assignment']], 'Fit modality to need.'),
  dec('pf4-10', 'decision', 'advanced', C, 'A pilot shows 85% pick the same wrong option in a scenario.', 'What do you check first?', ['The learners', 'Whether the distractor reflects a real misconception or the best option is unclear', 'The LMS', 'Colours'], 1, 'Popular wrong options signal real misconceptions or design flaws.'),
  tf('pf4-11', 'intermediate', C, 'Line managers have little influence on transfer.', false, 'Manager support strongly affects transfer.'),
  mc('pf4-12', 'advanced', C, 'Why replay options in scenarios?', ['To waste time', 'To let learners explore consequences of other choices', 'To cheat', 'To reduce cost'], 1, 'Exploration deepens learning.'),
  fill('pf4-13', 'beginner', C, 'Moving content before the live session so live time is for practice is called a ______ model.', ['flipped'], 'In a flipped model, content comes first so live time can be used for practice.'),
  dec('pf4-14', 'case', 'advanced', C, 'A regulator requires proof every employee was assessed.', 'What must the design include?', ['Only live workshops', 'A tracked, assessed component recorded in the LMS', 'Nothing', 'An informal chat'], 1, 'Evidence needs tracked assessment.'),
];
