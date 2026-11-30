import React, { useState } from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, router } from 'expo-router';
import { FileText } from 'lucide-react-native';
import { Card, Chip, IconBadge, Row, Screen, Text } from '@/components/ui';
import { templates } from '@/content/registry';
import { spacing } from '@/theme/tokens';

const CATS = [
  ['all', 'All'],
  ['tna', 'Needs analysis'],
  ['design', 'Design'],
  ['project', 'Project'],
  ['stakeholder', 'Stakeholders'],
  ['evaluation', 'Evaluation'],
  ['quality', 'Quality'],
] as const;

export default function TemplatesScreen() {
  const [cat, setCat] = useState<string>('all');
  const list = templates.filter((t) => cat === 'all' || t.category === cat);
  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: 'Documentation Lab' }} />
      <Text tone="muted">Professional L&D documents with purpose, ownership, common mistakes, a completed sample and an editable version you can export.</Text>
      <Row gap={spacing.sm} style={{ flexWrap: 'wrap' }}>
        {CATS.map(([id, label]) => <Chip key={id} label={label} selected={cat === id} onPress={() => setCat(id)} />)}
      </Row>
      {list.map((t) => (
        <Card key={t.id} onPress={() => router.push(`/template/${t.id}`)}>
          <Row align="flex-start">
            <IconBadge icon={FileText} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="subheading">{t.title}</Text>
              <Text variant="bodySmall" tone="muted" numberOfLines={2}>{t.purpose}</Text>
            </View>
          </Row>
        </Card>
      ))}
    </Screen>
  );
}
