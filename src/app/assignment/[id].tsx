import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, router, useLocalSearchParams } from 'expo-router';
import { CheckCircle2, Circle, Download, FileText, Save, Send } from 'lucide-react-native';
import { Button, Callout, Card, Chip, OptionRow, ProgressBar, Row, Screen, SectionHeader, Stack, Text, TextArea } from '@/components/ui';
import { getAssignment, getTemplate } from '@/content/registry';
import { evaluateAssignment, wordCount } from '@/engine/assignment';
import { useProgressStore } from '@/store/progressStore';
import { exportMarkdown } from '@/services/exportDoc';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/tokens';

export default function AssignmentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const a = getAssignment(id);
  const rec = useProgressStore((s) => (id ? s.assignments[id] : undefined));
  const saveAssignment = useProgressStore((s) => s.saveAssignment);
  const [fields, setFields] = useState<Record<string, string>>(rec?.fields ?? {});
  const [selfReview, setSelfReview] = useState<Record<string, boolean>>(rec?.selfReview ?? {});
  const [stage, setStage] = useState<'write' | 'review' | 'feedback'>(rec?.status === 'submitted' ? 'feedback' : 'write');
  const [savedAt, setSavedAt] = useState<string | null>(rec?.updatedAt ?? null);
  const { colors } = useTheme();
  const first = useRef(true);

  // Autosave drafts (debounced) so nothing is lost offline.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!a || stage !== 'write') return;
    const t = setTimeout(() => {
      saveAssignment(a.id, { fields, status: rec?.status === 'submitted' ? 'submitted' : 'draft' });
      setSavedAt(new Date().toISOString());
    }, 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields]);

  const feedback = useMemo(() => (a ? evaluateAssignment(a, fields, selfReview) : null), [a, fields, selfReview]);
  if (!a || !feedback) return <Screen><Text>Assignment not found.</Text></Screen>;
  const tpl = a.templateId ? getTemplate(a.templateId) : undefined;
  const words = wordCount(Object.values(fields).join(' '));

  const submit = () => {
    saveAssignment(a.id, { fields, selfReview, status: 'submitted', score: feedback.score });
    setStage('feedback');
  };

  const download = () => {
    const md = [
      `# ${a.title}`,
      '',
      `**Scenario:** ${a.scenario}`,
      '',
      ...a.fields.flatMap((f) => [`## ${f.label}`, '', fields[f.id]?.trim() || '_(not answered)_', '']),
      stage === 'feedback' ? `---\nScore: ${feedback.score}%\n\n${feedback.summary}` : '',
    ].join('\n');
    exportMarkdown(a.title, md);
  };

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: `Assignment ${a.number}` }} />
      <Stack gap={spacing.sm}>
        <Text variant="title">{a.title}</Text>
        <Text tone="muted">{a.brief}</Text>
      </Stack>
      <Callout tone="note" title="SCENARIO">{a.scenario}</Callout>
      {tpl ? (
        <Button label={`Open template: ${tpl.title}`} variant="secondary" size="sm" icon={FileText} onPress={() => router.push(`/template/${tpl.id}`)} />
      ) : null}

      {stage === 'write' ? (
        <>
          {a.fields.map((f) => (
            <Stack key={f.id} gap={6}>
              <Text variant="subheading">{f.label}</Text>
              <Text variant="bodySmall" tone="muted">{f.guidance}</Text>
              <TextArea label={f.label} value={fields[f.id] ?? ''} onChangeText={(t) => setFields((p) => ({ ...p, [f.id]: t }))} placeholder="Write your answer…" />
              <Text variant="caption" tone="muted">{wordCount(fields[f.id] ?? '')} words</Text>
            </Stack>
          ))}
          <Row style={{ justifyContent: 'space-between' }}>
            <Text variant="caption" tone="muted">{words} words total</Text>
            <Text variant="caption" tone="muted">{savedAt ? `Draft saved ${new Date(savedAt).toLocaleTimeString()}` : 'Not saved yet'}</Text>
          </Row>
          <Row>
            <Button
              label="Save draft"
              variant="secondary"
              icon={Save}
              style={{ flex: 1 }}
              onPress={() => {
                saveAssignment(a.id, { fields, status: rec?.status === 'submitted' ? 'submitted' : 'draft' });
                setSavedAt(new Date().toISOString());
              }}
            />
            <Button label="Review & submit" icon={Send} style={{ flex: 1 }} disabled={words < 30} onPress={() => setStage('review')} />
          </Row>
        </>
      ) : null}

      {stage === 'review' ? (
        <>
          <SectionHeader title="Compare with the model answer" />
          <Text variant="bodySmall" tone="muted">Read the model answer for each part, then honestly tick the criteria your answer meets.</Text>
          {a.fields.map((f) => (
            <Card key={f.id}>
              <Text variant="label" tone="muted">{f.label.toUpperCase()}</Text>
              <Text variant="bodySmall" style={{ marginTop: 6 }}>{fields[f.id] || '(no answer)'}</Text>
              <View style={{ marginTop: spacing.sm }}>
                <Callout tone="success" title="MODEL ANSWER">{a.modelAnswer.find((m) => m.fieldId === f.id)?.answer ?? ''}</Callout>
              </View>
            </Card>
          ))}
          <SectionHeader title="Self-review against the rubric" />
          {a.rubric.map((r) => (
            <OptionRow key={r.id} marker="check" label={r.criterion} selected={!!selfReview[r.id]} onPress={() => setSelfReview((p) => ({ ...p, [r.id]: !p[r.id] }))} />
          ))}
          <Row>
            <Button label="Back to edit" variant="secondary" style={{ flex: 1 }} onPress={() => setStage('write')} />
            <Button label="Submit" style={{ flex: 1 }} onPress={submit} />
          </Row>
        </>
      ) : null}

      {stage === 'feedback' ? (
        <>
          <Card style={{ alignItems: 'center', gap: 6 }}>
            <Text variant="caption" tone="muted">STRUCTURED FEEDBACK</Text>
            <Text variant="display">{feedback.score}%</Text>
            <Chip label={feedback.score >= 80 ? 'Strong' : feedback.score >= 60 ? 'Solid' : 'Needs work'} tone={feedback.score >= 80 ? 'primary' : feedback.score >= 60 ? 'warning' : 'danger'} />
            <Text variant="bodySmall" center>{feedback.summary}</Text>
          </Card>
          <Card>
            <Stack gap={spacing.sm}>
              <Row style={{ justifyContent: 'space-between' }}><Text variant="bodySmall">Concept coverage (auto)</Text><Text variant="label">{feedback.coverageScore}%</Text></Row>
              <ProgressBar value={feedback.coverageScore} height={6} />
              <Row style={{ justifyContent: 'space-between' }}><Text variant="bodySmall">Rubric self-review</Text><Text variant="label">{feedback.selfScore}%</Text></Row>
              <ProgressBar value={feedback.selfScore} height={6} />
            </Stack>
          </Card>
          {feedback.criteria.map((c) => (
            <Card key={c.id}>
              <Row align="flex-start">
                {c.covered && c.selfMet ? <CheckCircle2 size={20} color={colors.primary} /> : <Circle size={20} color={colors.warning} />}
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="subheading">{c.criterion}</Text>
                  <Text variant="caption" tone="muted">
                    {c.covered ? `Addressed (${c.matched.slice(0, 3).join(', ')})` : 'Not clearly addressed in your answer'} · {c.selfMet ? 'You rated it met' : 'You rated it not met'}
                  </Text>
                </View>
              </Row>
            </Card>
          ))}
          {feedback.emptyFields.length ? <Callout tone="warning">{`Answers that need more depth: ${feedback.emptyFields.join(', ')}.`}</Callout> : null}
          <Callout tone="note">Concept coverage is an automatic heuristic. Treat the model answer and rubric as the real standard.</Callout>
          <Button label="Download my submission" variant="secondary" icon={Download} onPress={download} />
          <Button label="Edit and resubmit" onPress={() => setStage('write')} />
        </>
      ) : null}
    </Screen>
  );
}
