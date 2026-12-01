import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, router, useLocalSearchParams } from 'expo-router';
import { Award, RotateCcw } from 'lucide-react-native';
import { Button, Callout, Card, ProgressBar, Row, Screen, Stack, Text } from '@/components/ui';
import { QuestionView, isAnswered } from '@/features/quiz/QuestionView';
import { PATH_FINAL_MIN, getPath, getTopic, pathFinalPool, questionBank, topicForQuestion } from '@/content/registry';
import type { Question } from '@/content/schema';
import { buildQuiz, gradeQuestion, PASS_MARK, scoreQuiz, type Answer, type QuizItem } from '@/engine/quiz';
import { dayKey, type QuizKind } from '@/engine/progress';
import { hashString } from '@/engine/random';
import { useProgressStore } from '@/store/progressStore';
import { useTheme } from '@/theme/ThemeProvider';
import { spacing } from '@/theme/tokens';

interface QuizSpec {
  title: string;
  kind: QuizKind;
  refId: string;
  questions: Question[];
  count?: number;
  /** exam = feedback only at the end */
  exam: boolean;
}

function resolveSpec(key: string, wrongIds: string[]): QuizSpec | null {
  if (key.startsWith('topic:')) {
    const t = getTopic(key.slice(6));
    return t ? { title: t.title, kind: 'topic', refId: t.id, questions: t.questions, exam: false } : null;
  }
  if (key.startsWith('path:')) {
    const p = getPath(key.slice(5));
    return p ? { title: `${p.shortTitle} — Final`, kind: 'path-final', refId: p.id, questions: pathFinalPool(p.id), count: PATH_FINAL_MIN, exam: true } : null;
  }
  if (key === 'daily') {
    const q = questionBank[hashString(dayKey()) % questionBank.length];
    return { title: 'Daily challenge', kind: 'daily', refId: 'daily', questions: [q], exam: false };
  }
  if (key === 'practice') return { title: 'Practice mode', kind: 'practice', refId: 'practice', questions: questionBank, count: 10, exam: false };
  if (key === 'exam') return { title: 'Exam mode', kind: 'exam', refId: 'exam', questions: questionBank, count: 20, exam: true };
  if (key === 'revision') {
    const qs = questionBank.filter((q) => wrongIds.includes(q.id));
    return { title: 'Revision: missed questions', kind: 'practice', refId: 'revision', questions: qs, count: 15, exam: false };
  }
  return null;
}

