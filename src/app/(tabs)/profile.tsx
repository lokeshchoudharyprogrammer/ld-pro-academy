import React, { useState } from 'react';
import { Alert, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Award, CloudUpload, FileCheck2, Medal, Moon, Plus, Sun, Trash2, X } from 'lucide-react-native';
import { Button, Callout, Card, Chip, IconBadge, ProgressBar, Row, Screen, SectionHeader, Stack, Stat, Text } from '@/components/ui';
import { useLearner } from '@/features/useLearner';
import { achievements } from '@/features/achievements';
import { useProgressStore } from '@/store/progressStore';
import { assignments, capstone, getCase, getPath } from '@/content/registry';
import { LEVELS } from '@/engine/progress';
import { isCloudConfigured } from '@/services/supabase';
import { useTheme } from '@/theme/ThemeProvider';
import { fonts, radius, spacing } from '@/theme/tokens';

export default function ProfileScreen() {
  const l = useLearner();
  const store = useProgressStore();
  const { colors } = useTheme();
  const [goal, setGoal] = useState('');
  const [name, setName] = useState(store.settings.displayName);
  const earned = achievements(store);
  const submitted = assignments.filter((a) => store.assignments[a.id]?.status === 'submitted');

  // Certificates require evidence: a passed path final (>= 80%) or a strong simulation (>= 70%).
  const certificates = [
    ...[...new Set(l.quizAttempts.filter((a) => a.kind === 'path-final' && a.percent >= 80).map((a) => a.refId))].map((pid) => `Path certificate — ${getPath(pid)?.title}`),
    ...[...new Set(l.simResults.filter((r) => r.overall >= 70).map((r) => r.caseId))].map((cid) =>
      cid === capstone.id ? 'Capstone: L&D Project Owner' : `Case study — ${getCase(cid)?.title}`,
    ),
  ];

  const input = {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    color: colors.text,
    fontFamily: fonts.regular,
    backgroundColor: colors.card,
    flex: 1,
  } as const;

  return (
    <Screen>
      <Text variant="title">Profile</Text>
      <Card>
        <Text variant="label" tone="muted">DISPLAY NAME</Text>
        <Row style={{ marginTop: 6 }}>
          <TextInput accessibilityLabel="Display name" value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={colors.textMuted} style={input} onBlur={() => store.updateSettings({ displayName: name.trim() })} />
        </Row>
      </Card>

      <SectionHeader title="Learning statistics" />
      <Row gap={spacing.sm} style={{ flexWrap: 'wrap' }}>
        <Stat label="Topics passed" value={`${l.overall.completed}/${l.overall.authored}`} />
        <Stat label="Avg score" value={l.avgScore !== null ? `${l.avgScore}%` : '—'} />
        <Stat label="Assignments" value={`${l.submitted}/${assignments.length}`} />
        <Stat label="Case studies" value={String(l.casesCompleted)} hint={l.bestSim !== null ? `Best ${l.bestSim}%` : undefined} />
        <Stat label="Conversations" value={String(l.conversationResults.length)} />
        <Stat label="Streak" value={`${l.streak}d`} />
      </Row>

      <SectionHeader title="Competency levels" />
      <Callout tone="note">Expert level requires practical evidence: an assignment AND a simulation scored 80%+, not just quiz scores.</Callout>
      {l.competencies.map((c) => (
        <Card key={c.id}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Text variant="subheading" style={{ flex: 1 }}>{c.label}</Text>
            <Chip label={c.level} tone={c.levelIndex >= 4 ? 'primary' : c.levelIndex >= 2 ? 'info' : 'neutral'} />
          </Row>
          <Row gap={4} style={{ marginVertical: spacing.sm }}>
            {LEVELS.slice(1).map((lv, i) => (
              <View key={lv} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i < c.levelIndex ? colors.primary : colors.track }} />
            ))}
          </Row>
          <Text variant="caption" tone="muted">
            Knowledge {c.knowledge ?? '—'}{c.knowledge !== null ? '%' : ''} · Practice {c.practice ?? '—'}{c.practice !== null ? '%' : ''} · Simulation {c.simulation ?? '—'}{c.simulation !== null ? '%' : ''}
          </Text>
          <Text variant="bodySmall" style={{ marginTop: 4 }}>{c.nextStep}</Text>
        </Card>
      ))}

      <SectionHeader title="Learning path completion" />
      <Card>
        <Stack gap={spacing.sm}>
          {l.byPath.map((b) => (
            <View key={b.path.id} style={{ gap: 4 }}>
              <Row style={{ justifyContent: 'space-between' }}><Text variant="bodySmall">{b.path.number}. {b.path.shortTitle}</Text><Text variant="caption" tone="muted">{b.completed}/{b.authored}</Text></Row>
              <ProgressBar value={b.percent} height={5} />
            </View>
          ))}
        </Stack>
      </Card>

      <SectionHeader title="Achievements" />
      <Row gap={spacing.sm} style={{ flexWrap: 'wrap' }}>
        {earned.map((a) => <Chip key={a.id} label={a.title} icon={Award} tone={a.earned ? 'primary' : 'neutral'} />)}
      </Row>

      <SectionHeader title="Completed assignments" />
      {submitted.length ? (
        submitted.map((a) => (
          <Card key={a.id} onPress={() => router.push(`/assignment/${a.id}`)}>
            <Row><IconBadge icon={FileCheck2} size={34} /><Text style={{ flex: 1 }}>{a.title}</Text><Chip label={`${store.assignments[a.id]?.score}%`} tone="primary" /></Row>
          </Card>
        ))
      ) : (
        <Text variant="bodySmall" tone="muted">No submitted assignments yet.</Text>
      )}

      <SectionHeader title="Certificates" />
      {certificates.length ? (
        certificates.map((c) => <Card key={c}><Row><IconBadge icon={Medal} size={34} /><Text style={{ flex: 1 }}>{c}</Text></Row></Card>)
      ) : (
        <Text variant="bodySmall" tone="muted">Earn certificates by scoring 80%+ on a path final or 70%+ in a simulation.</Text>
      )}

      <SectionHeader title="Personal learning goals" />
      <Card>
        <Stack gap={spacing.sm}>
          {store.settings.goals.map((g, i) => (
            <Row key={i}>
              <Text style={{ flex: 1 }}>• {g}</Text>
              <Button label="" icon={X} size="sm" variant="ghost" onPress={() => store.updateSettings({ goals: store.settings.goals.filter((_, j) => j !== i) })} />
            </Row>
          ))}
          <Row>
            <TextInput accessibilityLabel="New goal" value={goal} onChangeText={setGoal} placeholder="e.g. Lead my first TNA by March" placeholderTextColor={colors.textMuted} style={input} />
            <Button label="Add" icon={Plus} size="sm" disabled={!goal.trim()} onPress={() => { store.updateSettings({ goals: [...store.settings.goals, goal.trim()] }); setGoal(''); }} />
          </Row>
        </Stack>
      </Card>

      <SectionHeader title="Settings" />
      <Card>
        <Text variant="label" tone="muted">THEME</Text>
        <Row gap={spacing.sm} style={{ marginTop: 8 }}>
          {(['system', 'light', 'dark'] as const).map((t) => (
            <Chip key={t} label={t === 'system' ? 'System' : t === 'light' ? 'Light' : 'Dark'} icon={t === 'dark' ? Moon : Sun} selected={store.settings.theme === t} onPress={() => store.updateSettings({ theme: t })} />
          ))}
        </Row>
      </Card>
      <Card onPress={() => router.push('/account')}>
        <Row><IconBadge icon={CloudUpload} size={34} tone={isCloudConfigured ? 'primary' : 'neutral'} /><View style={{ flex: 1 }}><Text variant="subheading">Account & cloud sync</Text><Text variant="caption" tone="muted">{isCloudConfigured ? 'Back up and restore progress' : 'Offline mode — progress is stored on this device'}</Text></View></Row>
      </Card>
      <Button
        label="Reset all progress"
        variant="danger"
        icon={Trash2}
        onPress={() =>
          Alert.alert('Reset all progress?', 'This permanently deletes your scores, drafts and simulation history on this device.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Reset', style: 'destructive', onPress: () => store.resetAll() },
          ])
        }
      />
    </Screen>
  );
}
