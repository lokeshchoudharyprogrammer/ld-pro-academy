import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Briefcase, Clock, Lock, MessagesSquare, PlayCircle, Trophy } from 'lucide-react-native';
import { Button, Callout, Card, Chip, Grid, IconBadge, PageHeader, Row, Screen, SectionHeader, Stack, Text, capitalize, difficultyTone } from '@/components/ui';
import { CASE_CATALOGUE, capstone, caseStudies, conversations, getCase, getCharacter } from '@/content/registry';
import { useProgressStore } from '@/store/progressStore';
import { capstoneUnlock } from '@/features/unlocks';
import { spacing } from '@/theme/tokens';

export default function SimulationsScreen() {
  const activeSims = useProgressStore((s) => s.activeSims);
  const simResults = useProgressStore((s) => s.simResults);
  const convResults = useProgressStore((s) => s.conversationResults);
  const topicsRec = useProgressStore((s) => s.topics);
  const unlock = capstoneUnlock(topicsRec, simResults);
  const best = (id: string) => {
    const xs = simResults.filter((r) => r.caseId === id).map((r) => r.overall);
    return xs.length ? Math.max(...xs) : null;
  };

  return (
    <Screen width="wide">
      <PageHeader title="Simulations" subtitle="Solve real business problems. Information is revealed only when you investigate — and decisions have consequences." />

      <SectionHeader title="Capstone" />
      <Card tone="soft">
        <Stack gap={spacing.sm}>
          <Row><IconBadge icon={Trophy} /><View style={{ flex: 1 }}><Text variant="heading">{capstone.title}</Text><Text variant="bodySmall" tone="muted">{capstone.company} · {capstone.stages.length} stages · ~{capstone.estimatedMinutes} min</Text></View></Row>
          <Text variant="bodySmall">{capstone.summary}</Text>
          {unlock.unlocked ? (
            <Button label={activeSims[capstone.id] ? 'Resume capstone' : best(capstone.id) !== null ? `Replay (best ${best(capstone.id)}%)` : 'Start capstone'} icon={PlayCircle} onPress={() => router.push('/case/capstone')} />
          ) : (
            <Callout tone="note" title="LOCKED">{unlock.reason}</Callout>
          )}
        </Stack>
      </Card>

      <SectionHeader title="Business case studies" />
      <Grid columns={{ compact: 1, medium: 2, expanded: 2 }}>
      {CASE_CATALOGUE.map((c) => {
        const cs = c.caseId ? getCase(c.caseId) : undefined;
        const b = c.caseId ? best(c.caseId) : null;
        const inProgress = c.caseId && activeSims[c.caseId];
        return (
          <Card key={c.number} onPress={cs ? () => router.push(`/case/${cs.id}`) : undefined} style={!cs ? { opacity: 0.65 } : undefined}>
            <Stack gap={spacing.sm}>
              <Row align="flex-start">
                <IconBadge icon={cs ? Briefcase : Lock} tone={cs ? 'info' : 'neutral'} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="caption" tone="muted">CASE {c.number} · {c.industry.toUpperCase()}</Text>
                  <Text variant="subheading">{c.title}</Text>
                  <Text variant="bodySmall" tone="muted">{c.teaser}</Text>
                </View>
              </Row>
              <Row gap={6} style={{ flexWrap: 'wrap' }}>
                <Chip label={capitalize(c.difficulty)} tone={difficultyTone(c.difficulty)} />
                {cs ? <Chip label={`~${cs.estimatedMinutes} min`} icon={Clock} /> : <Chip label="In development" />}
                {cs ? <Chip label={cs.company} /> : null}
                {inProgress ? <Chip label="In progress — resume" tone="warning" /> : null}
                {b !== null ? <Chip label={`Best ${b}%`} tone="primary" /> : null}
              </Row>
            </Stack>
          </Card>
        );
      })}
      </Grid>
      <Text variant="caption" tone="muted">{caseStudies.length} of {CASE_CATALOGUE.length} case studies are fully interactive in this release.</Text>

      <SectionHeader title="Stakeholder & leadership simulator" />
      <Grid columns={{ compact: 1, medium: 2, expanded: 2 }}>
      {conversations.map((c) => {
        const ch = getCharacter(c.characterId);
        const xs = convResults.filter((r) => r.conversationId === c.id).map((r) => r.overall);
        return (
          <Card key={c.id} onPress={() => router.push(`/conversation/${c.id}`)}>
            <Row align="flex-start">
              <IconBadge icon={MessagesSquare} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text variant="subheading">{c.title}</Text>
                <Text variant="bodySmall" tone="muted">{ch?.name}, {ch?.title} · {c.skill}</Text>
                <Row gap={6} style={{ marginTop: 4 }}>
                  <Chip label={capitalize(c.difficulty)} tone={difficultyTone(c.difficulty)} />
                  {xs.length ? <Chip label={`Best ${Math.max(...xs)}%`} tone="primary" /> : null}
                </Row>
              </View>
            </Row>
          </Card>
        );
      })}
      </Grid>
    </Screen>
  );
}
