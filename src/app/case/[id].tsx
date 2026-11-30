import React, { useMemo, useState } from 'react';
import { Alert, View } from 'react-native';
import { Stack as RouterStack, router, useLocalSearchParams } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { AlertOctagon, CheckCircle2, Lightbulb, MessagesSquare, Search, Users } from 'lucide-react-native';
import { Bullets, Button, Callout, Card, Chip, DataTable, IconBadge, OptionRow, ProgressBar, Row, Screen, SectionHeader, Stack, Text } from '@/components/ui';
import { getCase, getConversation } from '@/content/registry';
import type { CaseStudy, Decision } from '@/content/schema';
import { COMPETENCIES } from '@/engine/progress';
import { currentStage, decisionReview, initSim, scoreSim, simReducer, stageComplete, strengthsAndGaps, visibleOptions, type SimAction, type SimState } from '@/engine/simulation';
import { useProgressStore } from '@/store/progressStore';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/tokens';

const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

export default function CaseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const cs = getCase(id);
  const active = useProgressStore((s) => (id ? s.activeSims[id] : undefined));
  const saveSim = useProgressStore((s) => s.saveSim);
  const clearSim = useProgressStore((s) => s.clearSim);
  const recordSimResult = useProgressStore((s) => s.recordSimResult);
  const [finishedState, setFinishedState] = useState<SimState | null>(null);

  if (!cs) return <Screen><Text>Case study not found.</Text></Screen>;
  const isCapstone = cs.id === 'capstone';

  const dispatch = (s: SimState, a: SimAction) => {
    const next = simReducer(cs, s, a);
    if (next.finished && !s.finished) {
      const score = scoreSim(cs, next);
      recordSimResult({ caseId: cs.id, overall: score.overall, byCompetency: score.byCompetency, kind: isCapstone ? 'capstone' : 'case' });
      clearSim(cs.id);
      setFinishedState(next);
    } else {
      saveSim(next);
    }
  };

  const title = isCapstone ? 'Capstone' : `Case ${cs.number}`;

  if (finishedState) {
    return (
      <Report
        cs={cs}
        s={finishedState}
        title={title}
        onRestart={() => {
          setFinishedState(null);
          saveSim(initSim(cs));
        }}
      />
    );
  }
  if (!active) return <Briefing cs={cs} title={title} onStart={() => saveSim(initSim(cs))} />;
  return <Running cs={cs} s={active} title={title} dispatch={(a) => dispatch(active, a)} onAbandon={() => clearSim(cs.id)} />;
}

/* ---------------------------------------------------------------- */

function MetricsBar({ cs, s }: { cs: CaseStudy; s: SimState }) {
  const m = s.metrics;
  const items = [
    { label: 'Trust', v: m.trust },
    { label: 'Quality', v: m.quality },
    { label: 'Impact', v: m.impact },
  ];
  return (
    <Card>
      <Row style={{ justifyContent: 'space-between' }}>
        <View>
          <Text variant="caption" tone="muted">BUDGET LEFT</Text>
          <Text variant="subheading" tone={m.budget < 0 ? 'danger' : 'default'}>{money(m.budget)}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text variant="caption" tone="muted">DAYS USED</Text>
          <Text variant="subheading" tone={m.daysUsed > cs.timelineDays ? 'danger' : 'default'}>{m.daysUsed} / {cs.timelineDays}</Text>
        </View>
      </Row>
      <Row gap={spacing.md} style={{ marginTop: spacing.md }}>
        {items.map((i) => (
          <View key={i.label} style={{ flex: 1, gap: 4 }}>
            <Text variant="caption" tone="muted">{i.label} {Math.round(i.v)}</Text>
            <ProgressBar value={i.v} height={5} tone={i.v < 35 ? 'danger' : i.v < 50 ? 'warning' : 'primary'} />
          </View>
        ))}
      </Row>
    </Card>
  );
}

/* ---------------------------------------------------------------- */

