import { capstone, caseStudies, getCase } from '@/content/registry';
import type { CaseStudy } from '@/content/schema';
import { initSim, scoreSim, simReducer, stageComplete, visibleOptions, type SimState } from '@/engine/simulation';

const cs = getCase('cs-customer-support') as CaseStudy;

/** Play every stage choosing best (or worst) visible options, optionally investigating everything first. */
function play(c: CaseStudy, strategy: 'best' | 'worst', investigate: boolean): SimState {
  let s = initSim(c);
  while (!s.finished) {
    const stage = c.stages[s.stageIndex];
    if (investigate) for (const inv of stage.investigations) s = simReducer(c, s, { type: 'investigate', investigationId: inv.id });
    for (const d of stage.decisions) {
      const opts = [...visibleOptions(d, s)].sort((a, b) => (strategy === 'best' ? b.score - a.score : a.score - b.score));
      s = simReducer(c, s, { type: 'decide', decisionId: d.id, optionId: opts[0].id });
    }
    s = simReducer(c, s, { type: 'advance' });
  }
  return s;
}

describe('simulation engine', () => {
  it('reveals information only through investigation and charges its cost', () => {
    const s0 = initSim(cs);
    const s1 = simReducer(cs, s0, { type: 'investigate', investigationId: 'i1-segment' });
    expect(s1.revealed).toContain('i1-segment');
    expect(s1.metrics.daysUsed).toBe(s0.metrics.daysUsed + 2);
    // Investigating twice is a no-op
    expect(simReducer(cs, s1, { type: 'investigate', investigationId: 'i1-segment' })).toBe(s1);
  });

  it('hides options that depend on investigations until they are performed', () => {
    let s = initSim(cs);
    s = simReducer(cs, s, { type: 'decide', decisionId: 'd1-response', optionId: 'c' });
    s = simReducer(cs, s, { type: 'advance' });
    const d2 = cs.stages[1].decisions[0];
    expect(visibleOptions(d2, s).map((o) => o.id)).not.toContain('c');
    s = simReducer(cs, s, { type: 'investigate', investigationId: 'i2-observe' });
    expect(visibleOptions(d2, s).map((o) => o.id)).toContain('c');
    // Locked options cannot be chosen by id either
    const locked = initSim(cs);
    expect(simReducer(cs, locked, { type: 'decide', decisionId: 'd2-rootcause', optionId: 'c' })).toBe(locked);
  });

  it('makes decisions final and applies consequences', () => {
    let s = initSim(cs);
    s = simReducer(cs, s, { type: 'decide', decisionId: 'd1-response', optionId: 'a' });
    const again = simReducer(cs, s, { type: 'decide', decisionId: 'd1-response', optionId: 'c' });
    expect(again.decisions['d1-response']).toBe('a');
    expect(s.metrics.quality).toBe(35);
  });

  it('does not advance until all stage decisions are made', () => {
    const s = initSim(cs);
    expect(stageComplete(cs, s)).toBe(false);
    expect(simReducer(cs, s, { type: 'advance' }).stageIndex).toBe(0);
  });

  it('applies unexpected events once on entering a stage', () => {
    const s = play(cs, 'best', true);
    expect(s.eventsSeen).toEqual(['e6-scope', 'e7-dev', 'e8-completion']);
  });

  it('scores strong play far above weak play', () => {
    const good = scoreSim(cs, play(cs, 'best', true));
    const bad = scoreSim(cs, play(cs, 'worst', false));
    expect(good.overall).toBeGreaterThanOrEqual(85);
    expect(good.grade).toBe('Exemplary');
    expect(bad.overall).toBeLessThan(40);
    expect(bad.overBudget || bad.overTime).toBe(true);
  });

  it('penalises hints', () => {
    let s = initSim(cs);
    s = simReducer(cs, s, { type: 'hint', decisionId: 'd1-response' });
    expect(scoreSim(cs, s).hintPenalty).toBe(2);
  });

  it('runs every authored case and the capstone end to end', () => {
    for (const c of [...caseStudies, capstone]) {
      const s = play(c, 'best', true);
      expect(s.finished).toBe(true);
      expect(scoreSim(c, s).overall).toBeGreaterThan(70);
    }
  });
});

describe('all authored case studies', () => {
  const all = caseStudies;

  it('has all 15 case studies interactive and in catalogue order', () => {
    expect(all.map((c) => c.number)).toEqual(Array.from({ length: 15 }, (_, i) => i + 1));
  });

  it.each(all.map((c) => [c.id, c] as const))('%s: best play clearly beats worst play and every stage is completable', (_id, c) => {
    const best = scoreSim(c, play(c, 'best', true));
    const worst = scoreSim(c, play(c, 'worst', false));
    expect(best.overall).toBeGreaterThan(worst.overall + 25);
    expect(best.overall).toBeGreaterThanOrEqual(75);
  });

  it.each(all.map((c) => [c.id, c] as const))('%s: a unique best option (score >= 9) per decision and a requires-free option exists', (_id, c) => {
    for (const st of c.stages)
      for (const d of st.decisions) {
        const top = Math.max(...d.options.map((o) => o.score));
        expect(top).toBeGreaterThanOrEqual(9);
        expect(d.options.filter((o) => o.score === top)).toHaveLength(1);
        expect(d.options.some((o) => !o.requires)).toBe(true);
      }
  });
});
