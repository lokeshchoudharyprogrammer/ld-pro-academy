import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amNecessaryInformation: TopicInput = {
  id: 'am-necessary-information',
  pathId: 'p3-action-mapping',
  title: 'Identifying Necessary Information',
  description: 'Include only the minimum facts, rules and job aids learners actually need to complete the practice activities and perform on the job.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-practice-activities'],
  learningObjectives: [
    'Apply the "minimum information" rule in step 4 of Action Mapping.',
    'Decide what information belongs inside a scenario, in a job aid, or in an optional link.',
    'Keep learners active by delivering information just-in-time rather than front-loading lectures.',
  ],
  plainEnglish:
    'In traditional course design, people write 30 slides of background information first and tack on a quiz at the end. Action Mapping flips that: you design the practice activities first, and then ask: "What is the absolute smallest amount of information someone needs to succeed in this activity?" Everything else is either a job aid or cut.',
  sections: [
    {
      heading: 'Why information comes LAST in Action Mapping',
      paragraphs: [
        'When you add information only after designing practice activities, every fact has to earn its place by directly supporting a decision or action. Learners stay engaged because they see *why* they need the rule right as they face a realistic problem.',
      ],
      table: [
        ['Information role', 'Where to put it', 'Example'],
        ['Essential decision rule needed in the moment', 'Short, scannable job aid available during practice and on the job', 'One-page refund eligibility matrix'],
        ['Brief context to set up a scenario', '2–3 sentences inside the practice prompt', 'Customer account summary and dispute reason'],
        ['Consequence explanation', 'In the feedback after the learner chooses', '"Choosing X triggers a chargeback fee because..."'],
        ['Deep background / history / legal citations', 'Optional "More detail" link—never mandatory', 'Link to full policy PDF on the intranet'],
      ],
    },
    {
      heading: 'The "Need to Know" vs "Need to Look Up" test',
      paragraphs: [],
      bullets: [
        'Need to know (memorise): High-frequency, time-critical rules (e.g. emergency stop steps) where stopping to look it up is impossible.',
        'Need to look up (job aid): Complex tables, changing thresholds, rare exceptions or multi-field codes. Let learners use the real job aid *during* practice!',
        'Need to skip: History of the department, org charts, or definitions that never change a decision.',
      ],
      callout: { tone: 'tip', text: 'If learners will have a cheat sheet or knowledge base on the job, let them use that exact same job aid during the practice activity—and stop testing them on memorising it.' },
    },
    {
      heading: 'Pull vs Push information',
      paragraphs: [
        'Instead of pushing 15 minutes of explanation before a scenario ("push"), drop learners straight into a realistic decision and offer a "Check the policy" or "Hint" button ("pull"). Learners remember far more when they search for an answer to solve a real problem.',
      ],
    },
  ],
  steps: [
    { title: 'Review each practice activity you designed', detail: 'Look at the decisions and actions the learner must take.' },
    { title: 'List only the rules or facts needed to make that decision', detail: 'Ask: "Could someone pass this activity without knowing fact X?" If yes, drop X.' },
    { title: 'Separate memorisable rules from lookup reference', detail: 'Put complex or changing details into a job aid learners can use right away.' },
    { title: 'Deliver information just-in-time', detail: 'Use pull-based hints, scenario feedback and concise job aids instead of front-loaded lectures.' },
    { title: 'Test with a representative learner', detail: 'Check whether they have enough information to succeed without feeling lost—or bored.' },
  ],
  examples: [
    {
      title: 'Replacing 22 policy slides with a 1-page job aid',
      body: 'An insurance onboarding module opened with 22 slides listing coverage limits across 12 states. Using Action Mapping, the designer kept only the 4-step decision flow in the practice scenarios and put all 12 state limits into a 1-page searchable job aid. New hires practised looking up the right state rule while handling realistic claims, cutting seat time from 75 minutes to 25 minutes while improving accuracy.',
    },
  ],
  templateIds: ['tpl-action-map'],
  mistakes: [
    { mistake: 'Front-loading 15 slides of theory before the first practice activity.', fix: 'Put learners into a realistic decision early and provide information on demand.' },
    { mistake: 'Forcing learners to memorise reference tables they can look up on the job.', fix: 'Build the real job aid and let them practise using it.' },
    { mistake: 'Hiding critical feedback inside an upfront lecture instead of scenario consequences.', fix: 'Teach through realistic feedback right after the learner makes a choice.' },
  ],
  bestPractices: [
    'Use the exact job aid format learners will use at work (PDF, wiki page, checklist).',
    'Put explanations in feedback—people pay closest attention right after making a choice.',
    'Keep optional background reading clearly labelled as optional.',
  ],
  interviewQuestions: [
    { q: 'How do you decide what information belongs in an Action-Mapped course?', a: 'I design the practice activities first, then include only the minimum information a learner needs to complete those activities. Static or complex reference details go into a job aid they use during practice, explanations go into choice feedback, and background history becomes an optional link.' },
    { q: 'What is the difference between "push" and "pull" information?', a: 'Push forces learners to read or watch content upfront before doing anything. Pull puts learners in a realistic problem and lets them pull the specific rule or hint they need to solve it.' },
  ],
  questions: [
    mc('q-am-ni-1', 'beginner', C, 'In Action Mapping, when do you identify the information to include?', ['Before talking to the stakeholder', 'First, before listing actions', 'Last—only after designing the practice activities', 'Instead of designing practice'], 2, 'Information is step 4, added only as needed to support the practice activities.'),
    tf('q-am-ni-2', 'beginner', C, 'If learners will use a reference table or job aid on the job, they should be allowed to use that same job aid during practice.', true, 'Practising with the real job aid builds realistic workflow habits instead of artificial memorisation.'),
    mc('q-am-ni-3', 'intermediate', C, 'What is the best place to put deep background history or full legal text that is rarely needed for daily decisions?', ['At the start of the course as mandatory reading', 'In an optional "More detail" link', 'In a 20-question memorisation quiz', 'Read aloud in full by a narrator'], 1, 'Keep mandatory time focused on decisions; offer deep background as an optional link.'),
    multi('q-am-ni-4', 'intermediate', C, 'Which THREE are effective ways to deliver necessary information in Action Mapping?', ['Concise job aids used during practice', 'Consequence-based feedback after choices', 'Pull-based "Hint" or "Check policy" buttons inside scenarios', 'A 30-slide upfront lecture before any activity'], [0, 1, 2], 'Job aids, feedback and on-demand hints keep learners active and deliver info just-in-time.'),
    match('q-am-ni-5', 'intermediate', C, 'Match each type of information to where it belongs.', [['Complex, changing fee table', 'Searchable job aid'], ['Why a chosen option caused an error', 'Scenario feedback'], ['Brief customer context for a decision', 'Inside the practice prompt'], ['Company history since 1995', 'Cut or optional link']], 'Matching info type to placement keeps training lean and practical.'),
    fill('q-am-ni-6', 'beginner', C, 'Letting learners look up a rule only when they need it to solve a scenario is called ______ information (as opposed to "push" information).', ['pull'], 'Pull-based design respects learners\' attention and mimics real-world problem solving.'),
    order('q-am-ni-7', 'intermediate', C, 'Order the steps for identifying necessary information.', ['Review each designed practice activity', 'List only the rules needed to make those decisions', 'Separate memorisable rules from job-aid lookups', 'Place info into job aids, hints or feedback', 'Pilot with a learner to check for missing or excess info'], 'Start from practice, filter to essentials, split job aids vs memory, place just-in-time, then pilot.'),
    dec('q-am-ni-8', 'decision', 'advanced', C, 'An SME insists learners must memorise all 18 regional tax codes because "it\'s important", even though the billing screen has a lookup chart.', 'What should you do?', ['Add flashcards for all 18 codes', 'Design practice where learners use the actual lookup chart accurately under realistic time pressure, and skip memorisation', 'Remove tax codes from the course', 'Test all 18 codes in a closed-book exam'], 1, 'Train the real job behaviour (accurate lookup and application), not artificial memorisation.'),
    tf('q-am-ni-9', 'intermediate', C, 'Explaining a rule inside scenario feedback—right after a learner makes a mistake—is often more memorable than putting it in an upfront slide.', true, 'Learners are actively engaged and curious right after making a decision.'),
    dec('q-am-ni-10', 'case', 'advanced', C, 'During a pilot, learners struggle on Scenario 2 because they do not know one specific escalation threshold, even though they have the general SOP.', 'What is the best fix?', ['Add a 15-minute video lecture before Scenario 1', 'Add the escalation threshold clearly to the one-page job aid and highlight it in Scenario 2 feedback', 'Make Scenario 2 easier by removing the threshold', 'Fail all pilot learners'], 1, 'Targeted just-in-time support in the job aid and feedback fixes the gap without bloating the course.'),
  ],
  caseStudyReferences: ['cs-software-training', 'cs-banking-compliance'],
  keyTakeaways: [
    'Identify information last—only what is strictly required to succeed in practice and on the job.',
    'Put complex, changing or rare details in a job aid and let learners practise using it.',
    'Prefer pull-based hints and rich feedback over front-loaded lectures.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
  ],
};
