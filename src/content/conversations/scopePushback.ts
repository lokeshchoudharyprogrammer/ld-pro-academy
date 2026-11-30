import type { ConversationInput } from './types';

export const scopePushback: ConversationInput = {
  id: 'conv-scope-pushback',
  title: 'The COO wants more modules',
  skill: 'Pushing back on scope creep with a senior stakeholder',
  competency: 'stakeholder-management',
  difficulty: 'intermediate',
  characterId: 'ch-vp-ops',
  situation:
    'Week 3 of the billing performance project. Marcus Reed (VP Customer Operations) calls you in after the COO\'s office asked to add company history, all product lines and customer empathy modules for all 500 agents. You know these additions would add ~$42k, 5 weeks and miss the board review.',
  startNodeId: 'n1',
  nodes: [
    {
      id: 'n1',
      narration: 'Marcus doesn\'t look up from his laptop.',
      line: 'The COO\'s office wants those extra modules in. Just add them — it\'s not a debate. How fast can you do it?',
      choices: [
        {
          id: 'c1',
          text: 'Understood — I can see why they want broader coverage. Before I commit to dates, can I show you in two minutes what the additions do to the board deadline and the CSAT target?',
          scores: { professionalism: 2, clarity: 2, business: 2, negotiation: 2, confidence: 1 },
          reaction: 'Marcus looks up. "Two minutes."',
          feedback: 'You acknowledged the request, avoided an immediate yes or no, and anchored the conversation in his own goals — the board deadline and CSAT.',
          next: 'n2',
        },
        {
          id: 'c2',
          text: 'Sure, I\'ll add them. I\'ll find a way to make it work.',
          scores: { professionalism: 1, negotiation: -2, challenge: -2, confidence: -1, business: -1 },
          reaction: 'Marcus nods and goes back to his laptop. Meeting over.',
          feedback: 'Saying yes without assessing impact commits you to a plan you know will miss the deadline. That is not service — it is a deferred failure.',
          next: 'end-bad',
        },
        {
          id: 'c3',
          text: 'That\'s out of scope. We agreed the scope at kickoff.',
          scores: { professionalism: -1, negotiation: -2, clarity: 1, confidence: 1, challenge: 1 },
          reaction: '"I don\'t care what we agreed at kickoff. The COO asked."',
          feedback: 'Technically correct, but quoting process at a senior stakeholder under pressure sounds defensive. Lead with business impact, not rules.',
          next: 'n2b',
        },
      ],
    },
    {
      id: 'n2',
      line: 'Go on.',
      choices: [
        {
          id: 'c4',
          text: 'Adding the modules for all 500 agents costs about $42k, five weeks of build and 2,000 agent-hours off the phones. That pushes results past the board meeting. None of them target the billing calls that are driving CSAT down.',
          scores: { business: 2, clarity: 2, confidence: 2, challenge: 2 },
          reaction: 'He leans back. "So if I add them, I walk into the board with nothing to show."',
          feedback: 'Quantified, specific and tied to his outcome. Data turns a political request into a business decision.',
          next: 'n3',
        },
        {
          id: 'c5',
          text: 'Well, it would be a lot more work for my team and we\'re already stretched.',
          scores: { business: -2, confidence: -1, clarity: -1 },
          reaction: '"Everyone\'s stretched. That\'s not a reason."',
          feedback: 'Framing the problem as your workload makes it about you, not the business. Senior stakeholders respond to impact on their goals.',
          next: 'n2b',
        },
      ],
    },
    {
      id: 'n2b',
      narration: 'Marcus is getting irritated.',
      line: 'Look, I need to give the COO an answer today. What exactly is the problem?',
      choices: [
        {
          id: 'c6',
          text: 'The problem is timing and focus: the additions add five weeks and $42k and don\'t address billing calls. I want you to walk into the board with CSAT results, not a course catalogue.',
          scores: { business: 2, clarity: 2, negotiation: 1, confidence: 1, professionalism: 1 },
          reaction: '"…Fine. What do you suggest?"',
          feedback: 'You recovered by reframing around his outcome. It is never too late to bring the conversation back to business impact.',
          next: 'n3',
        },
        {
          id: 'c7',
          text: 'I guess we could try to squeeze some of it in.',
          scores: { confidence: -2, negotiation: -1, clarity: -1 },
          reaction: '"Good. Squeeze all of it in."',
          feedback: 'Vague concessions invite more pressure. Offer specific options instead.',
          next: 'end-bad',
        },
      ],
    },
    {
      id: 'n3',
      line: 'Fine. But I can\'t just tell the COO "no". What do I tell her?',
      choices: [
        {
          id: 'c8',
          text: 'Tell her "yes, in phase 2". For now I\'ll add a one-page product-overview job aid this week at minimal cost. I\'ll log the rest as a change request and we\'ll decide after we have billing results. I can draft a short note for you to send her.',
          scores: { negotiation: 2, business: 2, professionalism: 2, clarity: 2, confidence: 1 },
          reaction: 'Marcus almost smiles. "Draft it. If she pushes, I\'ll bring you in."',
          feedback: 'Excellent. You gave him something to say yes to, a quick win, a formal change path, and you made him look good to his boss. This is influencing without authority.',
          next: 'end-good',
        },
        {
          id: 'c9',
          text: 'Tell her the L&D team decided it isn\'t a priority.',
          scores: { professionalism: -2, negotiation: -2, business: -1 },
          reaction: '"I\'m not putting it like that."',
          feedback: 'This puts Marcus in a bad position with his boss and makes L&D look obstructive. Help him say yes to something.',
          next: 'end-mixed',
        },
        {
          id: 'c10',
          text: 'Maybe we could add half of the modules and cut some practice labs to make room?',
          scores: { negotiation: -1, business: -2, challenge: -1 },
          reaction: '"If that works, do it."',
          feedback: 'Trading away the practice labs — the part that drives behaviour change — to fit low-value content weakens the solution. Protect what drives the result.',
          next: 'end-mixed',
        },
      ],
    },
    {
      id: 'end-good',
      line: 'Send me the note by two o\'clock.',
      outcome: {
        tone: 'positive',
        summary: 'Scope protected, stakeholder supported. The COO accepts a phase-2 change request and the job aid quick win. Trust increased.',
      },
    },
    {
      id: 'end-mixed',
      line: 'Let\'s just get on with it.',
      outcome: {
        tone: 'mixed',
        summary: 'You avoided the worst outcome, but either the relationship or the solution design took a hit. Next time, offer a specific alternative he can say yes to.',
      },
    },
    {
      id: 'end-bad',
      line: 'Great. Send me the new timeline.',
      outcome: {
        tone: 'negative',
        summary: 'You accepted scope creep without analysing impact. The project will miss the board review and the additions will not move CSAT.',
      },
    },
  ],
  debrief:
    'Effective scope pushback follows a pattern: acknowledge the request, quantify impact on the stakeholder\'s own goals, offer options (phase it, a lighter alternative, a formal change request), and help the stakeholder communicate upward. Never say a flat no; never say an unexamined yes.',
};
