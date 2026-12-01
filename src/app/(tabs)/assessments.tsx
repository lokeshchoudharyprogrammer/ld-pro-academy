import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Calendar, ClipboardList, GraduationCap, Repeat, Timer } from 'lucide-react-native';
import { Button, Card, Chip, EmptyState, Grid, IconBadge, PageHeader, Row, Screen, SectionHeader, Stack, Text } from '@/components/ui';
import { PATH_FINAL_MIN, getPath, getTopic, pathFinalPool, paths, questionBank, topics } from '@/content/registry';
import { useLearner } from '@/features/useLearner';
import { spacing } from '@/theme/tokens';

const kindLabel: Record<string, string> = { topic: 'Topic', 'path-final': 'Final', daily: 'Daily', practice: 'Practice', exam: 'Exam' };

export default function AssessmentsScreen() {
  const l = useLearner();
  const history = [...l.quizAttempts].reverse().slice(0, 15);
  const hasWrong = l.quizAttempts.some((a) => a.wrongQuestionIds.length);

  const go = (key: string) => router.push({ pathname: '/quiz/[key]', params: { key } });

  return (
    <Screen width="wide">
      <PageHeader title="Assessments" subtitle={`${questionBank.length} questions across 10 question types. Average score: ${l.avgScore ?? '—'}${l.avgScore !== null ? '%' : ''}`} />

      <Grid columns={{ compact: 1, medium: 3, expanded: 3 }}>
        <Card onPress={() => go('daily')}>
          <IconBadge icon={Calendar} size={36} />
          <Text variant="subheading" style={{ marginTop: 8 }}>Daily quiz</Text>
          <Text variant="bodySmall" tone="muted">One question a day keeps knowledge fresh.</Text>
        </Card>
        <Card onPress={() => go('practice')}>
          <IconBadge icon={Repeat} size={36} />
          <Text variant="subheading" style={{ marginTop: 8 }}>Practice mode</Text>
          <Text variant="bodySmall" tone="muted">10 random questions, instant feedback.</Text>
        </Card>
        <Card onPress={() => go('exam')}>
          <IconBadge icon={Timer} size={36} tone="warning" />
          <Text variant="subheading" style={{ marginTop: 8 }}>Exam mode</Text>
          <Text variant="bodySmall" tone="muted">20 questions, feedback at the end.</Text>
        </Card>
      </Grid>
      {hasWrong ? <Button label="Revise questions I got wrong" variant="secondary" icon={Repeat} onPress={() => go('revision')} /> : null}

      {l.weak.length ? (
        <>
          <SectionHeader title="Weak topics" />
          <Card>
            <Stack gap={spacing.sm}>
              {l.weak.map((w) => (
                <Row key={w.topicId} style={{ justifyContent: 'space-between' }}>
                  <Text style={{ flex: 1 }}>{w.topic!.title}</Text>
                  <Chip label={`${w.latest}%`} tone="danger" />
                  <Button label="Revise" size="sm" variant="ghost" onPress={() => router.push(`/topic/${w.topicId}`)} />
                </Row>
              ))}
            </Stack>
          </Card>
        </>
      ) : null}

      <SectionHeader title="Topic assessments" />
      <Grid columns={{ compact: 1, medium: 2, expanded: 2 }}>
      {topics.map((t) => {
        const best = Math.max(0, ...l.quizAttempts.filter((a) => a.kind === 'topic' && a.refId === t.id).map((a) => a.percent));
        return (
          <Card key={t.id} onPress={() => go(`topic:${t.id}`)}>
            <Row>
              <IconBadge icon={ClipboardList} size={36} tone="neutral" />
              <View style={{ flex: 1 }}>
                <Text variant="caption" tone="muted">{getPath(t.pathId)?.shortTitle.toUpperCase()}</Text>
                <Text variant="subheading">{t.title}</Text>
                <Text variant="caption" tone="muted">{t.questions.length} questions</Text>
              </View>
              {best ? <Chip label={`${best}%`} tone={best >= 70 ? 'primary' : 'warning'} /> : null}
            </Row>
          </Card>
        );
      })}
      </Grid>

      <SectionHeader title="Final path assessments" />
      <Grid columns={{ compact: 1, medium: 2, expanded: 2 }}>
      {paths.map((p) => {
        const pool = pathFinalPool(p.id).length;
        const ready = pool >= PATH_FINAL_MIN;
        return (
          <Card key={p.id} onPress={ready ? () => go(`path:${p.id}`) : undefined} style={!ready ? { opacity: 0.6 } : undefined}>
            <Row>
              <IconBadge icon={GraduationCap} size={36} tone={ready ? 'primary' : 'neutral'} />
              <View style={{ flex: 1 }}>
                <Text variant="subheading">Path {p.number}: {p.shortTitle}</Text>
                <Text variant="caption" tone="muted">
                  {ready ? `${PATH_FINAL_MIN} questions from a pool of ${pool}` : `Unlocks at ${PATH_FINAL_MIN} questions (pool: ${pool})`}
                </Text>
              </View>
            </Row>
          </Card>
        );
      })}
      </Grid>

      <SectionHeader title="History" />
      {history.length ? (
        <Card>
          <Stack gap={spacing.sm}>
            {history.map((a) => (
              <Row key={a.id} style={{ justifyContent: 'space-between' }}>
                <View style={{ flex: 1 }}>
                  <Text variant="bodySmall">{a.kind === 'topic' ? getTopic(a.refId)?.title : a.kind === 'path-final' ? `${getPath(a.refId)?.shortTitle} final` : kindLabel[a.kind]}</Text>
                  <Text variant="caption" tone="muted">{new Date(a.date).toLocaleDateString()} · {kindLabel[a.kind]}</Text>
                </View>
                <Chip label={`${a.percent}%`} tone={a.percent >= 70 ? 'primary' : 'warning'} />
              </Row>
            ))}
          </Stack>
        </Card>
      ) : (
        <EmptyState icon={ClipboardList} title="No attempts yet" body="Your assessment history and score trends will appear here." />
      )}
    </Screen>
  );
}
