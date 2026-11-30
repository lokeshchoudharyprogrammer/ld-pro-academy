import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Clock, FileText, ListChecks } from 'lucide-react-native';
import { Card, Chip, ProgressBar, Row, Screen, SectionHeader, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { useLearner } from '@/features/useLearner';
import { LEARNING_LEVELS } from '@/content/paths';
import { spacing } from '@/theme/tokens';

export default function AcademyScreen() {
  const { byPath } = useLearner();
  return (
    <Screen>
      <View>
        <Text variant="title">Academy</Text>
        <Text tone="muted">12 professional learning paths, from foundations to strategic leadership.</Text>
      </View>

      <Row gap={spacing.sm}>
        <Card style={{ flex: 1 }} onPress={() => router.push('/templates')}>
          <Row gap={spacing.sm}><FileText size={18} color="#15803D" /><Text variant="label">Documentation Lab</Text></Row>
        </Card>
        <Card style={{ flex: 1 }} onPress={() => router.push('/assignments')}>
          <Row gap={spacing.sm}><ListChecks size={18} color="#15803D" /><Text variant="label">Assignments</Text></Row>
        </Card>
      </Row>

      {LEARNING_LEVELS.map((lvl) => {
        const items = byPath.filter((b) => b.path.level === lvl.level);
        if (!items.length) return null;
        return (
          <Stack key={lvl.level} gap={spacing.md}>
            <SectionHeader title={`Level ${lvl.level} · ${lvl.title}`} />
            <Text variant="bodySmall" tone="muted" style={{ marginTop: -8 }}>{lvl.summary}</Text>
            {items.map(({ path, percent, authored, total }, i) => (
              <Animated.View key={path.id} entering={FadeInDown.delay(i * 40).duration(300)}>
                <Card onPress={() => router.push(`/path/${path.id}`)} accessibilityLabel={`Path ${path.number} ${path.title}`}>
                  <Stack gap={spacing.sm}>
                    <Row style={{ justifyContent: 'space-between' }}>
                      <Text variant="caption" tone="primary">PATH {path.number}</Text>
                      <Chip label={capitalize(path.difficulty)} tone={difficultyTone(path.difficulty)} />
                    </Row>
                    <Text variant="heading">{path.title}</Text>
                    <Text variant="bodySmall" tone="muted" numberOfLines={3}>{path.description}</Text>
                    <Row gap={spacing.lg}>
                      <Text variant="caption" tone="muted">{total} topics · {authored} available</Text>
                      <Row gap={4}><Clock size={12} color="#6B7280" /><Text variant="caption" tone="muted">~{path.estimatedHours} h</Text></Row>
                    </Row>
                    <Row>
                      <View style={{ flex: 1 }}><ProgressBar value={percent} height={6} /></View>
                      <Text variant="label" tone="muted">{percent}%</Text>
                    </Row>
                  </Stack>
                </Card>
              </Animated.View>
            ))}
          </Stack>
        );
      })}
    </Screen>
  );
}
