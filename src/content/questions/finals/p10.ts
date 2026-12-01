import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'evaluation' as const;
export const p10Finals = [
  order('pf10-1', 'beginner', C, 'Order the Kirkpatrick levels.', ['Reaction', 'Learning', 'Behaviour', 'Results'], 'Reaction, Learning, Behaviour, Results.'),
  mc('pf10-2', 'beginner', C, 'Level 3 measures…', ['Satisfaction', 'Test scores', 'On-the-job application', 'Cost'], 2, 'Behaviour is what people do at work.'),
  tf('pf10-3', 'beginner', C, 'The New World model plans evaluation from desired results.', true, 'The New World model plans evaluation backwards from the desired business result.'),
  match('pf10-4', 'intermediate', C, 'Match level to data.', [['Level 1', 'Survey'], ['Level 2', 'Assessment'], ['Level 3', 'Observation or system data'], ['Level 4', 'Business KPI']], 'Each level has typical data.'),
  fill('pf10-5', 'intermediate', C, 'Actions that reinforce and reward application are called required ______.', ['drivers'], 'Required drivers are the reinforcement and reward processes that make new behaviour stick.'),
  mc('pf10-6', 'intermediate', C, 'Benefits £150,000 and costs £100,000. What is the ROI?', ['150%', '50%', '33%', '1.5%'], 1, '(150k - 100k) / 100k = 50%.'),
  fill('pf10-7', 'intermediate', C, 'Benefits £150,000 and costs £100,000 give a BCR of ______.', ['1.5', '1.50'], '150,000 / 100,000 = 1.5.'),
  mc('pf10-8', 'advanced', C, 'Benefits £60,000, costs £80,000. ROI?', ['-25%', '25%', '-33%', '75%'], 0, '(60 - 80) / 80 = -25%.'),
  multi('pf10-9', 'intermediate', C, 'Which TWO isolate programme effects?', ['Control group', 'Trend-line analysis', 'Guessing', 'Ignoring other factors'], [0, 1], 'Use credible methods.'),
  mc('pf10-10', 'intermediate', C, 'Satisfaction is 4.8 but behaviour did not change. Likely gap?', ['Bad survey', 'Lack of reinforcement or barriers outside training', 'Too much content', 'Venue'], 1, 'Level 1 does not guarantee transfer.'),
  dec('pf10-11', 'decision', 'advanced', C, 'Sales rose 10% but a new product launched at the same time.', 'Best approach?', ['Claim 10%', 'Use a comparison group or trend and credit only the isolated portion', 'Ignore', 'Delete data'], 1, 'Isolate to stay credible.'),
  tf('pf10-12', 'intermediate', C, 'Intangible benefits should always be converted to money.', false, 'Report intangibles separately unless credible values exist.'),
  dec('pf10-13', 'document-review', 'advanced', C, 'A report says: Benefits £90k, costs £50k, ROI 180%.', 'What is wrong?', ['Nothing', 'ROI should be 80%; 180% mixes in BCR', 'Costs too low', 'No title'], 1, 'BCR is 1.8; ROI is 80%.'),
  dec('pf10-14', 'case', 'advanced', C, 'Finance challenges your benefit values.', 'Best response?', ['Defend loudly', 'Use finance-approved values and a conservative adjustment', 'Drop ROI', 'Raise numbers'], 1, 'Agree values with finance.'),
];
