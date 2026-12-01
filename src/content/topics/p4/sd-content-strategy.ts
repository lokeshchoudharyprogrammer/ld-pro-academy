import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'solution-architecture' as const;

export const sdContentStrategy: TopicInput = {
  id: 'sd-content-strategy',
  pathId: 'p4-solution-design',
  title: 'Content Strategy',
  description: 'Plan how learning content is created, structured, owned, localised and kept accurate across its lifecycle—so it does not rot after launch.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['sd-solution-architecture'],
  learningObjectives: [
    'Design a content lifecycle plan covering ownership, single source of truth and review cadence.',
    'Structure content into reusable, modular chunks that are cheap to update and localise.',
    'Avoid common content-rot traps such as hard-coded screenshots in video.',
  ],
  plainEnglish:
    'Building a great course is only half the job—keeping it accurate six months later when the software UI or policy changes is the other half. Content Strategy decides where content lives, who owns updating it, how it is chunked into reusable pieces, and how you avoid creating 100 overlapping PDFs and videos that all go stale.',
  sections: [
    {
      heading: 'Why learning content rots (and how to prevent it)',
      paragraphs: [
        'In fast-moving organisations, policies, pricing and software change every quarter. If L&D embeds volatile facts inside compiled SCORM packages or studio-recorded videos, updating one number takes weeks—so content quietly goes out of date and learners stop trusting it.',
      ],
      table: [
        ['Principle', 'What it means', 'Practical pay-off'],
        ['Single source of truth', 'Link to the live policy/SOP rather than copying paragraphs into 5 courses', 'Update once, accurate everywhere'],
        ['Modular chunking', 'Small, standalone assets (3–5 min) instead of 60-min monoliths', 'Swap or retire one chunk without rebuilding the whole course'],
        ['Volatility separation', 'Keep stable principles in practice; put changing facts in text/web job aids', 'Minutes to update instead of weeks'],
        ['Named ownership', 'Every asset has a business owner and a review date', 'Prevents orphan content lingering for years'],
      ],
    },
    {
      heading: 'Designing for localisation and accessibility',
      paragraphs: [],
      bullets: [
        'Avoid text baked into images or videos—use real text and captions so translation and screen readers work cleanly.',
        'Keep idioms, local currency and region-specific examples separate or easy to swap.',
        'Write in plain, concise English (short sentences, active voice) to cut reading load and translation cost.',
      ],
      callout: { tone: 'warning', text: 'Never duplicate the same policy text across an LMS course, a Slack pin, a PDF and a slide deck. Maintain one canonical reference and link to it.' },
    },
    {
      heading: 'Content governance and retirement',
      paragraphs: [
        'Schedule quarterly or semi-annual content audits: archive unused or outdated modules, check broken links, and verify with SMEs that critical compliance and safety materials still match current standards.',
      ],
    },
  ],
  steps: [
    { title: 'Audit existing content before creating new assets', detail: 'Check what already exists in wikis, LMS and shared drives to avoid duplication.' },
    { title: 'Classify content by volatility', detail: 'Separate stable skills from fast-changing rules, prices and UI details.' },
    { title: 'Establish a single source of truth', detail: 'Link to canonical SOPs/job aids instead of copying text into courses.' },
    { title: 'Design modular, localisation-ready assets', detail: 'Avoid baked-in text in graphics and keep chunks small and standalone.' },
    { title: 'Assign owners and review dates', detail: 'Record who verifies accuracy and when the next audit happens.' },
  ],
  examples: [
    {
      title: 'Separating stable skills from volatile UI',
      body: 'A fintech company rebuilt its support training every 2 months because product UI changes broke 40-minute screen-recorded videos. Under a new Content Strategy, L&D moved step-by-step UI clicks into a live, text-and-gif knowledge base maintained by Product Ops, while keeping stable troubleshooting and empathy scenarios in lightweight L&D modules. Maintenance hours dropped by 75%.',
    },
  ],
  templateIds: ['tpl-lsd'],
  mistakes: [
    { mistake: 'Copying policy paragraphs into 6 different eLearning courses.', fix: 'Link to one canonical policy or job aid so updates happen in one place.' },
    { mistake: 'Recording full-screen narrated videos for software that updates monthly.', fix: 'Use lightweight text/annotated-step guides for volatile UIs.' },
    { mistake: 'Publishing content with no owner or review date.', fix: 'Tag every asset with a business owner and 6- or 12-month review cycle.' },
  ],
  bestPractices: [
    'Keep text editable (no text trapped inside PNGs or video frames) for accessibility and translation.',
    'Retire outdated courses visibly—stale content destroys learner trust in the whole LMS.',
    'Use clear naming conventions and tags so learners and designers can actually find assets.',
  ],
  interviewQuestions: [
    { q: 'How do you keep learning content from going out of date in a fast-changing company?', a: 'I separate stable concepts from volatile facts, link to a single source of truth rather than copying policy text into courses, avoid putting changing UI details in heavy video, and assign a business owner and review date to every asset.' },
    { q: 'What makes content easy to localise for global teams?', a: 'Plain, idiom-free language, keeping text out of flattened images or videos, modular chunking so regional examples can be swapped, and using standard caption/subtitle files.' },
  ],
  questions: [
    mc('q-sd-cs-1', 'beginner', C, 'What does "single source of truth" mean in L&D Content Strategy?', ['Every trainer writes their own version of the policy', 'Maintaining one canonical policy/reference and linking to it rather than copying it into multiple courses', 'Using only one LMS vendor', 'Putting all content into one giant PDF'], 1, 'Linking to one canonical source means updates happen once and stay consistent everywhere.'),
    tf('q-sd-cs-2', 'beginner', C, 'Baking text directly into graphics or video frames makes localisation and accessibility easier.', false, 'Text trapped in images or video cannot be read by screen readers or easily translated.'),
    mc('q-sd-cs-3', 'intermediate', C, 'Which format is BEST for software steps that change every 4–6 weeks?', ['A 30-minute studio-narrated video', 'A modular, text-and-screenshot job aid or knowledge-base article', 'A hard-coded animated SCORM game', 'Printed laminated posters'], 1, 'Lightweight text/annotated guides can be updated in minutes when UI changes.'),
    multi('q-sd-cs-4', 'intermediate', C, 'Which THREE practices prevent learning content from rotting after launch?', ['Assigning a named business owner to each asset', 'Scheduling regular review/retirement audits', 'Separating volatile details from stable core modules', 'Copying policy text into every slide deck'], [0, 1, 2], 'Ownership, scheduled audits and volatility separation keep content current.'),
    match('q-sd-cs-5', 'intermediate', C, 'Match each Content Strategy problem to its fix.', [['Policy copied into 8 courses', 'Link to one canonical source of truth'], ['UI changes break videos monthly', 'Move UI steps to lightweight editable job aids'], ['Translation costs are huge', 'Use plain language and avoid text in images'], ['Stale courses clutter the LMS', 'Set review dates and archive retired assets']], 'Good content strategy solves maintenance, cost and trust problems.'),
    fill('q-sd-cs-6', 'beginner', C, 'Breaking content into small, standalone 3–5 minute units that can be updated or reused independently is called ______ chunking.', ['modular'], 'Modular chunking makes updates, reuse and localisation far cheaper.'),
    order('q-sd-cs-7', 'intermediate', C, 'Order the steps of an L&D Content Strategy.', ['Audit existing content to prevent duplication', 'Classify content by how fast it changes', 'Establish a single source of truth for references', 'Design modular, accessible, localisation-ready assets', 'Assign owners and review/retirement dates'], 'Audit first, classify volatility, centralise references, modularise, then govern.'),
    dec('q-sd-cs-8', 'decision', 'advanced', C, 'You are launching a global compliance curriculum in 8 languages. A designer wants to put key rules inside custom-illustrated comic-strip PNGs.', 'What should you advise?', ['Approve the PNGs for all 8 languages', 'Keep all instructional text outside images (or use structured text/captions) so translation and screen readers work cleanly', 'Translate only the English version', 'Remove all visuals'], 1, 'Text baked into PNGs multiplies translation cost and breaks accessibility.'),
    tf('q-sd-cs-9', 'intermediate', C, 'Leaving outdated training live in the LMS hurts learner trust even in your accurate courses.', true, 'Once learners encounter stale rules, they stop trusting the learning platform.'),
    dec('q-sd-cs-10', 'case', 'advanced', C, 'Six months after launch, a sales playbook course teaches a discount rule that Finance changed two months ago, because nobody owns updates.', 'What governance gap caused this?', ['Too many scenarios', 'No assigned content owner or scheduled review trigger tied to policy changes', 'Lack of gamification', 'Font size too small'], 1, 'Without an owner and update trigger, content inevitably drifts out of date.'),
  ],
  caseStudyReferences: ['cs-global-rollout', 'cs-software-training'],
  keyTakeaways: [
    'Separate stable principles from volatile facts—never trap fast-changing details in heavy video.',
    'Link to a single source of truth instead of duplicating policy text across courses.',
    'Assign named owners, review dates and modular, accessible formats from day one.',
  ],
  references: [
    { citation: 'Halvorson, K. & Rach, M. (2012). Content Strategy for the Web (2nd ed.). New Riders.', kind: 'book' },
    { citation: 'W3C Web Accessibility Initiative (WCAG) — Text Alternatives and Accessible Media Guidelines.', kind: 'standard' },
  ],
};
