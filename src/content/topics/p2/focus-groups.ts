import type { TopicInput } from '../types';
import { mc, multi, tf, fill, order, match, dec } from '../qb';

const C = 'tna' as const;

export const focusGroups: TopicInput = {
  id: 'tna-focus-groups',
  pathId: 'p2-tna',
  title: 'Focus Groups',
  description: 'Facilitate small, structured group discussions that surface shared workflow problems, nuanced context and team norms.',
  difficulty: 'intermediate',
  competency: C,
  estimatedMinutes: 20,
  prerequisites: ['tna-what-is-tna', 'tna-stakeholder-interviews'],
  learningObjectives: [
    'Decide when focus groups add value over 1-on-1 interviews or surveys.',
    'Structure group composition and facilitation to prevent groupthink and hierarchy bias.',
    'Synthesise focus group themes into actionable TNA findings.',
  ],
  plainEnglish:
    'A focus group brings 6–10 people together for a guided 45–60 minute conversation. Unlike a survey, people can react to each other\'s examples and explain *why* a workaround exists. The danger is that one loud voice—or having a manager in the room—silences everyone else. Good composition and facilitation solve that.',
  sections: [
    {
      heading: 'Why use focus groups (and when not to)',
      paragraphs: [
        'Focus groups shine when you want to explore how a team experiences a shared process, test whether a theme from interviews holds across peers, or uncover unwritten norms.',
        'Avoid focus groups for sensitive topics (like manager behaviour or compliance shortcuts if trust is low), or when you need precise individual skill measurements.',
      ],
      table: [
        ['Factor', 'Recommended practice', 'Why it matters'],
        ['Group size', '6–8 participants (max 10)', 'Large enough for variety, small enough for everyone to speak'],
        ['Homogeneity', 'Peer groups without their direct managers', 'Hierarchy shuts down honest discussion of barriers'],
        ['Duration', '45–60 minutes with 5–7 core questions', 'Respects work schedules and allows depth'],
        ['Roles', '1 facilitator + 1 dedicated note-taker', 'Facilitator manages flow; note-taker captures quotes and counts'],
      ],
    },
    {
      heading: 'Preventing groupthink and dominant voices',
      paragraphs: [],
      bullets: [
        'Start with 2 minutes of silent writing (sticky notes or chat) before open discussion so introverts contribute first.',
        'Use round-robin check-ins on key questions: "Let\'s hear one example from each region."',
        'Ask for specific recent incidents ("Tell me about the last time this broke down") rather than general opinions.',
        'Gently park off-topic complaints and bring the group back to the task.',
      ],
      callout: { tone: 'warning', text: 'Never mix frontline staff and their line managers in the same TNA focus group if you want candid feedback about coaching, workload or shortcuts.' },
    },
    {
      heading: 'Synthesising without cherry-picking',
      paragraphs: [
        'Do not quote the most dramatic story as if everyone agreed. Track how many participants raised or endorsed each theme, note disagreements across roles or sites, and cross-check with hard data.',
      ],
    },
  ],
  steps: [
    { title: 'Define the focus group goal', detail: 'Clarify what questions group discussion can answer better than a survey.' },
    { title: 'Form separate peer groups', detail: 'Invite 6–8 peers per session; keep managers in a separate manager session.' },
    { title: 'Prepare a structured discussion guide', detail: 'Write 5–7 open, behaviour-focused prompts with follow-ups.' },
    { title: 'Facilitate with silent-start and round-robin techniques', detail: 'Ensure every voice is heard and one person does not dominate.' },
    { title: 'Debrief and code themes immediately', detail: 'Review notes with the note-taker right after the session while context is fresh.' },
  ],
  examples: [
    {
      title: 'Separating managers and agents in a call-centre TNA',
      body: 'To understand why after-call wrap-up times had doubled, an L&D lead ran two separate 50-minute focus groups: one with 7 frontline agents and one with 6 team leads. In the peer-only agent group—starting with silent sticky notes—agents revealed they were copying notes into three disconnected trackers because team leads did not trust the CRM report. Mixing team leads into that room would likely have hidden the real cause.',
    },
  ],
  templateIds: ['tpl-stakeholder-interview'],
  mistakes: [
    { mistake: 'Putting managers and their direct reports in the same focus group.', fix: 'Run separate peer sessions for managers and individual contributors.' },
    { mistake: 'Letting one vocal participant steer the entire 60 minutes.', fix: 'Use silent brainstorming first and invite quieter members directly.' },
    { mistake: 'Running a focus group with no note-taker.', fix: 'Always bring a note-taker (or record with explicit consent) so you can focus on facilitating.' },
  ],
  bestPractices: [
    'Run at least 2–3 groups per key segment so one unusual room does not skew your findings.',
    'Ask for concrete examples ("the last time this happened") rather than hypotheticals.',
    'Note both consensus and minority views in your summary.',
  ],
  interviewQuestions: [
    { q: 'How do you keep a TNA focus group from being dominated by one person or derailed by complaining?', a: 'I keep groups to 6–8 peers without their managers, use a structured 5–7 question guide, start key prompts with 2 minutes of silent writing so everyone\'s view is captured, and redirect general venting toward specific recent examples.' },
    { q: 'When would you choose 1-on-1 interviews instead of a focus group?', a: 'When the topic is politically sensitive, when I need deep individual task walkthroughs, or when participants have very different power levels.' },
  ],
  questions: [
    mc('q-tna-fg-1', 'beginner', C, 'What is the ideal size for most TNA focus groups?', ['2–3 people', '6–8 people', '25–30 people', '50+ people'], 1, 'Six to eight participants give diverse perspectives while still allowing everyone time to speak.'),
    tf('q-tna-fg-2', 'beginner', C, 'Mixing frontline employees and their direct supervisors in the same focus group usually produces the most candid feedback.', false, 'Hierarchy inhibits candour; run separate peer sessions for managers and frontline staff.'),
    mc('q-tna-fg-3', 'intermediate', C, 'Which facilitation technique best prevents extroverts from anchoring the whole discussion?', ['Letting the loudest person speak first', 'Starting with 2 minutes of silent individual writing before sharing', 'Skipping introductions', 'Asking only yes/no questions'], 1, 'Silent writing captures everyone\'s independent thoughts before group dynamics take over.'),
    multi('q-tna-fg-4', 'intermediate', C, 'Which THREE situations are good fits for a TNA focus group?', ['Exploring shared workflow friction across a team', 'Understanding why people use informal workarounds', 'Testing whether themes from interviews resonate across peers', 'Measuring individual confidential performance ratings'], [0, 1, 2], 'Focus groups excel at shared workflow context and norms, not confidential individual ratings.'),
    match('q-tna-fg-5', 'intermediate', C, 'Match each focus group risk to its mitigation.', [['Dominant participant', 'Silent writing + round-robin turns'], ['Hierarchy silencing staff', 'Separate peer-only sessions'], ['Missing nuances while facilitating', 'Dedicated note-taker'], ['Cherry-picking dramatic quotes', 'Track theme frequency across participants']], 'Structured facilitation and note-taking counter common group biases.'),
    fill('q-tna-fg-6', 'beginner', C, 'When one loud voice or peer pressure causes a group to agree prematurely without surfacing real differences, it is called ______.', ['groupthink'], 'Groupthink is a key risk in focus groups that structured prompts help prevent.'),
    order('q-tna-fg-7', 'intermediate', C, 'Order the steps for running a TNA focus group.', ['Define the goal and target peer segments', 'Form groups of 6–8 peers without managers', 'Prepare a 5–7 question guide', 'Facilitate using silent-start and concrete examples', 'Debrief and code themes with the note-taker'], 'Plan goal and peer groups first, build the guide, facilitate cleanly, then debrief immediately.'),
    dec('q-tna-fg-8', 'decision', 'advanced', C, 'In a focus group, one senior specialist repeatedly interrupts junior staff and dismisses their difficulties as "just laziness".', 'What should you do as facilitator?', ['Agree with the senior specialist to keep peace', 'Thank them for their view, remind the group that all experiences are valid data, and ask each junior member to share their recent example in turn', 'End the focus group immediately', 'Ask the junior staff to stay silent'], 1, 'Protect psychological safety and actively invite quieter voices without escalating conflict.'),
    tf('q-tna-fg-9', 'intermediate', C, 'A single focus group of 6 people is enough to represent an entire 2,000-person global workforce.', false, 'Run multiple groups across key segments and triangulate with survey or performance data.'),
    dec('q-tna-fg-10', 'decision', 'advanced', C, 'You need to find out whether regional teams are skipping a compliance step because of local manager pressure.', 'Should you use a mixed focus group or 1-on-1 confidential interviews?', ['A mixed focus group with managers and staff', 'Confidential 1-on-1 interviews (or an anonymous survey)', 'A public town hall', 'A group chat poll with names visible'], 1, 'Sensitive topics involving manager pressure require confidential 1-on-1 interviews or anonymous methods.'),
  ],
  caseStudyReferences: ['cs-customer-support', 'cs-org-transformation'],
  keyTakeaways: [
    'Keep focus groups to 6–8 peers without direct managers in the room.',
    'Use silent starts, concrete examples and a dedicated note-taker to avoid groupthink.',
    'Track theme frequency across multiple groups rather than quoting the loudest story.',
  ],
  references: [
    { citation: 'Krueger, R. A. & Casey, M. A. (2015). Focus Groups: A Practical Guide for Applied Research (5th ed.). SAGE.', kind: 'book' },
    { citation: 'Rossett, A. (2009). First Things Fast: A Handbook for Performance Analysis (2nd ed.). Pfeiffer.', kind: 'book' },
  ],
};
