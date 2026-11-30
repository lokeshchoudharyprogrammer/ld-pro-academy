import React from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, router, useLocalSearchParams } from 'expo-router';
import { CheckCircle2, Circle, Clock3, GraduationCap, Lock } from 'lucide-react-native';
import { Button, Callout, Card, Chip, ProgressBar, Row, Screen, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { PATH_FINAL_MIN, getPath, getTopic, pathFinalPool } from '@/content/registry';
import { pathProgress } from '@/engine/progress';
import { useProgressStore } from '@/store/progressStore';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/tokens';

export default function PathScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const path = getPath(id);
  const topicsRec = useProgressStore((s) => s.topics);
  const attempts = useProgressStore((s) => s.quizAttempts);
  const { colors } = useTheme();
  if (!path) return <Screen><Text>Path not found.</Text></Screen>;

  const pp = pathProgress(path, topicsRec);
  const pool = pathFinalPool(path.id);
  const finalReady = pool.length >= PATH_FINAL_MIN;
  const bestFinal = Math.max(0, ...attempts.filter((a) => a.kind === 'path-final' && a.refId === path.id).map((a) => a.percent));

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: `Path ${path.number}` }} />
      <Stack gap={spacing.sm}>
        <Text variant="title">{path.title}</Text>
        <Text tone="muted">{path.description}</Text>
        <Row gap={6}>
          <Chip label={capitalize(path.difficulty)} tone={difficultyTone(path.difficulty)} />
          <Chip label={`~${path.estimatedHours} hours`} icon={Clock3} />
        </Row>
      </Stack>

      <Card>
        <Text variant="label" tone="muted">PROGRESS</Text>
        <Row style={{ marginVertical: 8 }}>
          <View style={{ flex: 1 }}><ProgressBar value={pp.percent} /></View>
          <Text variant="subheading">{pp.percent}%</Text>
        </Row>
        <Text variant="bodySmall" tone="muted">
          {pp.completed} of {pp.authored} available topics passed · {pp.total} topics in the full curriculum
        </Text>
      </Card>

      <Stack gap={spacing.sm}>
        {path.outline.map((o, i) => {
          const topic = o.topicId ? getTopic(o.topicId) : undefined;
          const done = topic && topicsRec[topic.id]?.status === 'completed';
          const started = topic && topicsRec[topic.id];
          const Icon = !topic ? Lock : done ? CheckCircle2 : Circle;
          return (
            <Card
              key={o.title}
              onPress={topic ? () => router.push(`/topic/${topic.id}`) : undefined}
              style={!topic ? { opacity: 0.6 } : undefined}
              accessibilityLabel={o.title}
            >
              <Row align="flex-start">
                <Icon size={20} color={done ? colors.primary : colors.textMuted} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="subheading">{i + 1}. {o.title}</Text>
                  {topic ? (
                    <Text variant="bodySmall" tone="muted">
                      {topic.estimatedMinutes} min · {topic.questions.length} questions · {done ? 'Passed' : started ? 'In progress' : 'Not started'}
                    </Text>
                  ) : (
                    <Text variant="bodySmall" tone="muted">In development — scheduled for the next content milestone</Text>
                  )}
                </View>
              </Row>
            </Card>
          );
        })}
      </Stack>

      <Card>
        <Row align="flex-start">
          <GraduationCap size={22} color={colors.primary} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text variant="subheading">Final path assessment</Text>
            {finalReady ? (
              <>
                <Text variant="bodySmall" tone="muted">
                  {PATH_FINAL_MIN} questions drawn from a pool of {pool.length}. {bestFinal ? `Best score: ${bestFinal}%` : 'Not yet attempted.'}
                </Text>
                <Button label="Start final assessment" size="sm" style={{ alignSelf: 'flex-start' }} onPress={() => router.push({ pathname: '/quiz/[key]', params: { key: `path:${path.id}` } })} />
              </>
            ) : (
              <Callout tone="note">
                {`The final assessment unlocks when this path's question pool reaches ${PATH_FINAL_MIN} questions (currently ${pool.length}). Use topic assessments in the meantime.`}
              </Callout>
            )}
          </View>
        </Row>
      </Card>
    </Screen>
  );
}