function Briefing({ cs, title, onStart }: { cs: CaseStudy; title: string; onStart: () => void }) {
  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title }} />
      <Stack gap={spacing.sm}>
        <Text variant="caption" tone="primary">{cs.company.toUpperCase()} · {cs.industry.toUpperCase()}</Text>
        <Text variant="title">{cs.title}</Text>
        <Text tone="muted">{cs.summary}</Text>
      </Stack>
      <SectionHeader title="Company background" />
      <Text>{cs.background}</Text>
      <SectionHeader title="Organisation" />
      <Text>{cs.orgStructure}</Text>
      <SectionHeader title="The challenge" />
      <Callout tone="warning">{cs.challenge}</Callout>
      <SectionHeader title="Data available today" />
      <DataTable rows={cs.initialData} />
      <SectionHeader title="Constraints" />
      <Card><Bullets items={cs.constraints} /></Card>
      <SectionHeader title="Stakeholders" />
      {cs.stakeholders.map((sh) => (
        <Card key={sh.id}>
          <Row><IconBadge icon={Users} size={36} tone="neutral" /><View style={{ flex: 1 }}><Text variant="subheading">{sh.name}</Text><Text variant="caption" tone="muted">{sh.title}</Text></View></Row>
          <Text variant="bodySmall" style={{ marginTop: 8 }}>{sh.personality} Goals: {sh.goals} Concerns: {sh.concerns}</Text>
          <Text variant="caption" tone="muted" style={{ marginTop: 4 }}>Style: {sh.communicationStyle}</Text>
        </Card>
      ))}
      <Callout tone="tip" title="HOW THIS WORKS">
        {`${cs.stages.length} stages. Investigations cost time or money and reveal hidden information — some decision options only appear after the right investigation. Decisions are final and affect budget, time, stakeholder trust, quality and business impact. Hints are available but cost points.`}
      </Callout>
      <Button label="Start simulation" onPress={onStart} />
    </Screen>
  );
}

/* ---------------------------------------------------------------- */

function Running({ cs, s, title, dispatch, onAbandon }: { cs: CaseStudy; s: SimState; title: string; dispatch: (a: SimAction) => void; onAbandon: () => void }) {
  const stage = currentStage(cs, s);
  const { colors } = useTheme();
  const done = stageComplete(cs, s);
  const last = s.stageIndex === cs.stages.length - 1;
  const conv = stage.conversationId ? getConversation(stage.conversationId) : undefined;
  const eventSeen = stage.event && s.eventsSeen.includes(stage.event.id);

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title }} />
      <Text variant="label" tone="muted">Stage {s.stageIndex + 1} of {cs.stages.length}</Text>
      <ProgressBar value={((s.stageIndex + (done ? 1 : 0)) / cs.stages.length) * 100} height={6} />
      <MetricsBar cs={cs} s={s} />

      <Animated.View key={stage.id} entering={FadeIn.duration(300)} style={{ gap: spacing.lg }}>
        <Stack gap={spacing.sm}>
          <Text variant="title">{stage.title}</Text>
          <Text>{stage.brief}</Text>
        </Stack>

        {stage.event && eventSeen ? (
          <Card style={{ borderColor: colors.warning }}>
            <Row gap={spacing.sm}><AlertOctagon size={18} color={colors.warning} /><Text variant="subheading" tone="warning">{stage.event.title}</Text></Row>
            <Text style={{ marginTop: 6 }}>{stage.event.body}</Text>
          </Card>
        ) : null}

        {stage.investigations.length ? (
          <>
            <SectionHeader title="Investigate" />
            <Text variant="bodySmall" tone="muted" style={{ marginTop: -8 }}>Choose your lines of inquiry. Not every investigation is worth its cost.</Text>
            {stage.investigations.map((inv) => {
              const revealed = s.revealed.includes(inv.id);
              const cost = [inv.cost.days ? `${inv.cost.days} day${inv.cost.days > 1 ? 's' : ''}` : null, inv.cost.budget ? money(-inv.cost.budget) : null].filter(Boolean).join(' · ') || 'No cost';
              return (
                <Card key={inv.id} onPress={revealed ? undefined : () => dispatch({ type: 'investigate', investigationId: inv.id })} accessibilityLabel={inv.label}>
                  <Row align="flex-start">
                    {revealed ? <CheckCircle2 size={20} color={colors.primary} /> : <Search size={20} color={colors.textMuted} />}
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text variant="subheading">{inv.label}</Text>
                      <Text variant="caption" tone="muted">{inv.source} · {cost}</Text>
                    </View>
                  </Row>
                  {revealed ? (
                    <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
                      <Text variant="subheading" tone="primary">{inv.reveal.title}</Text>
                      <Text>{inv.reveal.body}</Text>
                      {inv.reveal.data ? <DataTable rows={inv.reveal.data} /> : null}
                      <Callout tone={inv.value === 'critical' ? 'success' : inv.value === 'useful' ? 'note' : 'warning'} title={inv.value === 'critical' ? 'HIGH-VALUE INQUIRY' : inv.value === 'useful' ? 'USEFUL INQUIRY' : 'LOW-VALUE INQUIRY'}>
                        {inv.why}
                      </Callout>
                    </View>
                  ) : null}
                </Card>
              );
            })}
          </>
        ) : null}

        {conv ? (
          <Card onPress={() => router.push(`/conversation/${conv.id}`)}>
            <Row><IconBadge icon={MessagesSquare} size={36} /><View style={{ flex: 1 }}><Text variant="caption" tone="primary">OPTIONAL CONVERSATION PRACTICE</Text><Text variant="subheading">{conv.title}</Text></View></Row>
          </Card>
        ) : null}

        <SectionHeader title="Decide" />
        {stage.decisions.map((d) => <DecisionCard key={d.id} d={d} s={s} dispatch={dispatch} />)}

        {done ? (
          <Button label={last ? 'Finish & see your report' : 'Continue to next stage'} onPress={() => dispatch({ type: 'advance' })} />
        ) : (
          <Text variant="bodySmall" tone="muted" center>Make every decision in this stage to continue.</Text>
        )}
      </Animated.View>

      <Button
        label="Abandon simulation"
        variant="ghost"
        onPress={() =>
          Alert.alert('Abandon simulation?', 'Your progress in this run will be lost.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Abandon', style: 'destructive', onPress: onAbandon },
          ])
        }
      />
    </Screen>
  );
}

