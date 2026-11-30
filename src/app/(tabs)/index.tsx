import React, { useMemo } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Award, BookOpen, Briefcase, ChevronRight, Flame, Lightbulb, PenLine, Target } from 'lucide-react-native';
import { Button, Card, Chip, IconBadge, ProgressBar, Row, Screen, SectionHeader, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { useLearner, groupScore } from '@/features/useLearner';
import { achievements } from '@/features/achievements';
import { useProgressStore } from '@/store/progressStore';
import { assignments, caseStudies, getPath, questionBank } from '@/content/registry';
import { dayKey } from '@/engine/progress';
import { hashString } from '@/engine/random';
import { spacing } from '@/theme/tokens';

const HEADLINES = [
  { label: 'Business consulting', ids: ['business-analysis', 'tna', 'action-mapping'] },
  { label: 'Design & architecture', ids: ['instructional-design', 'solution-architecture'] },
  { label: 'Project & stakeholders', ids: ['project-management', 'stakeholder-management', 'sme-management'] },
  { label: 'Leadership & evaluation', ids: ['leadership', 'evaluation'] },
];

export default function HomeScreen() {
  const l = useLearner();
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
    <Screen>
      <Animated.View entering={FadeInDown.duration(350)}>
        <Text variant="label" tone="primary">L&D PRO ACADEMY</Text>
        <Text variant="display" style={{ marginTop: 4 }}>
          {greeting}{name ? `, ${name}` : ''}
        </Text>
        <Text tone="muted">From Instructional Designer to Strategic L&D Leader.</Text>
      </Animated.View>

      <Row gap={spacing.sm}>
        <Card style={{ flex: 1 }}>
          <Row gap={spacing.sm}>
            <IconBadge icon={Flame} size={32} tone="warning" />
            <View>
              <Text variant="heading">{l.streak} day{l.streak === 1 ? '' : 's'}</Text>
              <Text variant="caption" tone="muted">Learning streak</Text>
            </View>
          </Row>
        </Card>
        <Card style={{ flex: 1 }}>
          <Row gap={spacing.sm}>
            <IconBadge icon={Target} size={32} />
            <View>
              <Text variant="heading">{l.overall.percent}%</Text>
              <Text variant="caption" tone="muted">Curriculum done</Text>
            </View>
          </Row>
        </Card>
      </Row>

      <SectionHeader title="Continue learning" />
      {l.nextTopic ? (
        <Card onPress={() => router.push(`/topic/${l.nextTopic!.id}`)} accessibilityLabel={`Continue ${l.nextTopic.title}`}>
          <Row>
            <IconBadge icon={BookOpen} />
            <View style={{ flex: 1 }}>
              <Text variant="caption" tone="muted">{nextPath?.title.toUpperCase()}</Text>
              <Text variant="subheading">{l.nextTopic.title}</Text>
              <Text variant="bodySmall" tone="muted">{l.nextTopic.estimatedMinutes} min · {capitalize(l.nextTopic.difficulty)}</Text>
            </View>
            <ChevronRight color="#9CA3AF" size={20} />
          </Row>
        </Card>
      ) : (
        <Card><Text>All available topics completed — try a case study or the capstone.</Text></Card>
      )}

      <SectionHeader title="Daily challenge" />
      <Card tone="soft">
        <Stack gap={spacing.sm}>
          <Row gap={spacing.sm}>
            <Lightbulb size={18} color="#15803D" />
            <Text variant="label" tone="primary">QUESTION OF THE DAY</Text>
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

      {nextPath ? (
        <>
          <SectionHeader title="Current learning path" action="All paths" onAction={() => router.push('/academy')} />
          {(() => {
            const pp = l.byPath.find((b) => b.path.id === nextPath.id)!;
            return (
              <Card onPress={() => router.push(`/path/${nextPath.id}`)}>
                <Text variant="subheading">Path {nextPath.number}: {nextPath.title}</Text>
                <Text variant="bodySmall" tone="muted" style={{ marginVertical: 6 }}>
                  {pp.completed} of {pp.authored} available topics complete
                </Text>
                <ProgressBar value={pp.percent} />
              </Card>
            );
          })()}
        </>
      ) : null}

      <SectionHeader title="Recommended case study" action="All" onAction={() => router.push('/simulations')} />
      <Card onPress={() => router.push(`/case/${recommendedCase.id}`)}>
        <Row align="flex-start">
          <IconBadge icon={Briefcase} tone="info" />
          <View style={{ flex: 1, gap: 4 }}>
            <Text variant="subheading">{recommendedCase.title}</Text>
            <Text variant="bodySmall" tone="muted" numberOfLines={2}>{recommendedCase.summary}</Text>
            <Row gap={6}>
              <Chip label={recommendedCase.industry} />
              <Chip label={capitalize(recommendedCase.difficulty)} tone={difficultyTone(recommendedCase.difficulty)} />
            </Row>
          </View>
        </Row>
      </Card>

      <SectionHeader title="Upcoming assignments" action="All" onAction={() => router.push('/assignments')} />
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

      <SectionHeader title="Competency overview" action="Details" onAction={() => router.push('/profile')} />
      <Card>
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

      <SectionHeader title="Recent achievements" />
      {earned.length ? (
        <Row gap={spacing.sm} style={{ flexWrap: 'wrap' }}>
          {earned.slice(-4).map((a) => (
            <Chip key={a.id} label={a.title} icon={Award} tone="primary" />
          ))}
        </Row>
      ) : (
        <Text variant="bodySmall" tone="muted">Complete a topic assessment to earn your first achievement.</Text>
      )}
    </Screen>
  );
}
