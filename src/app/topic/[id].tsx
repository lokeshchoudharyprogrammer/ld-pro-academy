import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Stack as RouterStack, router, useLocalSearchParams } from 'expo-router';
import { AlertTriangle, BookMarked, Briefcase, CheckCircle2, ChevronDown, ChevronUp, FileText, PenLine, Sparkles, Target } from 'lucide-react-native';
import { Bullets, Button, Callout, Card, Chip, DataTable, Divider, IconBadge, Row, Screen, SectionHeader, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { getAssignment, getCase, getPath, getTemplate, getTopic } from '@/content/registry';
import { topicScores } from '@/engine/progress';
import { useProgressStore } from '@/store/progressStore';
import { useTheme } from '@/theme/ThemeProvider';
import { radius, spacing } from '@/theme/tokens';

const TABS = ['Learn', 'Apply', 'Interview', 'Assess'] as const;
type Tab = (typeof TABS)[number];

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = getTopic(id);
  const [tab, setTab] = useState<Tab>('Learn');
  const openTopic = useProgressStore((s) => s.openTopic);
  const rec = useProgressStore((s) => (id ? s.topics[id] : undefined));
  const attempts = useProgressStore((s) => s.quizAttempts);
  const { colors } = useTheme();

  useEffect(() => {
    if (topic) openTopic(topic.id);
  }, [topic, openTopic]);

  if (!topic) return <Screen><Text>Topic not found.</Text></Screen>;
  const path = getPath(topic.pathId);
  const score = topicScores(attempts).find((s) => s.topicId === topic.id);

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: path?.shortTitle ?? 'Topic' }} />
      <Stack gap={spacing.sm}>
        <Text variant="title">{topic.title}</Text>
        <Text tone="muted">{topic.description}</Text>
        <Row gap={6} style={{ flexWrap: 'wrap' }}>
          <Chip label={capitalize(topic.difficulty)} tone={difficultyTone(topic.difficulty)} />
          <Chip label={`${topic.estimatedMinutes} min`} />
          {rec?.status === 'completed' ? <Chip label="Passed" tone="primary" icon={CheckCircle2} /> : null}
        </Row>
      </Stack>

      <View
        accessibilityRole="tablist"
        style={{ flexDirection: 'row', backgroundColor: colors.track, borderRadius: radius.sm, padding: 4 }}
      >
        {TABS.map((t) => (
          <Pressable
            key={t}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === t }}
            onPress={() => setTab(t)}
            style={{ flex: 1, paddingVertical: 8, borderRadius: 10, backgroundColor: tab === t ? colors.card : 'transparent', alignItems: 'center' }}
          >
            <Text variant="label" tone={tab === t ? 'primary' : 'muted'}>{t}</Text>
          </Pressable>
        ))}
      </View>

      {tab === 'Learn' ? (
        <>
          <Card tone="soft">
            <Text variant="label" tone="primary">IN PLAIN ENGLISH</Text>
            <Text style={{ marginTop: 6 }}>{topic.plainEnglish}</Text>
          </Card>
          <Card>
            <Row gap={spacing.sm} style={{ marginBottom: 8 }}><Target size={18} color={colors.primary} /><Text variant="subheading">Learning objectives</Text></Row>
            <Bullets items={topic.learningObjectives} />
          </Card>
          {topic.sections.map((s) => (
            <Stack key={s.heading} gap={spacing.sm}>
              <Text variant="heading" accessibilityRole="header">{s.heading}</Text>
              {s.paragraphs.map((p, i) => <Text key={i}>{p}</Text>)}
              {s.bullets ? <Bullets items={s.bullets} /> : null}
              {s.table ? <DataTable rows={s.table} /> : null}
              {s.callout ? (
                <Callout tone={s.callout.tone} title={s.callout.tone === 'framework' ? 'ESTABLISHED FRAMEWORK' : s.callout.tone.toUpperCase()}>
                  {s.callout.text}
                </Callout>
              ) : null}
            </Stack>
          ))}
          <SectionHeader title="Step-by-step method" />
          <Card>
            <Stack gap={spacing.md}>
              {topic.steps.map((st, i) => (
                <Row key={st.title} align="flex-start">
                  <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                    <Text variant="label" tone="primary">{i + 1}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text variant="subheading">{st.title}</Text>
                    <Text variant="bodySmall" tone="muted">{st.detail}</Text>
                  </View>
                </Row>
              ))}
            </Stack>
          </Card>
          <SectionHeader title="Real-world examples" />
          {topic.examples.map((e) => (
            <Card key={e.title}>
              <Row gap={spacing.sm} style={{ marginBottom: 6 }}><Briefcase size={16} color={colors.info} /><Text variant="subheading" style={{ flex: 1 }}>{e.title}</Text></Row>
              <Text>{e.body}</Text>
            </Card>
          ))}
          <SectionHeader title="Key takeaways" />
          <Card><Bullets items={topic.keyTakeaways} /></Card>
          {topic.references.length ? (
            <>
              <SectionHeader title="References" />
              <Card>
                <Stack gap={spacing.sm}>
                  {topic.references.map((r) => (
                    <Row key={r.citation} align="flex-start" gap={spacing.sm}>
                      <Chip label={r.kind === 'recommendation' ? 'Academy guidance' : capitalize(r.kind)} tone={r.kind === 'recommendation' ? 'warning' : 'info'} />
                      <Text variant="bodySmall" style={{ flex: 1 }}>{r.citation}</Text>
                    </Row>
                  ))}
                </Stack>
              </Card>
            </>
          ) : null}
          <Button label="Continue to Apply" onPress={() => setTab('Apply')} />
        </>
      ) : null}

      {tab === 'Apply' ? (
        <>
          <SectionHeader title="Common mistakes" />
          {topic.mistakes.map((m) => (
            <Card key={m.mistake}>
              <Row align="flex-start" gap={spacing.sm}>
                <AlertTriangle size={18} color={colors.warning} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text variant="subheading">{m.mistake}</Text>
                  <Text variant="bodySmall" tone="muted">Fix: {m.fix}</Text>
                </View>
              </Row>
            </Card>
          ))}
          <SectionHeader title="Best practices" />
          <Card><Bullets items={topic.bestPractices} /></Card>
          {topic.templateIds.length ? <SectionHeader title="Templates" /> : null}
          {topic.templateIds.map((tid) => {
            const t = getTemplate(tid);
            if (!t) return null;
            return (
              <Card key={tid} onPress={() => router.push(`/template/${tid}`)}>
                <Row><IconBadge icon={FileText} size={36} /><View style={{ flex: 1 }}><Text variant="subheading">{t.title}</Text><Text variant="bodySmall" tone="muted" numberOfLines={2}>{t.purpose}</Text></View></Row>
              </Card>
            );
          })}
          {topic.assignmentId && getAssignment(topic.assignmentId) ? (
            <>
              <SectionHeader title="Practical assignment" />
              <Card onPress={() => router.push(`/assignment/${topic.assignmentId}`)}>
                <Row><IconBadge icon={PenLine} size={36} /><View style={{ flex: 1 }}><Text variant="subheading">{getAssignment(topic.assignmentId)!.title}</Text><Text variant="bodySmall" tone="muted">Write, save drafts, compare with a model answer.</Text></View></Row>
              </Card>
            </>
          ) : null}
          {topic.caseStudyReferences.map((cid) => {
            const c = getCase(cid);
            return c ? (
              <Card key={cid} onPress={() => router.push(`/case/${cid}`)}>
                <Row><IconBadge icon={Briefcase} size={36} tone="info" /><View style={{ flex: 1 }}><Text variant="caption" tone="muted">APPLY IT IN A CASE STUDY</Text><Text variant="subheading">{c.title}</Text></View></Row>
              </Card>
            ) : null;
          })}
        </>
      ) : null}

      {tab === 'Interview' ? (
        <>
          <Text tone="muted">Practise answering out loud before revealing the model answer.</Text>
          {topic.interviewQuestions.map((q) => <InterviewItem key={q.q} q={q.q} a={q.a} />)}
        </>
      ) : null}

      {tab === 'Assess' ? (
        <>
          <Card>
            <Stack gap={spacing.sm}>
              <Row gap={spacing.sm}><Sparkles size={18} color={colors.primary} /><Text variant="subheading">Topic assessment</Text></Row>
              <Text variant="bodySmall" tone="muted">
                {topic.questions.length} questions including scenario-based items. Pass mark 70% — passing completes the topic. Questions and options are randomised on every attempt.
              </Text>
              {score ? (
                <Text variant="bodySmall">Best {score.best}% · Latest {score.latest}% · {score.attempts} attempt{score.attempts > 1 ? 's' : ''}</Text>
              ) : null}
              <Button label={score ? 'Retake assessment' : 'Start assessment'} onPress={() => router.push({ pathname: '/quiz/[key]', params: { key: `topic:${topic.id}` } })} />
            </Stack>
          </Card>
          <Divider />
          <Row gap={spacing.sm}><BookMarked size={16} color={colors.textMuted} /><Text variant="bodySmall" tone="muted">Review the Learn tab first if this is your first attempt.</Text></Row>
        </>
      ) : null}
    </Screen>
  );
}

function InterviewItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const { colors } = useTheme();
  return (
    <Card onPress={() => setOpen((o) => !o)} accessibilityLabel={q}>
      <Row align="flex-start">
        <Text variant="subheading" style={{ flex: 1 }}>{q}</Text>
        {open ? <ChevronUp size={18} color={colors.textMuted} /> : <ChevronDown size={18} color={colors.textMuted} />}
      </Row>
      {open ? (
        <View style={{ marginTop: spacing.sm }}>
          <Callout tone="success" title="MODEL ANSWER">{a}</Callout>
        </View>
      ) : (
        <Text variant="caption" tone="primary" style={{ marginTop: 6 }}>Tap to reveal model answer</Text>
      )}
    </Card>
  );
}
