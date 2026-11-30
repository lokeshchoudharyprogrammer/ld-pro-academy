/**
 * Simulation engine shared by the case-study simulator and the capstone.
 *
 * Pure reducer: (state, action) -> state. Screens dispatch actions and render
 * state; all business rules (information reveal, consequences, scoring) live
 * here so they can be unit tested.
 */
import type { CaseStudy, CompetencyId, Decision, DecisionOption, Effects } from '@/content/schema';

export interface Metrics {
  budget: number;
  daysUsed: number;
  trust: number; // 0..100
  quality: number; // 0..100
  impact: number; // 0..100
}

export interface LogEntry {
  kind: 'event' | 'investigation' | 'decision' | 'stage';
  stageId: string;
  refId: string;
  title: string;
  body: string;
  tone: 'positive' | 'neutral' | 'negative';
}

export interface SimState {
  caseId: string;
  stageIndex: number;
  revealed: string[]; // investigation ids
  decisions: Record<string, string>; // decisionId -> optionId
  hintsUsed: string[]; // decisionIds
  eventsSeen: string[];
  metrics: Metrics;
  log: LogEntry[];
  finished: boolean;
  startedAt: string;
  finishedAt?: string;
}

export type SimAction =
  | { type: 'investigate'; investigationId: string }
  | { type: 'decide'; decisionId: string; optionId: string }
  | { type: 'hint'; decisionId: string }
  | { type: 'advance' }
  | { type: 'restart' };

const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));

export function applyEffects(m: Metrics, e: Effects | undefined): Metrics {
  if (!e) return m;
  return {
    budget: m.budget + (e.budget ?? 0),
    daysUsed: m.daysUsed + (e.days ?? 0),
    trust: clamp(m.trust + (e.trust ?? 0)),
    quality: clamp(m.quality + (e.quality ?? 0)),
    impact: clamp(m.impact + (e.impact ?? 0)),
  };
}

export function initSim(cs: CaseStudy, now = new Date().toISOString()): SimState {
  const base: SimState = {
    caseId: cs.id,
    stageIndex: 0,
    revealed: [],
    decisions: {},
    hintsUsed: [],
    eventsSeen: [],
    metrics: { budget: cs.startingBudget, daysUsed: 0, trust: 50, quality: 50, impact: 50 },
    log: [],
    finished: false,
    startedAt: now,
  };
  return enterStage(cs, base, 0);
}

function enterStage(cs: CaseStudy, s: SimState, index: number): SimState {
  const stage = cs.stages[index];
  let next: SimState = { ...s, stageIndex: index };
  next.log = [
    ...next.log,
    { kind: 'stage', stageId: stage.id, refId: stage.id, title: stage.title, body: stage.brief, tone: 'neutral' },
  ];
  if (stage.event && !s.eventsSeen.includes(stage.event.id)) {
    next = {
      ...next,
      eventsSeen: [...next.eventsSeen, stage.event.id],
      metrics: applyEffects(next.metrics, stage.event.effects),
      log: [
        ...next.log,
        {
          kind: 'event',
          stageId: stage.id,
          refId: stage.event.id,
          title: stage.event.title,
          body: stage.event.body,
          tone: 'negative',
        },
      ],
    };
  }
  return next;
}

export function currentStage(cs: CaseStudy, s: SimState) {
  return cs.stages[s.stageIndex];
}

/** Options visible for a decision given what has been investigated. */
export function visibleOptions(decision: Decision, s: SimState): DecisionOption[] {
  return decision.options.filter((o) => !o.requires || s.revealed.includes(o.requires));
}

export function stageComplete(cs: CaseStudy, s: SimState, index = s.stageIndex): boolean {
  return cs.stages[index].decisions.every((d) => s.decisions[d.id] !== undefined);
}

