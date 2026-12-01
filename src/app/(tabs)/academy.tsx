import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Clock, FileText, ListChecks } from 'lucide-react-native';
import { Card, Chip, Grid, PageHeader, ProgressBar, Row, Screen, SectionHeader, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { useLearner } from '@/features/useLearner';
import { LEARNING_LEVELS } from '@/content/paths';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/tokens';

export default function AcademyScreen() {
  const { byPath } = useLearner();
  const { colors } = useTheme();
  return (
    <Screen width="wide">
      <PageHeader title="Academy" subtitle="12 professional learning paths, from foundations to strategic leadership." />

      <Grid columns={{ compact: 2, medium: 2, expanded: 2 }}>
        <Card onPress={() => router.push('/templates')}>
          <Row gap={spacing.sm}><FileText size={18} color={colors.primary} /><Text variant="label">Documentation Lab</Text></Row>
        </Card>
        <Card onPress={() => router.push('/assignments')}>
          <Row gap={spacing.sm}><ListChecks size={18} color={colors.primary} /><Text variant="label">Assignments</Text></Row>
        </Card>
      </Grid>

      {LEARNING_LEVELS.map((lvl) => {
        const items = byPath.filter((b) => b.path.level === lvl.level);
        if (!items.length) return null;
        return (
          <Stack key={lvl.level} gap={spacing.md}>
            <View style={{ gap: 2 }}>
              <SectionHeader title={`Level ${lvl.level} · ${lvl.title}`} />
              <Text variant="bodySmall" tone="muted">{lvl.summary}</Text>
            </View>
            <Grid columns={{ compact: 1, medium: 2, expanded: 3 }}>
            {items.map(({ path, percent, authored, total }, i) => (
              <Animated.View key={path.id} entering={FadeInDown.delay(i * 40).duration(300)}>
                <Card style={{ flex: 1 }} onPress={() => router.push(`/path/${path.id}`)} accessibilityLabel={`Path ${path.number} ${path.title}`}>
                  <Stack gap={spacing.sm} style={{ flex: 1 }}>
                    <Row style={{ justifyContent: 'space-between' }}>
                      <Text variant="caption" tone="primary">PATH {path.number}</Text>
                      <Chip label={capitalize(path.difficulty)} tone={difficultyTone(path.difficulty)} />
                    </Row>
                    <Text variant="heading">{path.title}</Text>
                    <Text variant="bodySmall" tone="muted" numberOfLines={3}>{path.description}</Text>
                    <Row gap={spacing.lg} style={{ flexWrap: 'wrap' }}>
                      <Text variant="caption" tone="muted">{total} topics · {authored} available</Text>
                      <Row gap={4}><Clock size={12} color={colors.textMuted} /><Text variant="caption" tone="muted">~{path.estimatedHours} h</Text></Row>
                    </Row>
                    <Row style={{ marginTop: 'auto' }}>
                      <View style={{ flex: 1 }}><ProgressBar value={percent} height={6} /></View>
                      <Text variant="label" tone="muted">{percent}%</Text>
                    </Row>
                  </Stack>
                </Card>
              </Animated.View>
            ))}
            </Grid>
          </Stack>
        );
      })}
    </Screen>
  );
}
