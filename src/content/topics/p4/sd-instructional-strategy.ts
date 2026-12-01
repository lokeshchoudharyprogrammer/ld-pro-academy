import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'instructional-design' as const;

export const sdInstructionalStrategy: TopicInput = {
  id: 'sd-instructional-strategy',
  pathId: 'p4-solution-design',
  title: 'Instructional Strategy',
  description: 'Choose the right teaching methods—worked examples, retrieval practice, scaffolding and feedback—based on the type of skill and learner expertise.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 25,
  prerequisites: ['sd-course-design', 'id-cognitivism'],
  learningObjectives: [
    'Match instructional methods to the type of content (facts, procedures, concepts, judgement).',
    'Apply evidence-based principles such as worked examples, scaffolding, spacing and retrieval practice.',
    'Adapt instructional strategy for novices vs experienced learners (expertise reversal effect).',
  ],
  plainEnglish:
    'Instructional Strategy is *how* you teach—not the software or room you use, but the learning mechanics inside it. Teaching a brand-new hire a 10-step software procedure needs a clear demonstration and guided practice. Teaching a seasoned manager how to handle a tough firing conversation needs realistic scenarios and peer feedback. One teaching method does not fit every skill or audience.',
  sections: [
    {
      heading: 'Matching method to content type',
      paragraphs: [
        'Ruth Colvin Clark and Richard Mayer\'s research-backed guidelines show that different performance types respond to different instructional methods:',
      ],
      table: [
        ['Content / Skill type', 'Best instructional method', 'Avoid'],
        ['Procedures (fixed steps)', 'Demonstration + step-by-step guided practice + job aid', 'Unstructured discovery with no demo'],
        ['Concepts & classification', 'Clear definition + varied examples AND non-examples', 'Only giving one ideal example'],
        ['Judgement & problem solving', 'Case scenarios, branching decisions, consequence feedback', 'Rote memorisation of rules without context'],
        ['Interpersonal / communication', 'Modelled dialogue + live role-play + rubric feedback', 'Passive video lectures on "empathy"'],
      ],
    },
    {
      heading: 'Four high-evidence instructional mechanics',
      paragraphs: [],
      bullets: [
        'Worked examples → faded guidance: Show a fully worked problem first for novices, then gradually remove hints as they gain fluency.',
        'Retrieval practice: Testing/recalling decisions strengthens memory far more than re-reading slides.',
        'Spacing: Spreading practice across days or weeks beats cramming everything into one sitting.',
        'Specific corrective feedback: Explain *why* a choice worked or failed, rather than just "Correct/Incorrect".',
      ],
      callout: { tone: 'framework', text: 'Expertise Reversal Effect (Kalyuga et al.): Heavy step-by-step scaffolding helps novices, but slows down or frustrates experienced performers. Let experts skip straight to harder problems.' },
    },
    {
      heading: 'Managing cognitive load in practice',
      paragraphs: [
        'Keep visuals and text integrated (Mayer\'s Multimedia Principles), remove decorative clutter, and break complex workflows into manageable chunks before combining them.',
      ],
    },
  ],
  steps: [
    { title: 'Classify each learning objective by performance type', detail: 'Is it a procedure, concept, judgement call or interpersonal skill?' },
    { title: 'Check learner prior knowledge', detail: 'Decide whether learners are novices (need worked examples) or experienced (need challenge/branching).' },
    { title: 'Select primary teaching methods', detail: 'Pick demos, examples/non-examples, scenarios or role-play to fit the objective.' },
    { title: 'Build in retrieval, spacing and feedback', detail: 'Design active recall and specific consequence feedback into every module.' },
    { title: 'Strip extraneous load', detail: 'Cut decorative animations, redundant narration and off-topic stories.' },
  ],
  examples: [
    {
      title: 'Fading worked examples for financial analysts',
      body: 'New analysts struggled to build discounted cash-flow models from scratch. Instead of starting with a blank spreadsheet, the instructional strategy used three steps: (1) an annotated worked model explaining each assumption, (2) a half-completed model where analysts filled in two missing tabs with hints, and (3) an unassisted messy case. Error rates on the first live assignment dropped noticeably.',
    },
  ],
  templateIds: ['tpl-idd'],
  mistakes: [
    { mistake: 'Using pure "discovery learning" for complete novices on complex procedures.', fix: 'Provide clear worked examples and guided steps first, then fade support.' },
    { mistake: 'Using the exact same hand-holding scaffolding for senior experts.', fix: 'Use pre-checks or challenge-first paths for experienced staff.' },
    { mistake: 'Giving only "Correct / Try again" feedback.', fix: 'Explain the underlying principle and real-world consequence.' },
  ],
  bestPractices: [
    'Always pair examples with *non-examples* when teaching rules or classification (e.g. what IS vs IS NOT a reportable incident).',
    'Replace passive "Next" clicks with frequent micro-decisions.',
    'Design spaced follow-up prompts at Day 7 and Day 21 for critical decisions.',
  ],
  interviewQuestions: [
    { q: 'How do you adapt your instructional strategy for novices versus experienced staff?', a: 'Because of the expertise reversal effect, novices need worked examples, step-by-step scaffolding and clear structure to avoid overload. Experienced staff learn better from challenge-first scenarios and skip-ahead options.' },
    { q: 'What are examples and non-examples, and when do you use them?', a: 'When teaching a concept or classification rule—like what counts as a conflict of interest—showing both clear examples and tricky "near-miss" non-examples sharpens learners\' boundaries.' },
  ],
  questions: [
    mc('q-sd-is-1', 'beginner', C, 'Which instructional strategy is best for complete novices learning a complex multi-step calculation?', ['Unguided trial-and-error from a blank page', 'Worked examples followed by faded guidance and independent practice', 'A 40-minute audio-only podcast', 'Memorising formulas without examples'], 1, 'Worked examples reduce extraneous cognitive load for novices before independent practice.'),
    tf('q-sd-is-2', 'beginner', C, 'Teaching a concept works best when you show both clear examples AND tricky non-examples.', true, 'Non-examples clarify boundaries and prevent over-generalising rules.'),
    mc('q-sd-is-3', 'intermediate', C, 'What does the "expertise reversal effect" warn designers about?', ['Experts forget everything after 5 years', 'Instructional scaffolding that helps novices can actually hinder or frustrate experienced learners', 'Novices prefer harder tests than experts', 'Slides should always be read backwards'], 1, 'Excessive step-by-step guidance creates redundant load for experienced performers.'),
    multi('q-sd-is-4', 'intermediate', C, 'Which THREE instructional mechanics have strong cognitive-psychology evidence for retention?', ['Retrieval practice (active recall)', 'Spaced practice over time', 'Worked examples for novices', 'Decorative background music during reading'], [0, 1, 2], 'Retrieval, spacing and worked examples improve learning; background music adds extraneous load.'),
    match('q-sd-is-5', 'intermediate', C, 'Match each content type to the best primary instructional method.', [['Fixed procedure', 'Demonstration + guided practice + job aid'], ['Classification rule', 'Definition + examples and non-examples'], ['Ambiguous judgement', 'Case scenarios with consequence feedback'], ['Tough conversation', 'Modelled dialogue + role-play with rubric']], 'Instructional methods should match the nature of the performance.'),
    fill('q-sd-is-6', 'beginner', C, 'Actively recalling or applying information from memory rather than passively re-reading it is called ______ practice.', ['retrieval'], 'Retrieval practice strengthens memory pathways and reveals gaps.'),
    order('q-sd-is-7', 'intermediate', C, 'Order the faded-guidance sequence for a novice skill.', ['Study a complete worked example with annotations', 'Complete a partially solved problem with hints', 'Solve a full realistic problem independently', 'Apply on the job with a checklist'], 'Gradually fade scaffolding from worked example to independent performance.'),
    dec('q-sd-is-8', 'decision', 'advanced', C, 'You are designing compliance training on "Spot Bribery Red Flags". Learners keep misclassifying normal client hospitality as bribery.', 'What instructional fix will help most?', ['Make the policy font larger', 'Add side-by-side examples and "near-miss" non-examples comparing acceptable hospitality with actual red flags', 'Add more animations', 'Remove the quiz'], 1, 'Contrasting examples and near-miss non-examples sharpen boundary judgement.'),
    tf('q-sd-is-9', 'intermediate', C, 'Feedback that simply says "Incorrect, try again" is just as effective as feedback explaining why an option fails.', false, 'Explanatory and consequence-based feedback builds mental models; bare right/wrong feedback encourages guessing.'),
    dec('q-sd-is-10', 'case', 'advanced', C, 'Senior engineers complain that a mandatory architecture module forces them through 25 basic drag-and-drop hints they already know.', 'Which principle explains their frustration?', ['Spacing effect', 'Expertise reversal effect', 'Hawthorne effect', 'Kirkpatrick Level 1'], 1, 'Forcing experts through novice-level scaffolding wastes time and causes frustration.'),
  ],
  caseStudyReferences: ['cs-technical-skills', 'cs-banking-compliance'],
  keyTakeaways: [
    'Match instructional methods to the skill type (procedures, concepts, judgement, interpersonal).',
    'Use worked examples, faded guidance, retrieval practice, spacing and explanatory feedback.',
    'Respect the expertise reversal effect: scaffold novices, challenge experts.',
  ],
  references: [
    { citation: 'Clark, R. C. & Mayer, R. E. (2016). e-Learning and the Science of Instruction (4th ed.). Wiley.', kind: 'framework' },
    { citation: 'Kalyuga, S. et al. (2003). The expertise reversal effect. Educational Psychologist, 38(1), 23–31.', kind: 'framework' },
  ],
};