function DecisionCard({ d, s, dispatch }: { d: Decision; s: SimState; dispatch: (a: SimAction) => void }) {
  const [pick, setPick] = useState<string | null>(null);
  const chosenId = s.decisions[d.id];
  const options = visibleOptions(d, s);
  const hidden = d.options.length - options.length;
  const hinted = s.hintsUsed.includes(d.id);
  const chosen = d.options.find((o) => o.id === chosenId);

  return (
    <Card>
      <Stack gap={spacing.md}>
        <Text variant="subheading">{d.prompt}</Text>
        {(chosen ? d.options.filter((o) => o.id === chosen.id) : options).map((o) => (
          <OptionRow
            key={o.id}
            label={o.label}
            selected={chosen ? true : pick === o.id}
            state={chosen ? (o.score >= 7 ? 'correct' : o.score >= 4 ? 'missed' : 'incorrect') : 'idle'}
            disabled={!!chosen}
            onPress={() => setPick(o.id)}
          />
        ))}
        {!chosen && hidden > 0 ? (
          <Text variant="caption" tone="muted">{hidden} more option{hidden > 1 ? 's' : ''} may appear if you investigate further.</Text>
        ) : null}
        {chosen ? (
          <Animated.View entering={FadeIn} style={{ gap: spacing.sm }}>
            <Callout tone="note" title="CONSEQUENCE">{chosen.consequence}</Callout>
            <Callout tone={chosen.score >= 7 ? 'success' : chosen.score >= 4 ? 'warning' : 'danger'} title={`WHY · ${chosen.score}/10`}>{chosen.explanation}</Callout>
          </Animated.View>
        ) : (
          <>
            {hinted ? <Callout tone="tip" title="HINT">{d.hint}</Callout> : null}
            <Row>
              {!hinted ? <Button label="Hint" size="sm" variant="ghost" icon={Lightbulb} onPress={() => dispatch({ type: 'hint', decisionId: d.id })} /> : null}
              <Button label="Confirm decision" size="sm" disabled={!pick} style={{ flex: 1 }} onPress={() => pick && dispatch({ type: 'decide', decisionId: d.id, optionId: pick })} />
            </Row>
          </>
        )}
      </Stack>
    </Card>
  );
}

