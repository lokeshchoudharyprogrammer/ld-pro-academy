import React, { useMemo } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Award, BookOpen, Briefcase, ChevronRight, Flame, Lightbulb, PenLine, Target } from 'lucide-react-native';
import { Button, Card, Chip, Grid, IconBadge, PageHeader, ProgressBar, Row, Screen, Section, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { useLearner, groupScore } from '@/features/useLearner';
import { achievements } from '@/features/achievements';
import { useProgressStore } from '@/store/progressStore';
import { assignments, caseStudies, getPath, questionBank } from '@/content/registry';
import { dayKey } from '@/engine/progress';
import { hashString } from '@/engine/random';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/tokens';

const HEADLINES = [
  { label: 'Business consulting', ids: ['business-analysis', 'tna', 'action-mapping'] },
  { label: 'Design & architecture', ids: ['instructional-design', 'solution-architecture'] },
  { label: 'Project & stakeholders', ids: ['project-management', 'stakeholder-management', 'sme-management'] },
  { label: 'Leadership & evaluation', ids: ['leadership', 'evaluation'] },
];

export default function HomeScreen() {
  const l = useLearner();
  const { colors } = useTheme();
  const name = useProgressStore((s) => s.settings.displayName);
  const asg = useProgressStore((s) => s.assignments);
  const rec = useProgressStore((s) => s);

  const daily = useMemo(() => questionBank[hashString(dayKey()) % questionBank.length], []);
  const dailyDone = l.quizAttempts.some((a) => a.kind === 'daily' && dayKey(new Date(a.date)) === dayKey());
  const recommendedCase = caseStudies.find((c) => !l.simResults.some((r) => r.caseId === c.id)) ?? caseStudies[0];
  const upcoming = assignments.filter((a) => asg[a.id]?.status !== 'submitted').slice(0, 2);
  const earned = achievements(rec).filter((a) => a.earned);
  const nextPath = l.nextTopic ? getPath(l.nextTopic.pathId) : undefined;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <Screen width="wide">
      <Animated.View entering={FadeInDown.duration(350)}>
        <PageHeader
          variant="display"
          eyebrow="L&D Pro Academy"
          title={`${greeting}${name ? `, ${name}` : ''}`}
          subtitle="From Instructional Designer to Strategic L&D Leader."
        />
      </Animated.View>

      <Grid columns={{ compact: 2, medium: 2, expanded: 2 }}>
        <Card>
          <Row gap={spacing.sm}>
            <IconBadge icon={Flame} size={32} tone="warning" />
            <View>
              <Text variant="heading">{l.streak} day{l.streak === 1 ? '' : 's'}</Text>
              <Text variant="caption" tone="muted">Learning streak</Text>
            </View>
          </Row>
        </Card>
        <Card>
          <Row gap={spacing.sm}>
            <IconBadge icon={Target} size={32} />
            <View>
              <Text variant="heading">{l.overall.percent}%</Text>
              <Text variant="caption" tone="muted">Curriculum done</Text>
            </View>
          </Row>
        </Card>
      </Grid>

      <Grid columns={{ compact: 1, medium: 2, expanded: 2 }} gap={20}>
        <Section title="Continue learning">
          {l.nextTopic ? (
            <Card style={{ flex: 1, justifyContent: 'center' }} onPress={() => router.push(`/topic/${l.nextTopic!.id}`)} accessibilityLabel={`Continue ${l.nextTopic.title}`}>
              <Row>
                <IconBadge icon={BookOpen} />
                <View style={{ flex: 1 }}>
                  <Text variant="caption" tone="muted" numberOfLines={1}>{nextPath?.title.toUpperCase()}</Text>
                  <Text variant="subheading">{l.nextTopic.title}</Text>
                  <Text variant="bodySmall" tone="muted">{l.nextTopic.estimatedMinutes} min · {capitalize(l.nextTopic.difficulty)}</Text>
                </View>
                <ChevronRight color={colors.textMuted} size={20} />
              </Row>
            </Card>
          ) : (
            <Card style={{ flex: 1 }}><Text>All available topics completed — try a case study or the capstone.</Text></Card>
          )}
        </Section>

        <Section title="Daily challenge">
          <Card tone="soft" style={{ flex: 1, justifyContent: 'center' }}>
            <Stack gap={spacing.sm}>
              <Row gap={spacing.sm}>
                <Lightbulb size={18} color={colors.primary} />
                <Text variant="caption" tone="primary">QUESTION OF THE DAY</Text>
              </Row>
              <Text variant="subheading" numberOfLines={3}>{daily.stem}</Text>
              <Button
                label={dailyDone ? 'Completed — try again' : 'Answer now'}
                size="sm"
                variant={dailyDone ? 'secondary' : 'primary'}
                onPress={() => router.push({ pathname: '/quiz/[key]', params: { key: 'daily' } })}
                style={{ alignSelf: 'flex-start' }}
              />
            </Stack>
          </Card>
        </Section>

        {nextPath ? (
          <Section title="Current learning path" action="All paths" onAction={() => router.push('/academy')}>
            {(() => {
              const pp = l.byPath.find((b) => b.path.id === nextPath.id)!;
              return (
                <Card style={{ flex: 1, justifyContent: 'center' }} onPress={() => router.push(`/path/${nextPath.id}`)}>
                  <Text variant="subheading">Path {nextPath.number}: {nextPath.title}</Text>
                  <Text variant="bodySmall" tone="muted" style={{ marginTop: 4, marginBottom: spacing.md }}>
                    {pp.completed} of {pp.authored} available topics complete
                  </Text>
                  <ProgressBar value={pp.percent} />
                </Card>
              );
            })()}
          </Section>
        ) : null}

        <Section title="Recommended case study" action="All" onAction={() => router.push('/simulations')}>
          <Card style={{ flex: 1, justifyContent: 'center' }} onPress={() => router.push(`/case/${recommendedCase.id}`)}>
            <Row align="flex-start">
              <IconBadge icon={Briefcase} tone="info" />
              <View style={{ flex: 1, gap: 4 }}>
                <Text variant="subheading">{recommendedCase.title}</Text>
                <Text variant="bodySmall" tone="muted" numberOfLines={2}>{recommendedCase.summary}</Text>
                <Row gap={6} style={{ flexWrap: 'wrap', marginTop: 2 }}>
                  <Chip label={recommendedCase.industry} />
                  <Chip label={capitalize(recommendedCase.difficulty)} tone={difficultyTone(recommendedCase.difficulty)} />
                </Row>
              </View>
            </Row>
          </Card>
        </Section>

        <Section title="Upcoming assignments" action="All" onAction={() => router.push('/assignments')}>
          <Stack gap={spacing.sm}>
            {upcoming.map((a) => (
              <Card key={a.id} onPress={() => router.push(`/assignment/${a.id}`)}>
                <Row>
                  <IconBadge icon={PenLine} tone="neutral" size={36} />
                  <View style={{ flex: 1 }}>
                    <Text variant="subheading">{a.title}</Text>
                    <Text variant="caption" tone="muted">{asg[a.id] ? 'Draft saved' : 'Not started'}</Text>
                  </View>
                </Row>
              </Card>
            ))}
          </Stack>
        </Section>

        <Section title="Competency overview" action="Details" onAction={() => router.push('/profile')}>
          <Card style={{ flex: 1 }}>
            <Stack gap={spacing.md}>
              {HEADLINES.map((h) => {
                const v = groupScore(l.competencies, h.ids);
                return (
                  <View key={h.label} style={{ gap: 6 }}>
                    <Row style={{ justifyContent: 'space-between' }}>
                      <Text variant="bodySmall">{h.label}</Text>
                      <Text variant="label" tone="muted">{v === null ? 'No evidence yet' : `${v}%`}</Text>
                    </Row>
                    <ProgressBar value={v ?? 0} height={6} />
                  </View>
                );
              })}
            </Stack>
          </Card>
        </Section>
      </Grid>

      <Section title="Recent achievements">
        {earned.length ? (
          <Row gap={spacing.sm} style={{ flexWrap: 'wrap' }}>
            {earned.slice(-4).map((a) => (
              <Chip key={a.id} label={a.title} icon={Award} tone="primary" />
            ))}
          </Row>
        ) : (
          <Text variant="bodySmall" tone="muted">Complete a topic assessment to earn your first achievement.</Text>
        )}
      </Section>
    </Screen>
  );
}