export function simReducer(cs: CaseStudy, s: SimState, action: SimAction): SimState {
  if (action.type === 'restart') return initSim(cs);
  if (s.finished) return s;
  const stage = currentStage(cs, s);

  switch (action.type) {
    case 'investigate': {
      const inv = stage.investigations.find((i) => i.id === action.investigationId);
      if (!inv || s.revealed.includes(inv.id)) return s;
      return {
        ...s,
        revealed: [...s.revealed, inv.id],
        metrics: applyEffects(s.metrics, inv.cost),
        log: [
          ...s.log,
          {
            kind: 'investigation',
            stageId: stage.id,
            refId: inv.id,
            title: inv.reveal.title,
            body: inv.reveal.body,
            tone: 'neutral',
          },
        ],
      };
    }
    case 'hint': {
      if (s.hintsUsed.includes(action.decisionId)) return s;
      return { ...s, hintsUsed: [...s.hintsUsed, action.decisionId] };
    }
    case 'decide': {
      const decision = stage.decisions.find((d) => d.id === action.decisionId);
      if (!decision || s.decisions[decision.id]) return s; // decisions are final
      const option = visibleOptions(decision, s).find((o) => o.id === action.optionId);
      if (!option) return s;
      return {
        ...s,
        decisions: { ...s.decisions, [decision.id]: option.id },
        metrics: applyEffects(s.metrics, option.effects),
        log: [
          ...s.log,
          {
            kind: 'decision',
            stageId: stage.id,
            refId: decision.id,
            title: option.label,
            body: option.consequence,
            tone: option.score >= 7 ? 'positive' : option.score >= 4 ? 'neutral' : 'negative',
          },
        ],
      };
    }
    case 'advance': {
      if (!stageComplete(cs, s)) return s;
      const nextIndex = s.stageIndex + 1;
      if (nextIndex >= cs.stages.length) {
        return { ...s, finished: true, finishedAt: new Date().toISOString() };
      }
      return enterStage(cs, s, nextIndex);
    }
  }
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

export interface SimScore {
  decisionScore: number; // 0..100
  investigationScore: number; // 0..100
  outcomeScore: number; // 0..100
  hintPenalty: number;
  overall: number; // 0..100
  byCompetency: Partial<Record<CompetencyId, number>>; // 0..100
  overBudget: boolean;
  overTime: boolean;
  grade: 'Exemplary' | 'Proficient' | 'Developing' | 'Needs improvement';
}

export function scoreSim(cs: CaseStudy, s: SimState): SimScore {
  const allDecisions = cs.stages.flatMap((st) => st.decisions);
  const compTotals: Partial<Record<CompetencyId, { got: number; max: number }>> = {};
  let got = 0;
  let max = 0;
  for (const d of allDecisions) {
    const chosen = d.options.find((o) => o.id === s.decisions[d.id]);
    const best = Math.max(...d.options.map((o) => o.score));
    const pts = chosen?.score ?? 0;
    got += pts;
    max += best;
    const c = (compTotals[d.competency] ??= { got: 0, max: 0 });
    c.got += pts;
    c.max += best;
  }
  const decisionScore = max ? (got / max) * 100 : 0;

  // Investigation: reward finding critical info, mildly penalise low-value digging.
  const invs = cs.stages.flatMap((st) => st.investigations);
  const critical = invs.filter((i) => i.value === 'critical');
  const foundCritical = critical.filter((i) => s.revealed.includes(i.id)).length;
  const lowValue = invs.filter((i) => i.value === 'low' && s.revealed.includes(i.id)).length;
  const investigationScore = critical.length
    ? clamp((foundCritical / critical.length) * 100 - lowValue * 5)
    : 100;

  const overBudget = s.metrics.budget < 0;
  const overTime = s.metrics.daysUsed > cs.timelineDays;
  const outcomeRaw = (s.metrics.trust + s.metrics.quality + s.metrics.impact) / 3;
  const outcomeScore = clamp(outcomeRaw - (overBudget ? 15 : 0) - (overTime ? 10 : 0));

  const hintPenalty = s.hintsUsed.length * 2;
  const overall = Math.round(
    clamp(decisionScore * 0.55 + investigationScore * 0.2 + outcomeScore * 0.25 - hintPenalty),
  );

  const byCompetency: SimScore['byCompetency'] = {};
  for (const [k, v] of Object.entries(compTotals)) {
    byCompetency[k as CompetencyId] = v && v.max ? Math.round((v.got / v.max) * 100) : 0;
  }

  const grade: SimScore['grade'] =
    overall >= 85 ? 'Exemplary' : overall >= 70 ? 'Proficient' : overall >= 50 ? 'Developing' : 'Needs improvement';

  return {
    decisionScore: Math.round(decisionScore),
    investigationScore: Math.round(investigationScore),
    outcomeScore: Math.round(outcomeScore),
    hintPenalty,
    overall,
    byCompetency,
    overBudget,
    overTime,
    grade,
  };
}

export interface ReportItem {
  stageTitle: string;
  prompt: string;
  chosen: string;
  score: number;
  best: string;
  explanation: string;
}

/** Decision-by-decision review used for the end-of-simulation professional report. */
export function decisionReview(cs: CaseStudy, s: SimState): ReportItem[] {
  return cs.stages.flatMap((st) =>
    st.decisions.map((d) => {
      const chosen = d.options.find((o) => o.id === s.decisions[d.id]);
      const best = [...d.options].sort((a, b) => b.score - a.score)[0];
      return {
        stageTitle: st.title,
        prompt: d.prompt,
        chosen: chosen?.label ?? 'No decision made',
        score: chosen?.score ?? 0,
        best: best.label,
        explanation: chosen?.explanation ?? '',
      };
    }),
  );
}

export function strengthsAndGaps(cs: CaseStudy, s: SimState) {
  const review = decisionReview(cs, s);
  return {
    strengths: review.filter((r) => r.score >= 8).map((r) => r.prompt),
    gaps: review.filter((r) => r.score < 5).map((r) => r.prompt),
  };
}