/* ---------------------------------------------------------------- */

function Report({ cs, s, title, onRestart }: { cs: CaseStudy; s: SimState; title: string; onRestart: () => void }) {
  const score = useMemo(() => scoreSim(cs, s), [cs, s]);
  const review = useMemo(() => decisionReview(cs, s), [cs, s]);
  const sg = useMemo(() => strengthsAndGaps(cs, s), [cs, s]);
  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: `${title} report` }} />
      <Card style={{ alignItems: 'center', gap: 6, paddingVertical: spacing.xxl }}>
        <Text variant="caption" tone="muted">PROFESSIONAL PERFORMANCE REPORT</Text>
        <Text variant="display">{score.overall}%</Text>
        <Chip label={score.grade} tone={score.overall >= 70 ? 'primary' : score.overall >= 50 ? 'warning' : 'danger'} />
        <Text variant="bodySmall" tone="muted" center>{cs.title}</Text>
      </Card>
      <MetricsBar cs={cs} s={s} />
      <Card>
        <Stack gap={spacing.sm}>
          {[
            ['Decision quality (55%)', score.decisionScore],
            ['Investigation quality (20%)', score.investigationScore],
            ['Project outcome (25%)', score.outcomeScore],
          ].map(([l, v]) => (
            <View key={l as string} style={{ gap: 4 }}>
              <Row style={{ justifyContent: 'space-between' }}><Text variant="bodySmall">{l}</Text><Text variant="label">{v}%</Text></Row>
              <ProgressBar value={v as number} height={6} />
            </View>
          ))}
          {score.hintPenalty ? <Text variant="caption" tone="muted">Hint penalty: −{score.hintPenalty} points</Text> : null}
          {score.overBudget ? <Callout tone="danger">Over budget — outcome score reduced.</Callout> : null}
          {score.overTime ? <Callout tone="danger">Over the timeline — outcome score reduced.</Callout> : null}
        </Stack>
      </Card>

      <SectionHeader title="Competency evidence" />
      <Card>
        <Stack gap={spacing.sm}>
          {Object.entries(score.byCompetency).map(([k, v]) => (
            <Row key={k} style={{ justifyContent: 'space-between' }}>
              <Text variant="bodySmall" style={{ flex: 1 }}>{COMPETENCIES.find((c) => c.id === k)?.label}</Text>
              <Chip label={`${v}%`} tone={(v ?? 0) >= 70 ? 'primary' : 'warning'} />
            </Row>
          ))}
        </Stack>
      </Card>

      {sg.strengths.length ? (<><SectionHeader title="Strengths" /><Card><Bullets items={sg.strengths} /></Card></>) : null}
      {sg.gaps.length ? (<><SectionHeader title="Development areas" /><Card><Bullets items={sg.gaps} /></Card></>) : null}

      <SectionHeader title="Decision review" />
      {review.map((r) => (
        <Card key={r.prompt}>
          <Text variant="caption" tone="muted">{r.stageTitle.toUpperCase()}</Text>
          <Text variant="subheading" style={{ marginVertical: 4 }}>{r.prompt}</Text>
          <Text variant="bodySmall">Your choice ({r.score}/10): {r.chosen}</Text>
          {r.score < 10 ? <Text variant="bodySmall" tone="primary" style={{ marginTop: 4 }}>Strongest option: {r.best}</Text> : null}
          <Text variant="bodySmall" tone="muted" style={{ marginTop: 4 }}>{r.explanation}</Text>
        </Card>
      ))}

      <SectionHeader title="Scoring rubric" />
      <Card><Stack gap={spacing.sm}>{cs.scoringRubric.map((r) => <View key={r.criterion}><Text variant="subheading">{r.criterion}</Text><Text variant="bodySmall" tone="muted">{r.description}</Text></View>)}</Stack></Card>
      <SectionHeader title="Model solution" />
      <Callout tone="success">{cs.modelSolution}</Callout>
      <Button label="Replay simulation" onPress={onRestart} />
      <Button label="Back to simulations" variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}
