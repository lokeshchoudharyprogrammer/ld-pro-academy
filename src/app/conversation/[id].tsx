import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, router, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Eye, RotateCcw, UserRound } from 'lucide-react-native';
import { Button, Callout, Card, Chip, IconBadge, OptionRow, ProgressBar, Row, Screen, SectionHeader, Stack, Text } from '@/components/ui';
import { getCharacter, getConversation } from '@/content/registry';
import { DIMENSIONS, choose, getNode, initConversation, isFinished, scoreConversation, type ConvState } from '@/engine/conversation';
import { useProgressStore } from '@/store/progressStore';
import { useTheme } from '@/theme/ThemeProvider';
import { radius, spacing } from '@/theme/tokens';

export default function ConversationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const conv = getConversation(id);
  const saved = useProgressStore((s) => (id ? s.activeConversations[id] : undefined));
  const saveConversation = useProgressStore((s) => s.saveConversation);
  const clearConversation = useProgressStore((s) => s.clearConversation);
  const recordConversation = useProgressStore((s) => s.recordConversation);
  const [state, setState] = useState<ConvState | null>(saved ?? (conv ? initConversation(conv) : null));
  const [pick, setPick] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const recorded = useRef(false);
  const { colors } = useTheme();

  const finished = conv && state ? isFinished(conv, state) : false;

  useEffect(() => {
    if (!conv || !state) return;
    if (finished && !recorded.current) {
      recorded.current = true;
      const sc = scoreConversation(conv, state);
      recordConversation({ conversationId: conv.id, competency: conv.competency, overall: sc.overall });
      clearConversation(conv.id);
    } else if (!finished) {
      saveConversation(state);
    }
  }, [conv, state, finished, recordConversation, clearConversation, saveConversation]);

  if (!conv || !state) return <Screen><Text>Conversation not found.</Text></Screen>;
  const ch = getCharacter(conv.characterId);
  const node = getNode(conv, state.nodeId);

  const bubble = (text: string, mine: boolean) => (
    <View
      style={{
        alignSelf: mine ? 'flex-end' : 'flex-start',
        maxWidth: '88%',
        backgroundColor: mine ? colors.primary : colors.card,
        borderColor: colors.border,
        borderWidth: mine ? 0 : 1,
        borderRadius: radius.lg,
        borderBottomRightRadius: mine ? 4 : radius.lg,
        borderBottomLeftRadius: mine ? radius.lg : 4,
        padding: spacing.md,
      }}
    >
      <Text style={mine ? { color: colors.onPrimary } : undefined}>{text}</Text>
    </View>
  );

  const restart = () => {
    recorded.current = false;
    setPick(null);
    setState(initConversation(conv));
  };

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: 'Stakeholder simulator' }} />
      <Card>
        <Row>
          <IconBadge icon={UserRound} />
          <View style={{ flex: 1 }}>
            <Text variant="subheading">{ch?.name}</Text>
            <Text variant="caption" tone="muted">{ch?.title} · {ch?.role}</Text>
          </View>
          <Button label={showProfile ? 'Hide' : 'Profile'} size="sm" variant="ghost" icon={Eye} onPress={() => setShowProfile((v) => !v)} />
        </Row>
        {showProfile && ch ? (
          <Stack gap={4} style={{ marginTop: spacing.md }}>
            <Text variant="bodySmall"><Text variant="label">Personality: </Text>{ch.personality}</Text>
            <Text variant="bodySmall"><Text variant="label">Goals: </Text>{ch.goals}</Text>
            <Text variant="bodySmall"><Text variant="label">Concerns: </Text>{ch.concerns}</Text>
            <Text variant="bodySmall"><Text variant="label">Style: </Text>{ch.communicationStyle}</Text>
            <Text variant="bodySmall"><Text variant="label">Expects: </Text>{ch.expectations}</Text>
            {finished ? <Callout tone="framework" title="HIDDEN PRIORITY (revealed)">{ch.hiddenPriority}</Callout> : null}
          </Stack>
        ) : null}
      </Card>
      <Callout tone="note" title="SITUATION">{conv.situation}</Callout>

      {state.turns.map((t, i) => {
        const n = getNode(conv, t.nodeId);
        const c = n.choices.find((x) => x.id === t.choiceId)!;
        return (
          <Stack key={i} gap={spacing.sm}>
            {n.narration ? <Text variant="bodySmall" tone="muted" style={{ fontStyle: 'italic' }}>{n.narration}</Text> : null}
            {bubble(n.line, false)}
            {bubble(c.text, true)}
            <Text variant="bodySmall" tone="muted" style={{ fontStyle: 'italic' }}>{c.reaction}</Text>
            <Callout tone={sumScores(c.scores) > 3 ? 'success' : sumScores(c.scores) >= 0 ? 'warning' : 'danger'} title="COACH FEEDBACK">{c.feedback}</Callout>
          </Stack>
        );
      })}

      <Animated.View key={node.id} entering={FadeInUp.duration(300)} style={{ gap: spacing.sm }}>
        {node.narration ? <Text variant="bodySmall" tone="muted" style={{ fontStyle: 'italic' }}>{node.narration}</Text> : null}
        {bubble(node.line, false)}
      </Animated.View>

      {!finished ? (
        <Stack gap={spacing.sm}>
          <Text variant="label" tone="muted">YOUR RESPONSE</Text>
          {node.choices.map((c) => (
            <OptionRow key={c.id} label={c.text} selected={pick === c.id} onPress={() => setPick(c.id)} />
          ))}
          <Button
            label="Respond"
            disabled={!pick}
            onPress={() => {
              if (!pick) return;
              setState((s) => (s ? choose(conv, s, pick) : s));
              setPick(null);
            }}
          />
        </Stack>
      ) : (
        <Results conv={conv} state={state} onRestart={restart} />
      )}
    </Screen>
  );
}

