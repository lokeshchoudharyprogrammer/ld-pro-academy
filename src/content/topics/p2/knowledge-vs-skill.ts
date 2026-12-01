import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const knowledgeVsSkill: TopicInput = {
  id: 'tna-knowledge-vs-skill',
  pathId: 'p2-tna',
  title: 'Knowledge Gap vs Skill Gap',
  description: 'Tell the difference between not knowing what to do and not being able to do it reliably—because each requires a completely different fix.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-root-cause'],
  learningObjectives: [
    'Distinguish a knowledge gap from a skill gap in observable work.',
    'Explain why information dumps fail to close skill gaps.',
    'Match knowledge gaps and skill gaps to the right interventions.',
  ],
  plainEnglish:
    'Knowing the rules of tennis is not the same as being able to serve under pressure. In workplace learning, a knowledge gap means someone does not know the facts, rules or steps; a skill gap means they know what to do, but cannot execute it smoothly, accurately or fast enough without practice and feedback. Treating a skill gap with a slide deck is one of the most common L&D failures.',
  sections: [
    {
      heading: 'Knowledge vs Skill at a glance',
      paragraphs: [],
      table: [
        ['Dimension', 'Knowledge gap', 'Skill gap'],
        ['Core problem', 'Does not know facts, rules, concepts or where to find them', 'Knows what is required, but cannot execute reliably or under pressure'],
        ['Diagnostic clue', '"I didn\'t know that rule changed" or looks up the wrong policy', '"I know the steps, I just freeze / make mistakes when the customer pushes back"'],
        ['Right fix', 'Clear explanation, job aid, searchable reference, quick briefing', 'Deliberate practice, realistic scenarios, role-play, coaching and feedback'],
        ['Common L&D mistake', 'Building a 3-day workshop for simple facts that belong in a job aid', 'Building a 20-minute video or PDF and expecting fluent execution'],
      ],
    },
    {
      heading: 'Why information cannot build skill',
      paragraphs: [
        'In cognitive psychology (Anderson\'s ACT-R distinction between declarative and procedural knowledge), knowing facts ("knowing that") is stored and retrieved differently from executing procedures ("knowing how"). Watching someone demonstrate a software workflow or negotiation technique builds awareness, not fluency.',
        'Fluency only comes from retrieval and execution with corrective feedback—whether in a simulation, sandbox environment or coached live work.',
      ],
      callout: { tone: 'warning', text: 'If learners pass a multiple-choice knowledge test at 95% yet still fail on the job, you almost certainly have a skill gap (or an environmental barrier)—not a knowledge gap.' },
    },
    {
      heading: 'What about attitude or habit gaps?',
      paragraphs: [
        'Sometimes people know the rule AND can do the task, yet do not do it. Before labelling that an "attitude problem", check Mager & Pipe\'s environment questions: is the desired behaviour punished (takes too long), or is the shortcut rewarded?',
      ],
    },
  ],
  steps: [
    { title: 'Observe or test execution, not just recall', detail: 'Ask performers to demonstrate the task or walk through a realistic scenario.' },
    { title: 'Check whether they know the standard', detail: 'If they cannot state the rule or find it, there is a knowledge gap.' },
    { title: 'Check whether they can execute under realistic conditions', detail: 'If they know the rule but stumble in practice, it is a skill gap.' },
    { title: 'Check for environmental barriers', detail: 'If they can do it in a test but not on the job, check tools, time and incentives.' },
    { title: 'Match the intervention', detail: 'Use job aids/briefings for knowledge; use practice/coaching for skill.' },
  ],
  examples: [
    {
      title: 'The "product knowledge" trap in sales',
      body: 'A SaaS company ran monthly product-feature webinars, and reps scored 90% on product quizzes. Yet discovery calls stayed flat. Listening to 15 recorded calls showed reps knew every feature—they just could not weave questions into a live conversation when a buyer interrupted. Replacing half the webinar time with 15-minute peer role-plays and call-coaching feedback lifted qualified pipeline within six weeks.',
    },
  ],
  templateIds: ['tpl-root-cause', 'tpl-skills-gap-matrix'],
  mistakes: [
    { mistake: 'Treating a skill gap with a presentation, PDF or awareness video.', fix: 'Build hands-on practice with specific feedback.' },
    { mistake: 'Forcing people to memorise rarely used facts.', fix: 'Use a searchable job aid for reference knowledge.' },
    { mistake: 'Assuming a high score on a recall quiz proves job readiness.', fix: 'Assess with realistic simulations or observed work.' },
  ],
  bestPractices: [
    'Diagnostic rule: ask "can they explain it?" (knowledge) and "can they do it live?" (skill).',
    'Pair knowledge job aids with skill practice so learners do not waste practice time memorising lookup tables.',
    'Include manager coaching cues so skill practice continues after the session.',
  ],
  interviewQuestions: [
    { q: 'How do you diagnose whether a gap is a knowledge gap or a skill gap?', a: 'I check two things: first, can they explain the rule or find it? If not, it is a knowledge gap. Second, if they know what good looks like, can they actually execute it in a realistic scenario or live observation? If they stumble in execution, it is a skill gap requiring practice and feedback.' },
    { q: 'Why do knowledge quizzes often mislead stakeholders?', a: 'Recall tests only measure declarative knowledge. Someone can score 95% on a policy quiz and still fail to apply it under time pressure or customer pushback.' },
  ],
  questions: [
    mc('q-tna-ks-1', 'beginner', C, 'Which statement best describes a skill gap?', ['The employee has never heard of the new policy', 'The employee knows what to do in theory, but cannot execute it reliably without practice and feedback', 'The employee\'s laptop is broken', 'The employee lacks a login to the portal'], 1, 'A skill gap is an execution gap ("knowing how") that requires practice and feedback.'),
    tf('q-tna-ks-2', 'beginner', C, 'Watching a 15-minute video demonstration is usually enough to close a complex skill gap.', false, 'Videos build awareness/knowledge, not procedural fluency; skills require practice with feedback.'),
    mc('q-tna-ks-3', 'intermediate', C, 'Support agents score 95% on a de-escalation policy quiz, yet still escalate calls prematurely when customers yell.', ['A pure knowledge gap', 'A skill gap (and/or emotional regulation under pressure) needing live practice and coaching', 'An LMS login issue', 'Proof that the quiz was too hard'], 1, 'High quiz scores paired with poor live execution point to a skill gap rather than lack of facts.'),
    match('q-tna-ks-4', 'intermediate', C, 'Match each gap type to the most appropriate primary intervention.', [['Knowledge gap (rarely used rule)', 'Searchable job aid or quick reference'], ['Knowledge gap (new concept)', 'Short clear explanation with examples'], ['Skill gap', 'Realistic practice with corrective feedback'], ['Environmental barrier', 'Fix the tool, process or incentive']], 'Matching the intervention to the cause prevents wasted training.'),
    multi('q-tna-ks-5', 'intermediate', C, 'Which THREE signs indicate a skill gap rather than a knowledge gap?', ['Performers can recite the steps but execute slowly or inaccurately', 'Performance breaks down under time pressure or customer pushback', 'Quality improves noticeably after coached practice', 'Performers have never been told the new deadline exists'], [0, 1, 2], 'Reciting steps without fluent execution under pressure, and responding to coached practice, are hallmarks of a skill gap.'),
    fill('q-tna-ks-6', 'beginner', C, 'Knowing facts ("knowing that") is declarative knowledge, while knowing how to execute is ______ knowledge.', ['procedural'], 'Procedural knowledge ("knowing how") requires practice to become fluent.'),
    order('q-tna-ks-7', 'intermediate', C, 'Order the diagnostic steps to separate knowledge, skill and environmental gaps.', ['Check if performers know the rule or standard', 'Observe whether they can execute in a realistic scenario', 'Check whether workplace tools and incentives allow execution on the job', 'Select job aid, practice or environmental fix accordingly'], 'Test knowledge first, then execution capability, then workplace environment, then match the fix.'),
    dec('q-tna-ks-8', 'decision', 'advanced', C, 'New managers know the company\'s 5-step feedback model by heart, yet avoid tough conversations or rush through them.', 'What is the best L&D recommendation?', ['Send a one-page PDF summarising the 5 steps again', 'Run short, realistic role-play practice with peer/coach feedback on handling defensive reactions', 'Add a 20-question multiple-choice test on the 5 steps', 'Tell HR to make the policy longer'], 1, 'They already know the steps; they need safe, realistic practice and feedback handling tough reactions.'),
    tf('q-tna-ks-9', 'intermediate', C, 'Forcing learners to memorise static reference tables is a good use of skill-practice time.', false, 'Static reference data belongs in a job aid so practice time focuses on judgement and execution.'),
    dec('q-tna-ks-10', 'case', 'advanced', C, 'Warehouse pickers frequently misread a new hazardous-label code introduced last week. When shown the new chart, they immediately identify the right bin.', 'What type of gap is this?', ['Skill gap', 'Knowledge / information gap solved by a point-of-need chart and brief huddle', 'Deep motivational failure', 'Need for a 2-day off-site workshop'], 1, 'Once they see the new chart they can do it immediately—it is a simple knowledge/reference gap.'),
  ],
  caseStudyReferences: ['cs-sales-enablement', 'cs-call-center-quality'],
  keyTakeaways: [
    'Knowledge gaps ("knowing that") are solved with clear info and job aids; skill gaps ("knowing how") require practice and feedback.',
    'High quiz scores do not prove someone can perform under real job pressure.',
    'Always test both recall and execution before designing the solution.',
  ],
  references: [
    { citation: 'Anderson, J. R. (1982). Acquisition of cognitive skill. Psychological Review, 89(4), 369–406.', kind: 'framework' },
    { citation: 'Mager, R. F. & Pipe, P. (1997). Analyzing Performance Problems (3rd ed.). CEP Press.', kind: 'book' },
  ],
};
