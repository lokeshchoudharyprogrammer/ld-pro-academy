import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { ArrowDown, ArrowUp } from 'lucide-react-native';
import { Callout, Chip, OptionRow, Row, Stack, Text } from '@/components/ui';
import type { Answer, GradeResult, QuizItem } from '@/engine/quiz';
import { useTheme } from '@/theme/ThemeProvider';
import { fonts, radius, spacing } from '@/theme/tokens';

const TYPE_LABEL: Record<string, string> = {
  single: 'Multiple choice',
  scenario: 'Scenario',
  decision: 'Decision',
  'document-review': 'Document review',
  case: 'Case question',
  multi: 'Select all that apply',
  truefalse: 'True or false',
  ordering: 'Put in order',
  matching: 'Match the pairs',
  fill: 'Fill in the blank',
};

export function QuestionView({
  item,
  answer,
  onChange,
  graded,
}: {
  item: QuizItem;
  answer: Answer | undefined;
  onChange: (a: Answer) => void;
  /** When set, answers are locked and correctness is shown. */
  graded?: GradeResult;
}) {
  const q = item.question;
  const { colors } = useTheme();
  const locked = !!graded;

  return (
    <Stack gap={spacing.md}>
      <Row gap={6}>
        <Chip label={TYPE_LABEL[q.type]} tone="info" />
        <Chip label={q.difficulty} />
      </Row>
      {q.context ? <Callout tone="note" title="CONTEXT">{q.context}</Callout> : null}
      <Text variant="heading">{q.stem}</Text>

      {'options' in q && q.type !== 'multi' ? (
        <Stack gap={spacing.sm}>
          {item.optionOrder!.map((oid) => {
            const o = q.options.find((x) => x.id === oid)!;
            const selected = answer?.type === 'single' && answer.optionId === oid;
            const state = !graded ? 'idle' : oid === q.answer ? 'correct' : selected ? 'incorrect' : 'idle';
            return (
              <OptionRow
                key={oid}
                label={o.text}
                selected={selected}
                state={state}
                disabled={locked}
                sublabel={graded && o.rationale && (selected || oid === q.answer) ? o.rationale : undefined}
                onPress={() => onChange({ type: 'single', optionId: oid })}
              />
            );
          })}
        </Stack>
      ) : null}

      {q.type === 'multi' ? (
        <Stack gap={spacing.sm}>
          {item.optionOrder!.map((oid) => {
            const o = q.options.find((x) => x.id === oid)!;
            const chosen = answer?.type === 'multi' ? answer.optionIds : [];
            const selected = chosen.includes(oid);
            const isRight = q.answers.includes(oid);
            const state = !graded ? 'idle' : isRight && selected ? 'correct' : !isRight && selected ? 'incorrect' : isRight ? 'missed' : 'idle';
            return (
              <OptionRow
                key={oid}
                marker="check"
                label={o.text}
                selected={selected}
                state={state}
                disabled={locked}
                onPress={() =>
                  onChange({ type: 'multi', optionIds: selected ? chosen.filter((x) => x !== oid) : [...chosen, oid] })
                }
              />
            );
          })}
        </Stack>
      ) : null}

      {q.type === 'truefalse' ? (
        <Stack gap={spacing.sm}>
          {[true, false].map((v) => {
            const selected = answer?.type === 'truefalse' && answer.value === v;
            const state = !graded ? 'idle' : v === q.answer ? 'correct' : selected ? 'incorrect' : 'idle';
            return (
              <OptionRow key={String(v)} label={v ? 'True' : 'False'} selected={selected} state={state} disabled={locked} onPress={() => onChange({ type: 'truefalse', value: v })} />
            );
          })}
        </Stack>
      ) : null}

      {q.type === 'ordering' ? (
        <Stack gap={spacing.sm}>
          {(() => {
            const order = answer?.type === 'ordering' ? answer.order : item.itemOrder!;
            const move = (i: number, d: -1 | 1) => {
              const j = i + d;
              if (j < 0 || j >= order.length) return;
              const next = [...order];
              [next[i], next[j]] = [next[j], next[i]];
              onChange({ type: 'ordering', order: next });
            };
            return order.map((iid, i) => {
              const it = q.items.find((x) => x.id === iid)!;
              const correctHere = graded ? q.items[i].id === iid : undefined;
              return (
                <View
                  key={iid}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    padding: spacing.md,
                    borderRadius: radius.sm,
                    borderWidth: 1.5,
                    borderColor: correctHere === undefined ? colors.border : correctHere ? colors.success : colors.danger,
                    backgroundColor: colors.card,
                  }}
                >
                  <Text variant="label" tone="primary" style={{ width: 20 }}>{i + 1}</Text>
                  <Text style={{ flex: 1 }}>{it.text}</Text>
                  {!locked ? (
                    <Row gap={4}>
                      <Pressable accessibilityLabel={`Move ${it.text} up`} onPress={() => move(i, -1)} hitSlop={6} style={{ padding: 6 }}>
                        <ArrowUp size={18} color={i === 0 ? colors.border : colors.primary} />
                      </Pressable>
                      <Pressable accessibilityLabel={`Move ${it.text} down`} onPress={() => move(i, 1)} hitSlop={6} style={{ padding: 6 }}>
                        <ArrowDown size={18} color={i === order.length - 1 ? colors.border : colors.primary} />
                      </Pressable>
                    </Row>
                  ) : null}
                </View>
              );
            });
          })()}
          {graded && !graded.correct ? (
            <Text variant="bodySmall" tone="muted">Correct order: {q.items.map((i) => i.text).join(' → ')}</Text>
          ) : null}
        </Stack>
      ) : null}

      {q.type === 'matching' ? (
        <Stack gap={spacing.md}>
          {q.pairs.map((p) => {
            const matches = answer?.type === 'matching' ? answer.matches : {};
            const chosen = matches[p.id];
            return (
              <View key={p.id} style={{ gap: 6 }}>
                <Text variant="subheading">{p.left}</Text>
                <Row gap={6} style={{ flexWrap: 'wrap' }}>
                  {item.rightOrder!.map((rid) => {
                    const r = q.pairs.find((x) => x.id === rid)!;
                    const sel = chosen === rid;
                    const tone = graded ? (rid === p.id ? 'primary' : sel ? 'danger' : 'neutral') : 'neutral';
                    return (
                      <Chip
                        key={rid}
                        label={r.right}
                        selected={!graded && sel}
                        tone={tone}
                        onPress={locked ? undefined : () => onChange({ type: 'matching', matches: { ...matches, [p.id]: rid } })}
                      />
                    );
                  })}
                </Row>
              </View>
            );
          })}
        </Stack>
      ) : null}

      {q.type === 'fill' ? (
        <View style={{ gap: 6 }}>
          <TextInput
            accessibilityLabel="Your answer"
            editable={!locked}
            value={answer?.type === 'fill' ? answer.text : ''}
            onChangeText={(t) => onChange({ type: 'fill', text: t })}
            placeholder="Type your answer"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            style={{
              borderWidth: 1.5,
              borderColor: graded ? (graded.correct ? colors.success : colors.danger) : colors.border,
              borderRadius: radius.sm,
              padding: spacing.md,
              color: colors.text,
              fontFamily: fonts.regular,
              fontSize: 15,
              backgroundColor: colors.card,
            }}
          />
          {graded && !graded.correct ? <Text variant="bodySmall" tone="muted">Accepted answer: {q.accepted[0]}</Text> : null}
        </View>
      ) : null}

      {graded ? (
        <Callout tone={graded.correct ? 'success' : graded.credit > 0 ? 'warning' : 'danger'} title={graded.correct ? 'CORRECT' : graded.credit > 0 ? `PARTIALLY CORRECT (${Math.round(graded.credit * 100)}%)` : 'NOT QUITE'}>
          {q.explanation}
        </Callout>
      ) : null}
    </Stack>
  );
}

export function isAnswered(item: QuizItem, a: Answer | undefined): boolean {
  if (!a) return item.question.type === 'ordering'; // ordering always has a current order
  switch (a.type) {
    case 'multi':
      return a.optionIds.length > 0;
    case 'fill':
      return a.text.trim().length > 0;
    case 'matching':
      return item.question.type === 'matching' && item.question.pairs.every((p) => a.matches[p.id]);
    default:
      return true;
  }
}
