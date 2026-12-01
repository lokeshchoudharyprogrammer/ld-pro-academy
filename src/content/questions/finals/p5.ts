import { mc, multi, tf, fill, order, match, dec } from '../../topics/qb';
const C = 'solution-architecture' as const;
export const p5Finals = [
  mc('pf5-1', 'beginner', C, 'A job aid is used…', ['After the course only', 'During the task to guide action', 'As an exam', 'Never'], 1, 'Job aids support the moment of need.'),
  tf('pf5-2', 'beginner', C, 'If people can look something up without harm, memorising it is usually unnecessary.', true, 'Reserve memory for what must be instant.'),
  mc('pf5-3', 'intermediate', C, 'Which format best supports rules that lead to different actions?', ['Poster', 'Decision table or flowchart', 'Lecture video', 'Newsletter'], 1, 'Decision logic suits tables and flowcharts.'),
  multi('pf5-4', 'intermediate', C, 'Which TWO belong on a good job aid?', ['Owner and version date', 'Numbered action steps', 'Dense policy text', 'A long video'], [0, 1], 'Scannable steps and currency metadata.'),
  mc('pf5-5', 'intermediate', C, 'Why can an out-of-date job aid be worse than none?', ['It is heavy', 'People trust it', 'It is long', 'It is blue'], 1, 'People rely on what they believe is current.'),
  mc('pf5-6', 'beginner', C, 'What does SCORM mainly standardise?', ['Course design', 'How content reports to an LMS', 'Budgets', 'Facilitation'], 1, 'Communication between content and LMS.'),
  mc('pf5-7', 'intermediate', C, 'xAPI statements follow which structure?', ['Question-answer', 'Actor-verb-object', 'Start-middle-end', 'Plan-do-check'], 1, 'Who did what to what.'),
  fill('pf5-8', 'intermediate', C, 'xAPI statements are stored in a Learning ______ Store.', ['Record'], 'A Learning Record Store.'),
  match('pf5-9', 'intermediate', C, 'Match standard to description.', [['SCORM', 'Course tracking in an LMS'], ['xAPI', 'Flexible statements to an LRS'], ['cmi5', 'xAPI profile for LMS launch'], ['LRS', 'Stores statements']], 'Each standard has a distinct role: tracking in an LMS, flexible statements, launch rules and storage.'),
  mc('pf5-10', 'advanced', C, 'You only need completion and score in a standard LMS. Which is the simplest fit?', ['xAPI with a custom LRS', 'SCORM', 'No tracking', 'Spreadsheet'], 1, 'Choose the simplest standard that meets need.'),
  dec('pf5-11', 'decision', 'advanced', C, 'A vendor claims xAPI support but cannot demonstrate resume behaviour.', 'What do you do?', ['Accept it', 'Pilot a sample end to end before committing', 'Buy anyway', 'Use email'], 1, 'Test platform support.'),
  order('pf5-12', 'intermediate', C, 'Order the job aid build.', ['Confirm a job aid fits', 'Analyse the task', 'Choose a format', 'Draft', 'Test and revise'], 'Test before deploying.'),
  tf('pf5-13', 'advanced', C, 'cmi5 is an xAPI profile that defines how an LMS launches content.', true, 'cmi5 standardises launch and tracking.'),
  dec('pf5-14', 'case', 'advanced', C, 'A technician needs offline decision-level tracking on tablets.', 'Which choice fits best?', ['SCORM only', 'xAPI with local storage and sync to an LRS', 'No tracking', 'Paper'], 1, 'SCORM cannot do offline detail.'),
];
