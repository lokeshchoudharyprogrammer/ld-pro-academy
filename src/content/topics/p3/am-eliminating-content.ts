import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'action-mapping' as const;

export const amEliminatingContent: TopicInput = {
  id: 'am-eliminating-content',
  pathId: 'p3-action-mapping',
  title: 'Eliminating Unnecessary Content',
  description: 'Strip out "nice-to-know" fluff, legacy slides and ego-driven content—and bring SMEs along without political battles.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['am-necessary-information'],
  learningObjectives: [
    'Identify common forms of unnecessary content that bloat corporate training.',
    'Use the action map as an objective filter to cut or relocate non-essential material.',
    'Negotiate content cuts diplomatically with SMEs and stakeholders.',
  ],
  plainEnglish:
    'Every extra slide in a course has a real cost: it steals learners\' attention from what matters, increases cognitive load, and wastes hours of employee time. Eliminating unnecessary content is not about being rude to SMEs—it is about using the action map to show what belongs in practice, what belongs in a reference library, and what does not help the business goal at all.',
  sections: [
    {
      heading: 'The hidden cost of "just in case" content',
      paragraphs: [
        'Cognitive Load Theory (Sweller) shows that working memory is strictly limited. Packing a module with background history, edge cases and "nice-to-know" trivia actively crowds out the critical decisions learners need to remember.',
        'At scale, cutting 20 minutes of fluff from a mandatory course for 2,000 employees saves more than 660 work hours—time people can spend doing their actual jobs.',
      ],
      callout: { tone: 'warning', text: 'Watch out for "just in case" and "SME pride" content. If a piece of information does not support a priority action on the map, it is a candidate to cut or move to optional reference.' },
    },
    {
      heading: 'Common fluff to cut or relocate',
      paragraphs: [],
      table: [
        ['Content type', 'Why SMEs include it', 'What to do instead'],
        ['Company / department history', '"New hires should appreciate our journey"', 'Move to an optional intranet welcome page'],
        ['Every possible edge case (0.5% of cases)', '"What if this rare thing happens?"', 'Put edge cases in a searchable FAQ/knowledge base'],
        ['Exhaustive definitions & acronyms', '"They need to know the terminology"', 'Explain terms briefly in context only when used'],
        ['Generic soft-skill platitudes ("Communication is key")', 'Padding or habit', 'Delete completely; replace with realistic scenarios'],
      ],
    },
    {
      heading: 'Saying "no" to content without alienating SMEs',
      paragraphs: [
        'Never tell an SME "your content is boring or useless." Instead, point to the agreed business goal and action map together: "We have 25 minutes of learner time. Keeping this 10-minute history means cutting two realistic customer scenarios. Which one moves our error metric more?"',
      ],
    },
  ],
  steps: [
    { title: 'Audit every piece of draft content against the action map', detail: 'Ask: "Which priority behaviour and practice activity does this directly support?"' },
    { title: 'Tag items: Essential / Reference / Cut', detail: 'Sort content into in-course essentials, searchable job aids, or cuts.' },
    { title: 'Calculate the time-and-load cost', detail: 'Show how many minutes (and workforce hours) extra slides add.' },
    { title: 'Negotiate trade-offs with SMEs using the goal', detail: 'Let the SME choose between keeping fluff or keeping high-impact practice.' },
    { title: 'Archive relocated material in a reference link', detail: 'Giving SMEs an optional "Learn More" home often resolves resistance.' },
  ],
  examples: [
    {
      title: 'Trimming a 90-minute onboarding deck to 25 minutes',
      body: 'A product SME handed L&D an 85-slide deck covering architecture diagrams, 10 years of product history, and every admin setting. Using the action map (goal: reduce first-week support escalations), the designer showed that only 3 troubleshooting decisions drove 80% of escalations. They moved the architecture diagrams to a wiki link, cut the history, and built a 25-minute interactive troubleshooting lab—raising new-hire first-week resolution rates.',
    },
  ],
  templateIds: ['tpl-action-map'],
  mistakes: [
    { mistake: 'Including every rare edge case in core training "just in case".', fix: 'Handle rare edge cases in a searchable knowledge base or escalation path.' },
    { mistake: 'Deleting SME content silently without explaining why.', fix: 'Review cuts collaboratively against the business goal and offer a reference-library option.' },
    { mistake: 'Measuring course value by seat time ("it\'s a 2-hour course so it\'s thorough").', fix: 'Value comes from behaviour change, not hours spent clicking "Next".' },
  ],
  bestPractices: [
    'Use the "parking lot" / optional wiki link technique so SMEs feel heard without bloating the course.',
    'Frame cuts around respecting learners\' time and protecting working memory.',
    'Run a ruthless pass on every draft: if you cut this paragraph, would anyone fail the practice?',
  ],
  interviewQuestions: [
    { q: 'How do you push back when an SME insists on keeping 40 slides of background information?', a: 'I anchor the conversation on the agreed business goal and the learner\'s limited time. I show the trade-off—keeping 40 slides squeezes out realistic practice—and offer a respectful alternative: move the background to an optional reference link while keeping the core module focused on decisions.' },
    { q: 'Why does unnecessary content actually hurt learning, not just waste time?', a: 'Because working memory is limited. Extra facts, edge cases and jargon increase extraneous cognitive load, making it harder for learners to spot and remember the critical decision rules.' },
  ],
  questions: [
    mc('q-am-ec-1', 'beginner', C, 'What is the best test to decide whether a piece of content belongs in an Action-Mapped course?', ['Whether the SME spent a lot of time writing it', 'Whether it directly supports a priority action and practice activity tied to the business goal', 'Whether it makes the course at least 60 minutes long', 'Whether it appears in the old manual'], 1, 'Every piece of content must earn its place by supporting a priority action and practice activity.'),
    tf('q-am-ec-2', 'beginner', C, 'Including extra "nice-to-know" background slides has zero downside as long as learners click through them.', false, 'Extraneous content increases cognitive load, dilutes key messages and wastes significant workforce hours.'),
    mc('q-am-ec-3', 'intermediate', C, 'What is the most diplomatic way to handle an SME\'s cherished background diagram that does not support any priority action?', ['Delete it without telling them', 'Put it in an optional "Reference / Learn More" link while keeping core training focused on decisions', 'Make it a mandatory 10-minute video', 'Turn it into 5 quiz questions'], 1, 'Relocating non-essential material to an optional reference link respects the SME while protecting the learner.'),
    multi('q-am-ec-4', 'intermediate', C, 'Which THREE types of content are prime candidates to cut or move to a reference library?', ['10-year history of the internal department', 'Rare edge cases occurring in < 1% of work', 'Generic motivational platitudes ("Quality matters")', 'The core decision criteria needed on every customer call'], [0, 1, 2], 'History, ultra-rare edge cases and platitudes bloat courses; core decision criteria stay.'),
    match('q-am-ec-5', 'intermediate', C, 'Match each content-cutting objection to the best L&D response.', [['"What if they face a rare edge case?"', 'Put edge cases in a searchable FAQ/knowledge base'], ['"They should appreciate our history"', 'Place in an optional welcome link outside core training'], ['"We paid for a 1-hour slot"', 'Use the time for extra realistic practice, not extra slides']], 'Each objection has a constructive, learner-focused alternative.'),
    fill('q-am-ec-6', 'beginner', C, 'Adding irrelevant background details overloads working memory, increasing extraneous ______ load.', ['cognitive'], 'Reducing extraneous cognitive load helps learners focus on critical job decisions.'),
    order('q-am-ec-7', 'intermediate', C, 'Order the steps for eliminating unnecessary content.', ['Check every draft item against the action map', 'Tag items as Essential, Reference or Cut', 'Estimate the time and cognitive-load cost of extras', 'Negotiate trade-offs with SMEs anchored to the business goal', 'Relocate useful background to optional links'], 'Audit against the map, tag, quantify cost, negotiate via the goal, and relocate reference material.'),
    dec('q-am-ec-8', 'decision', 'advanced', C, 'A stakeholder asks you to convert an existing 120-slide compliance deck into eLearning "without removing any slide so Legal is happy."', 'What is the best approach?', ['Convert all 120 slides verbatim with Next buttons', 'Map the actual compliance decisions/risks, keep the 20-minute scenario core mandatory, and house the full 120-slide policy as an attested reference document', 'Refuse to work with Legal', 'Delete slides secretly'], 1, 'Pairing lean scenario practice with an accessible reference document satisfies Legal without torturing learners.'),
    tf('q-am-ec-9', 'intermediate', C, 'Cutting 15 minutes of fluff from a mandatory course for 2,000 employees saves hundreds of productive work hours.', true, '2,000 × 0.25 hours = 500 work hours saved, plus better focus on what actually matters.'),
    dec('q-am-ec-10', 'document-review', 'advanced', C, 'A module on "Handling Refund Disputes" opens with: Slide 1–4: History of Payments; Slide 5–8: Global Banking Acronyms; Slide 9: One short scenario.', 'What is the main design flaw?', ['Too many scenarios', 'Most of the module is unnecessary background and jargon before a single brief activity', 'It uses slides', 'It lacks acronyms'], 1, 'Learners spend 80% of the time on irrelevant history and acronyms instead of practising refund decisions.'),
  ],
  caseStudyReferences: ['cs-banking-compliance', 'cs-global-rollout'],
  keyTakeaways: [
    'Unnecessary content increases cognitive load, buries critical rules and wastes workforce hours.',
    'Sort every piece of content into Essential (in practice), Reference (job aid / optional link) or Cut.',
    'Negotiate cuts with SMEs by pointing back to the business goal and learner time trade-offs.',
  ],
  references: [
    { citation: 'Moore, C. (2017). Map It: The Hands-On Guide to Strategic Training Design. Montesa Press.', kind: 'book' },
    { citation: 'Sweller, J., Ayres, P. & Kalyuga, S. (2011). Cognitive Load Theory. Springer.', kind: 'framework' },
  ],
};