const sumScores = (s: Record<string, number | undefined>) => Object.values(s).reduce<number>((a, b) => a + (b ?? 0), 0);

function Results({ conv, state, onRestart }: { conv: NonNullable<ReturnType<typeof getConversation>>; state: ConvState; onRestart: () => void }) {
  const sc = scoreConversation(conv, state);
  return (
    <Stack gap={spacing.lg}>
      <Card style={{ alignItems: 'center', gap: 6 }}>
        <Text variant="caption" tone="muted">CONVERSATION SCORE</Text>
        <Text variant="display">{sc.overall}%</Text>
        {sc.outcome ? <Chip label={sc.outcome.tone === 'positive' ? 'Positive outcome' : sc.outcome.tone === 'mixed' ? 'Mixed outcome' : 'Negative outcome'} tone={sc.outcome.tone === 'positive' ? 'primary' : sc.outcome.tone === 'mixed' ? 'warning' : 'danger'} /> : null}
        {sc.outcome ? <Text center variant="bodySmall">{sc.outcome.summary}</Text> : null}
      </Card>
      <SectionHeader title="Evaluation" />
      <Card>
        <Stack gap={spacing.sm}>
          {DIMENSIONS.map((d) => (
            <View key={d.id} style={{ gap: 4 }}>
              <Row style={{ justifyContent: 'space-between' }}><Text variant="bodySmall">{d.label}</Text><Text variant="label">{sc.dimensions[d.id]}</Text></Row>
              <ProgressBar value={sc.dimensions[d.id]} height={5} tone={sc.dimensions[d.id] < 40 ? 'danger' : sc.dimensions[d.id] < 60 ? 'warning' : 'primary'} />
            </View>
          ))}
        </Stack>
      </Card>
      <Callout tone="framework" title="DEBRIEF">{conv.debrief}</Callout>
      <Button label="Try a different approach" icon={RotateCcw} onPress={onRestart} />
      <Button label="Done" variant="ghost" onPress={() => router.back()} />
    </Stack>
  );
}
