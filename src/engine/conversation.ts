import type { Conversation, ConversationDimension } from '@/content/schema';

export const DIMENSIONS: { id: ConversationDimension; label: string }[] = [
  { id: 'professionalism', label: 'Professionalism' },
  { id: 'clarity', label: 'Clarity' },
  { id: 'business', label: 'Business understanding' },
  { id: 'questioning', label: 'Question quality' },
  { id: 'negotiation', label: 'Negotiation' },
  { id: 'confidence', label: 'Confidence' },
  { id: 'challenge', label: 'Challenging assumptions' },
];

export interface ConvTurn {
  nodeId: string;
  choiceId: string;
}

export interface ConvState {
  conversationId: string;
  nodeId: string;
  turns: ConvTurn[];
}

export function initConversation(c: Conversation): ConvState {
  return { conversationId: c.id, nodeId: c.startNodeId, turns: [] };
}

export function getNode(c: Conversation, id: string) {
  const n = c.nodes.find((x) => x.id === id);
  if (!n) throw new Error(`Conversation ${c.id}: missing node ${id}`);
  return n;
}

export function choose(c: Conversation, s: ConvState, choiceId: string): ConvState {
  const node = getNode(c, s.nodeId);
  const choice = node.choices.find((ch) => ch.id === choiceId);
  if (!choice) return s;
  return { ...s, nodeId: choice.next, turns: [...s.turns, { nodeId: node.id, choiceId }] };
}

export function isFinished(c: Conversation, s: ConvState) {
  const n = getNode(c, s.nodeId);
  return n.choices.length === 0;
}

export interface ConvScore {
  /** Each dimension normalised to 0..100 (50 = neutral). */
  dimensions: Record<ConversationDimension, number>;
  overall: number;
  outcome?: { tone: 'positive' | 'mixed' | 'negative'; summary: string };
}

export function scoreConversation(c: Conversation, s: ConvState): ConvScore {
  const raw: Record<ConversationDimension, { sum: number; n: number }> = Object.fromEntries(
    DIMENSIONS.map((d) => [d.id, { sum: 0, n: 0 }]),
  ) as never;
  for (const t of s.turns) {
    const choice = getNode(c, t.nodeId).choices.find((ch) => ch.id === t.choiceId);
    if (!choice) continue;
    for (const [dim, v] of Object.entries(choice.scores)) {
      const r = raw[dim as ConversationDimension];
      r.sum += v ?? 0;
      r.n += 1;
    }
  }
  const dimensions = Object.fromEntries(
    DIMENSIONS.map((d) => {
      const r = raw[d.id];
      // average in -2..+2 mapped to 0..100; untouched dimensions sit at 50
      const v = r.n ? Math.round(((r.sum / r.n + 2) / 4) * 100) : 50;
      return [d.id, v];
    }),
  ) as Record<ConversationDimension, number>;
  const touched = DIMENSIONS.filter((d) => raw[d.id].n > 0);
  const overall = touched.length
    ? Math.round(touched.reduce((a, d) => a + dimensions[d.id], 0) / touched.length)
    : 0;
  return { dimensions, overall, outcome: getNode(c, s.nodeId).outcome };
}
