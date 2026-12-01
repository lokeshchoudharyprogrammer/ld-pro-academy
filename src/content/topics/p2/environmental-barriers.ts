import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const environmentalBarriers: TopicInput = {
  id: 'tna-environmental-barriers',
  pathId: 'p2-tna',
  title: 'Environmental and Process Barriers',
  description: 'Spot broken tools, conflicting incentives, unclear standards and workflow bottlenecks so you do not try to train away a system problem.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-root-cause'],
  learningObjectives: [
    'Classify environmental and process barriers using Gilbert\'s Behavior Engineering Model.',
    'Explain why training fails when workplace incentives or tools work against the desired behaviour.',
    'Hand off non-training barriers constructively to the right operational owners.',
  ],
  plainEnglish:
    'If a warehouse scanner takes 15 seconds per barcode and workers are penalised for missing hourly targets, they will bypass the scan—even if you train them ten times. Environmental and process barriers are everything outside the person\'s head that blocks good performance: broken tools, confusing forms, contradictory KPIs, missing feedback and weak manager follow-up.',
  sections: [
    {
      heading: 'Gilbert\'s Behavior Engineering Model (BEM)',
      paragraphs: [
        'Thomas Gilbert (1978) argued that roughly three-quarters of performance problems stem from the work environment rather than the individual\'s repertoire. His Behavior Engineering Model separates environmental supports from individual capabilities across three rows:',
      ],
      table: [
        ['Category', 'Environmental supports (System)', 'Individual repertoire (Person)'],
        ['Information', 'Clear expectations, timely feedback, usable job aids', 'Knowledge of facts and procedures'],
        ['Instrumentation', 'Reliable tools, clean workflows, ergonomic workspace', 'Physical/mental capacity to do the task'],
        ['Motivation', 'Aligned incentives, fair consequences, recognition', 'Personal motives and willingness'],
      ],
      callout: { tone: 'framework', text: 'Note on Gilbert\'s model: treat the "75% environmental" observation as a famous practitioner heuristic rather than a universal law for every situation—always measure your own workplace causes.' },
    },
    {
      heading: 'Common environmental and process traps',
      paragraphs: [],
      bullets: [
        'Conflicting incentives: praising "quality" in training while paying bonuses solely on speed.',
        'Tool friction: slow, buggy or multi-login software that pushes staff toward risky workarounds.',
        'Unclear standards: managers themselves disagreeing on what "good" looks like.',
        'Missing feedback: employees never hearing whether their output met standard until an annual review.',
        'Broken handoffs: upstream teams sending incomplete data so downstream teams cannot follow the SOP.',
      ],
    },
    {
      heading: 'How L&D should handle non-training barriers',
      paragraphs: [
        'You do not have to fix the ERP system yourself—but you must document the barrier with evidence, quantify its impact, and assign an owner (IT, Operations, HR, Finance) in the TNA report. Never promise that a course will fix a broken process.',
      ],
    },
  ],
  steps: [
    { title: 'Walk the actual workflow', detail: 'Sit with performers and trace every tool, handoff, form and approval.' },
    { title: 'Check metrics and incentives', detail: 'Ask what gets rewarded, what gets ignored and what gets punished.' },
    { title: 'Audit clarity of expectations and feedback', detail: 'Ask performers how they know if they did a good job today.' },
    { title: 'Separate system barriers from skill gaps', detail: 'Use Gilbert\'s BEM or Mager & Pipe to tag each cause.' },
    { title: 'Assign operational owners', detail: 'Partner with IT, Ops or Management to fix barriers before or alongside any training.' },
  ],
  examples: [
    {
      title: 'The "forgotten" CRM notes in field sales',
      body: 'Sales leadership requested CRM training because reps rarely logged call notes. Shadowing reps showed the mobile CRM logged them out every 5 minutes and required 14 mandatory fields after every visit, while commissions depended purely on closed revenue. Fixing the mobile session timeout and trimming mandatory fields to 3 essentials raised logging compliance from 22% to 84% without a single training session.',
    },
  ],
  templateIds: ['tpl-root-cause', 'tpl-tna-report'],
  mistakes: [
    { mistake: 'Building "awareness training" to compensate for a painful or broken tool.', fix: 'Escalate the tool friction to IT/Product with concrete examples from observation.' },
    { mistake: 'Ignoring perverse incentives.', fix: 'Show leadership where current KPIs punish the very behaviour they are asking L&D to train.' },
    { mistake: 'Delivering a blunt "this is not an L&D problem" refusal.', fix: 'Present evidence constructively and propose joint fixes with named owners.' },
  ],
  bestPractices: [
    'Inspect the actual tools and KPIs before blaming employee attitude or skill.',
    'Show the time or error cost of process friction in the TNA report so Ops prioritises the fix.',
    'If training is still needed alongside a process fix, launch the training AFTER the process/tool change.',
  ],
  interviewQuestions: [
    { q: 'How do you spot environmental barriers during a TNA?', a: 'I observe performers in their real tools and ask about metrics and handoffs. Whenever people know what to do but skip it to save time, or work around a slow system, I look at Gilbert\'s environmental row: information, instrumentation (tools/process) and incentives.' },
    { q: 'What do you do when you discover the root cause is a broken system or misaligned KPI, not a skill gap?', a: 'I document the evidence in the TNA report, quantify the impact, and present it as a joint finding with a recommended owner—such as IT or Operations—while advising against wasting budget on training until the barrier is addressed.' },
  ],
  questions: [
    mc('q-tna-eb-1', 'beginner', C, 'Which of the following is an environmental barrier rather than a training need?', ['Staff have never practised a new software shortcut', 'Staff skip a safety check because the required scanner crashes repeatedly and they are judged on speed', 'New hires do not know the company\'s refund rules', 'Analysts struggle to interpret a new statistical chart'], 1, 'A crashing tool and speed-only metrics are environmental barriers in the work system.'),
    match('q-tna-eb-2', 'intermediate', C, 'Match each row of Gilbert\'s Behavior Engineering Model (environmental side) to an example.', [['Information', 'Clear standards, checklists and timely feedback'], ['Instrumentation', 'Fast software, working equipment and clean workflows'], ['Motivation / Incentives', 'Bonus rules and manager recognition aligned to quality']], 'Gilbert\'s environmental row covers Information, Instrumentation and Motivation/Incentives.'),
    tf('q-tna-eb-3', 'beginner', C, 'Training can reliably overcome incentives that reward the opposite behaviour.', false, 'When workplace incentives punish the trained behaviour, people revert to what gets rewarded.'),
    multi('q-tna-eb-4', 'intermediate', C, 'Which THREE are examples of environmental or process barriers?', ['Conflicting KPIs between speed and quality', 'Incomplete handoffs from an upstream department', 'Lack of timely feedback on errors', 'Never having learned how to use pivot tables'], [0, 1, 2], 'Conflicting KPIs, upstream handoffs and missing feedback are environmental/process barriers.'),
    fill('q-tna-eb-5', 'beginner', C, 'Thomas Gilbert\'s framework for separating environmental and individual causes is called the Behavior ______ Model.', ['Engineering'], 'Gilbert\'s Behavior Engineering Model (BEM) is a foundational performance framework.'),
    order('q-tna-eb-6', 'intermediate', C, 'Order the steps for addressing environmental barriers in a TNA.', ['Observe performers in their real workflow and tools', 'Check metrics, incentives and feedback loops', 'Tag environmental vs skill causes using BEM', 'Quantify the impact and assign operational owners', 'Sequence any needed training after system fixes'], 'Observe first, audit incentives/feedback, classify causes, assign owners, and sequence training appropriately.'),
    dec('q-tna-eb-7', 'decision', 'advanced', C, 'A new compliance form takes 20 minutes to fill out because it asks for data already stored in another system. Staff leave fields blank.', 'What should you recommend?', ['A mandatory 1-hour compliance webinar', 'Pre-populating known fields in the form with IT, plus a 2-minute guide once fixed', 'Disciplining staff who leave fields blank', 'Adding a longer quiz at the end of onboarding'], 1, 'Eliminate unnecessary process friction first, then provide brief guidance on the streamlined form.'),
    tf('q-tna-eb-8', 'intermediate', C, 'When L&D finds a non-training barrier, it is best to refuse involvement without documenting the cause.', false, 'Professional L&D documents the evidence, quantifies impact and partners with the operational owner.'),
    mc('q-tna-eb-9', 'intermediate', C, 'Why should you launch training AFTER a broken process or tool is fixed rather than before?', ['Learners will forget the old tool', 'Training people on a broken workflow teaches workarounds and has to be redone once the tool changes', 'LMS licences expire monthly', 'SMEs prefer working after launches'], 1, 'Training before a process fix wastes effort and teaches habits that immediately become obsolete.'),
    dec('q-tna-eb-10', 'case', 'advanced', C, 'Call-centre agents are trained to "take time to build rapport", yet their dashboard flashes red after 180 seconds and supervisors penalise long calls.', 'What is the primary barrier?', ['Agents lack empathy', 'Conflicting incentives and real-time measurement pressure', 'Poor audio quality', 'Lack of product knowledge'], 1, 'Real-time red alerts and supervisor penalties punish the exact behaviour training asked for.'),
  ],
  caseStudyReferences: ['cs-call-center-quality', 'cs-manufacturing-safety'],
  keyTakeaways: [
    'Tools, processes, standards, feedback and incentives drive a large share of workplace performance.',
    'Use Gilbert\'s Behavior Engineering Model to separate environmental supports from individual skill.',
    'Document non-training barriers with evidence and hand them to named operational owners.',
  ],
  references: [
    { citation: 'Gilbert, T. F. (1978). Human Competence: Engineering Worthy Performance. McGraw-Hill.', kind: 'framework' },
    { citation: 'Mager, R. F. & Pipe, P. (1997). Analyzing Performance Problems (3rd ed.). CEP Press.', kind: 'book' },
  ],
};