export default function QuizScreen() {
  const { colors } = useTheme();
  const { key } = useLocalSearchParams<{ key: string }>();
  const attempts = useProgressStore((s) => s.quizAttempts);
  const recordQuiz = useProgressStore((s) => s.recordQuiz);
  const [seed, setSeed] = useState(0);

  const wrongIds = useMemo(() => {
    // Questions answered wrongly in the most recent attempts that have not since been answered correctly.
    const latest = new Map<string, boolean>();
    for (const a of attempts) for (const q of a.wrongQuestionIds) latest.set(q, true);
    return [...latest.keys()];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const spec = useMemo(() => resolveSpec(key ?? '', wrongIds), [key, wrongIds]);
  const items: QuizItem[] = useMemo(
    () => (spec ? buildQuiz(spec.questions, { count: spec.count }) : []),
    // re-shuffle on retake
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spec, seed],
  );

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer | undefined>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [reviewing, setReviewing] = useState(false);

  if (!spec || !items.length) {
    return (
      <Screen edges={[]}>
        <RouterStack.Screen options={{ title: 'Assessment' }} />
        <Callout tone="note">No questions available for this assessment yet. Answer some topic quizzes first.</Callout>
      </Screen>
    );
  }

  const item = items[index];
  const qid = item.question.id;
  const answer = answers[qid] ?? (item.question.type === 'ordering' ? { type: 'ordering' as const, order: item.itemOrder! } : undefined);
  const showFeedback = !spec.exam && checked[qid];
  const result = finished ? scoreQuiz(items, withDefaults(items, answers)) : null;

  const finish = () => {
    const r = scoreQuiz(items, withDefaults(items, answers));
    recordQuiz({ kind: spec.kind, refId: spec.refId, percent: r.percent, total: r.total, correct: r.correct, byCompetency: r.byCompetency, wrongQuestionIds: r.wrongQuestionIds });
    setFinished(true);
  };

  const retake = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setAnswers({});
    setChecked({});
    setFinished(false);
    setReviewing(false);
  };

  if (finished && result && !reviewing) {
    const passed = result.percent >= PASS_MARK;
    const weakTopicIds = [...new Set(result.wrongQuestionIds.map(topicForQuestion).filter(Boolean))] as string[];
    return (
      <Screen edges={[]}>
        <RouterStack.Screen options={{ title: spec.title }} />
        <Card style={{ alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxl }}>
          <Award size={40} color={passed ? colors.primary : colors.warning} />
          <Text variant="display">{result.percent}%</Text>
          <Text tone="muted">{result.correct} of {result.total} fully correct</Text>
          <Callout tone={passed ? 'success' : 'warning'}>
            {passed
              ? spec.kind === 'topic' ? 'Passed — this topic is now complete.' : 'Well done — you met the 70% standard.'
              : `Below the ${PASS_MARK}% pass mark. Review the explanations, revisit the topic and retake.`}
          </Callout>
        </Card>
        {weakTopicIds.length ? (
          <Card>
            <Text variant="subheading">Revise these topics</Text>
            <Stack gap={spacing.sm} style={{ marginTop: 8 }}>
              {weakTopicIds.map((tid) => (
                <Button key={tid} variant="secondary" size="sm" label={getTopic(tid)?.title ?? tid} onPress={() => router.push(`/topic/${tid}`)} />
              ))}
            </Stack>
          </Card>
        ) : null}
        <Button label="Review answers" variant="secondary" onPress={() => { setReviewing(true); setIndex(0); }} />
        <Button label="Retake" icon={RotateCcw} onPress={retake} />
        <Button label="Done" variant="ghost" onPress={() => router.back()} />
      </Screen>
    );
  }

  const graded = reviewing || showFeedback ? gradeQuestion(item.question, answer) : undefined;
  const last = index === items.length - 1;

  return (
    <Screen edges={[]}>
      <RouterStack.Screen options={{ title: spec.title }} />
      <View style={{ gap: 6 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Text variant="label" tone="muted">Question {index + 1} of {items.length}</Text>
          <Text variant="label" tone="muted">{reviewing ? 'Review' : spec.exam ? 'Exam mode' : 'Practice mode'}</Text>
        </Row>
        <ProgressBar value={((index + 1) / items.length) * 100} height={6} />
      </View>

      <Card>
        <QuestionView
          key={`${qid}-${seed}`}
          item={item}
          answer={answer}
          graded={graded}
          onChange={(a) => setAnswers((prev) => ({ ...prev, [qid]: a }))}
        />
      </Card>

      <Row>
        {index > 0 ? <Button label="Back" variant="secondary" onPress={() => setIndex((i) => i - 1)} style={{ flex: 1 }} /> : null}
        {reviewing ? (
          <Button label={last ? 'Back to results' : 'Next'} style={{ flex: 1 }} onPress={() => (last ? setReviewing(false) : setIndex((i) => i + 1))} />
        ) : !spec.exam && !checked[qid] ? (
          <Button label="Check answer" style={{ flex: 1 }} disabled={!isAnswered(item, answer)} onPress={() => setChecked((c) => ({ ...c, [qid]: true }))} />
        ) : (
          <Button
            label={last ? 'Finish' : 'Next'}
            style={{ flex: 1 }}
            disabled={spec.exam && !isAnswered(item, answer)}
            onPress={() => (last ? finish() : setIndex((i) => i + 1))}
          />
        )}
      </Row>
    </Screen>
  );
}

/** Ordering questions count their displayed order as the answer even if untouched. */
function withDefaults(items: QuizItem[], answers: Record<string, Answer | undefined>) {
  const out = { ...answers };
  for (const it of items) {
    if (it.question.type === 'ordering' && !out[it.question.id]) out[it.question.id] = { type: 'ordering', order: it.itemOrder! };
  }
  return out;
}
