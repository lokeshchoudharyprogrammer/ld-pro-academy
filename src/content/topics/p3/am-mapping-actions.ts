import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amMappingActions: TopicInput = {
  id: 'am-mapping-actions',
  pathId: 'p3-action-mapping',
  title: 'Mapping Actions to Business Goals',
  description: 'Connect goals, actions, practice and information into a single visual map—and verify there are no broken links or orphan content.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-behaviors', 'am-practice-activities', 'am-necessary-information'],
  learningObjectives: [
    'Construct a complete visual action map linking Goal → Actions → Practice → Information.',
    'Audit an action map for orphan topics, missing practice or disconnected actions.',
    'Use the completed map as a fast alignment tool with sponsors and SMEs before storyboarding.',
  ],
  plainEnglish:
    'The magic of Action Mapping is seeing the entire design on one visual page before writing a single script or slide. Every branch flows outward from the business goal: Goal → Action → Practice → Information. If a piece of information does not connect to a practice activity, or an action does not connect to the goal, you spot the broken link immediately.',
  sections: [
    {
      heading: 'How the visual chain works',
      paragraphs: [
        'Whether drawn on a whiteboard, Miro board or template, a complete action map reads like a clear causal chain:',
      ],
      table: [
        ['Ring / Column', 'Must link back to...', 'Red flag if broken'],
        ['1. Business Goal (Centre)', 'Organisational metric + target + date', 'Vague wish or training-completion target'],
        ['2. Priority Actions', 'Directly move the Business Goal', 'Action is nice-to-do or fails the camera test'],
        ['3. Practice Activities', 'Rehearse a specific Priority Action', 'Action has no practice, or activity only tests trivia'],
        ['4. Minimum Information', 'Directly needed to do a Practice Activity', 'Orphan information with no connected practice'],
      ],
    },
    {
      heading: 'Running a 30-minute map review with stakeholders',
      paragraphs: [],
      bullets: [
        'Walk from the centre outward: confirm the goal first so everyone shares the same anchor.',
        'Point out non-training branches (tool fixes, incentive changes) clearly alongside training branches.',
        'Ask: "If people do these 6 actions well, will the goal move? Is anything critical missing?"',
        'Get sign-off on the map *before* spending weeks building storyboards or slides.',
      ],
      callout: { tone: 'tip', text: 'Signing off on a 1-page action map saves weeks of late rework: it is 10x faster to move a sticky note on a map than to rebuild a 40-screen eLearning module.' },
    },
    {
      heading: 'From action map to project scope',
      paragraphs: [
        'Once approved, the map doubles as your build blueprint: each practice branch becomes a scenario, role-play or drill; each information branch becomes a job aid or hint; and each non-training branch gets handed to its operational owner.',
      ],
    },
  ],
  steps: [
    { title: 'Place the measurable goal at the centre', detail: 'Include metric, baseline, target and timeframe.' },
    { title: 'Attach the 5–10 priority actions', detail: 'Verify every action passes the camera test and moves the goal.' },
    { title: 'Note barriers and non-training fixes', detail: 'Tag environment/process actions for business owners.' },
    { title: 'Attach realistic practice to each trainable action', detail: 'Ensure decisions and consequences match the real job.' },
    { title: 'Attach minimum information to each practice activity', detail: 'Cut or relocate anything that does not support a practice node.' },
    { title: 'Audit and sign off with the sponsor', detail: 'Check every link from outer edge back to the centre before production.' },
  ],
  examples: [
    {
      title: 'Catching an orphan module during map review',
      body: 'While reviewing an action map for retail store managers (goal: cut inventory shrinkage from 2.8% to 1.6%), the designer noticed a branch titled "Company Sustainability History" sitting unattached on the edge of the board. Asking "which shrinkage action does this support?" made it obvious to the sponsor that it did not belong—so it was moved to the onboarding welcome email instead.',
    },
  ],
  templateIds: ['tpl-action-map'],
  mistakes: [
    { mistake: 'Drawing a map *after* the course is already built just to tick a box.', fix: 'Use the map upfront as the design and alignment tool before storyboarding.' },
    { mistake: 'Allowing "orphan" information nodes that do not connect to any practice activity.', fix: 'Every info node must support a specific practice activity—or be cut.' },
    { mistake: 'Skipping the sponsor sign-off on the map.', fix: 'Walk the sponsor and SMEs through the 1-page map before production.' },
  ],
  bestPractices: [
    'Keep the whole map readable on one screen or whiteboard so everyone sees the big picture.',
    'Colour-code nodes (e.g. Goal, Action, Non-training barrier, Practice, Job aid) for instant scanning.',
    'Revisit the map during QA to confirm the final build stayed faithful to the agreed behaviours.',
  ],
  interviewQuestions: [
    { q: 'How do you audit an action map before moving into storyboarding?', a: 'I check every link from the outside in: every piece of information must support a practice activity; every practice activity must rehearse an observable action; every action must directly move the central business goal; and non-training barriers must be flagged with owners.' },
    { q: 'Why get sponsor sign-off on an action map rather than jumping straight to a storyboard?', a: 'A 1-page map lets the sponsor and SMEs agree on scope, priorities and what is excluded in 30 minutes—preventing expensive late-stage changes after screens are already built.' },
  ],
  assignmentId: 'asg-action-map',
  questions: [
    mc('q-am-ma-1', 'beginner', C, 'In a complete action map, what must every "Information" node connect directly to?', ['The company logo', 'A specific practice activity that needs that information', 'The LMS login page', 'Another information node only'], 1, 'Every piece of information must justify itself by supporting a specific practice activity.'),
    tf('q-am-ma-2', 'beginner', C, 'Getting sponsor sign-off on a 1-page action map before storyboarding helps prevent expensive late-stage rework.', true, 'Aligning on goals, actions and scope on one page is far cheaper than rebuilding finished screens.'),
    mc('q-am-ma-3', 'intermediate', C, 'What is an "orphan" information node on an action map?', ['A very short job aid', 'A piece of content that does not support any practice activity or priority action', 'A scenario with two branches', 'A metric with no baseline'], 1, 'Orphan content has no link to practice or action and should be cut or moved to optional reference.'),
    multi('q-am-ma-4', 'intermediate', C, 'Which THREE checks belong in an action-map quality audit?', ['Every action passes the camera test and links to the business goal', 'Every trainable action has realistic decision-based practice', 'Non-training barriers are tagged with business owners', 'Every slide has at least 3 animations'], [0, 1, 2], 'Observability, realistic practice and tagged non-training barriers are core map checks.'),
    match('q-am-ma-5', 'intermediate', C, 'Match each action-map layer to what it becomes during build.', [['Business Goal', 'Evaluation target (Level 4)'], ['Priority Actions', 'Target on-the-job behaviours (Level 3)'], ['Practice Activities', 'Scenarios, role-plays or drills'], ['Minimum Information', 'Job aids, hints or feedback']], 'The action map translates cleanly into build and evaluation deliverables.'),
    fill('q-am-ma-6', 'beginner', C, 'In an action map, you trace links from the central business goal outward through Actions, Practice and ______.', ['Information'], 'Goal → Actions → Practice → Information is the core four-part chain.'),
    order('q-am-ma-7', 'intermediate', C, 'Order the steps to build and validate a full action map.', ['Place the measurable business goal at the centre', 'Attach 5–10 observable priority actions', 'Flag barriers and route non-training fixes', 'Attach realistic practice to trainable actions', 'Attach minimum info and audit all links with the sponsor'], 'Build from centre outward, then audit and sign off before production.'),
    dec('q-am-ma-8', 'decision', 'advanced', C, 'During a map review, you see a priority action "Verify dual-signature on transfers > $10k", a job aid attached, and zero practice activities.', 'What is missing?', ['More slides about company values', 'A realistic practice activity (e.g. reviewing sample transfer requests with anomalies) if this is a skill/judgement gap', 'A longer title', 'Nothing—job aids never need practice'], 1, 'If staff frequently miss this check due to judgement or habit, add realistic practice using the job aid.'),
    tf('q-am-ma-9', 'intermediate', C, 'Non-training recommendations (such as fixing a clunky form) should be hidden from the action map so L&D looks tidy.', false, 'Showing non-training branches on the map makes system dependencies transparent to leadership.'),
    dec('q-am-ma-10', 'document-review', 'advanced', C, 'Map summary: Goal = "Cut onboarding time from 12 to 8 weeks." Actions = 4 observable tasks. Practice = 4 scenarios. Info = 14-page history PDF + 1-page checklist.', 'Which item fails the action-map audit?', ['The measurable goal', 'The 14-page history PDF, which does not support any of the 4 scenarios', 'The 4 scenarios', 'The 1-page checklist'], 1, 'The 14-page history PDF is orphan content unrelated to the 4 onboarding scenarios.'),
  ],
  caseStudyReferences: ['cs-onboarding-transformation', 'cs-sales-enablement'],
  keyTakeaways: [
    'A complete action map forms an unbroken chain: Business Goal → Actions → Practice → Information.',
    'Audit for orphan information, missing practice and non-observable actions before building.',
    'Use the 1-page map for fast sponsor alignment before investing in storyboards.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
  ],
};
