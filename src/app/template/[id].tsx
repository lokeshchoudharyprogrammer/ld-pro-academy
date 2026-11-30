import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Stack as RouterStack, useLocalSearchParams } from 'expo-router';
import { Download } from 'lucide-react-native';
import { Bullets, Button, Callout, Card, Row, Screen, SectionHeader, Stack, Text, TextArea } from '@/components/ui';
import { getTemplate } from '@/content/registry';
import { useProgressStore } from '@/store/progressStore';
import { exportMarkdown } from '@/services/exportDoc';
import { useTheme } from '@/theme/ThemeProvider';
import { radius, spacing } from '@/theme/tokens';

export default function TemplateScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = getTemplate(id);
  const drafts = useProgressStore((s) => (id ? s.templateDrafts[id] : undefined)) ?? {};
  const saveDraft = useProgressStore((s) => s.saveTemplateDraft);
  const [mode, setMode] = useState<'sample' | 'edit'>('sample');
  const { colors } = useTheme();
  if (!t) return <Screen><Text>Template not found.</Text></Screen>;

  const exportDoc = () => {
    const md = [`# ${t.title}`, '', ...t.sections.flatMap((s) => [`## ${s.heading}`, '', drafts[s.id]?.trim() || `_${s.prompt}_`, ''])].join('\n');
    exportMarkdown(t.title, md);
  };

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: 'Template' }} />
      <Text variant="title">{t.title}</Text>
      <Text>{t.purpose}</Text>
      <Card>
        <Stack gap={spacing.sm}>
          <Text variant="bodySmall"><Text variant="label">When required: </Text>{t.whenRequired}</Text>
          <Text variant="bodySmall"><Text variant="label">Created by: </Text>{t.createdBy}</Text>
          <Text variant="bodySmall"><Text variant="label">Reviewed by: </Text>{t.reviewedBy}</Text>
        </Stack>
      </Card>
      <SectionHeader title="Common mistakes" />
      <Card><Bullets items={t.commonMistakes} /></Card>

      <View style={{ flexDirection: 'row', backgroundColor: colors.track, borderRadius: radius.sm, padding: 4 }}>
        {(['sample', 'edit'] as const).map((m) => (
          <Pressable key={m} accessibilityRole="tab" accessibilityState={{ selected: mode === m }} onPress={() => setMode(m)} style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 10, backgroundColor: mode === m ? colors.card : 'transparent' }}>
            <Text variant="label" tone={mode === m ? 'primary' : 'muted'}>{m === 'sample' ? 'Completed sample' : 'My editable version'}</Text>
          </Pressable>
        ))}
      </View>

      {t.sections.map((s) => (
        <Card key={s.id}>
          <Text variant="subheading">{s.heading}</Text>
          <Text variant="bodySmall" tone="muted" style={{ marginVertical: 4 }}>{s.prompt}</Text>
          {mode === 'sample' ? (
            <Callout tone="success" title="SAMPLE">{s.sample}</Callout>
          ) : (
            <TextArea label={s.heading} minHeight={90} value={drafts[s.id] ?? ''} onChangeText={(v) => saveDraft(t.id, s.id, v)} placeholder={s.prompt} />
          )}
        </Card>
      ))}
      {mode === 'edit' ? (
        <Row>
          <Text variant="caption" tone="muted" style={{ flex: 1 }}>Saved automatically on this device.</Text>
          <Button label="Export" icon={Download} size="sm" onPress={exportDoc} />
        </Row>
      ) : null}
    </Screen>
  );
}
