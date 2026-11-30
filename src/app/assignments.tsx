import React from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, router } from 'expo-router';
import { PenLine } from 'lucide-react-native';
import { Card, Chip, IconBadge, Row, Screen, Text, capitalize, difficultyTone } from '@/components/ui';
import { assignments } from '@/content/registry';
import { COMPETENCIES } from '@/engine/progress';
import { useProgressStore } from '@/store/progressStore';

export default function AssignmentsScreen() {
  const recs = useProgressStore((s) => s.assignments);
  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: 'Practical assignments' }} />
      <Text tone="muted">Hands-on work products. Write your answers, save drafts, submit for structured feedback and compare with a model answer. Submitted assignments count as practical evidence for competency levels.</Text>
      {assignments.map((a) => {
        const r = recs[a.id];
        return (
          <Card key={a.id} onPress={() => router.push(`/assignment/${a.id}`)}>
            <Row align="flex-start">
              <IconBadge icon={PenLine} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text variant="caption" tone="muted">ASSIGNMENT {a.number} · {COMPETENCIES.find((c) => c.id === a.competency)?.label.toUpperCase()}</Text>
                <Text variant="subheading">{a.title}</Text>
                <Row gap={6}>
                  <Chip label={capitalize(a.difficulty)} tone={difficultyTone(a.difficulty)} />
                  {r?.status === 'submitted' ? <Chip label={`Submitted · ${r.score}%`} tone="primary" /> : r ? <Chip label="Draft saved" tone="warning" /> : null}
                </Row>
              </View>
            </Row>
          </Card>
        );
      })}
    </Screen>
  );
}
