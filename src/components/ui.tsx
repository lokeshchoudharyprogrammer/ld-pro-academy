/**
 * Design-system primitives. Every screen is composed from these so the
 * Academy, simulators, labs, assessments and analytics look like one product.
 */
import React, { useEffect } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text as RNText,
  TextInput,
  View,
  type PressableProps,
  type ScrollViewProps,
  type StyleProp,
  type TextProps as RNTextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { fonts, radius, spacing, typeScale, type ThemeColors, type TypeVariant } from '@/theme/tokens';

/* ---------------- Text ---------------- */

type Tone = 'default' | 'muted' | 'primary' | 'danger' | 'warning' | 'inverse' | 'info';

export interface TextProps extends RNTextProps {
  variant?: TypeVariant;
  tone?: Tone;
  weight?: keyof typeof fonts;
  center?: boolean;
}

const toneColor = (c: ThemeColors, tone: Tone) =>
  ({
    default: c.text,
    muted: c.textMuted,
    primary: c.primary,
    danger: c.danger,
    warning: c.warning,
    inverse: c.onPrimary,
    info: c.info,
  })[tone];

export function Text({ variant = 'body', tone = 'default', weight, center, style, ...rest }: TextProps) {
  const { colors } = useTheme();
  return (
    <RNText
      maxFontSizeMultiplier={1.6}
      style={[
        typeScale[variant],
        { color: toneColor(colors, tone) },
        weight && { fontFamily: fonts[weight] },
        center && { textAlign: 'center' },
        style,
      ]}
      {...rest}
    />
  );
}

/* ---------------- Screen ---------------- */

export function Screen({
  children,
  scroll = true,
  edges = ['top'],
  alt = true,
  contentStyle,
  ...rest
}: {
  children: React.ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  alt?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
} & ScrollViewProps) {
  const { colors } = useTheme();
  const bg = alt ? colors.backgroundAlt : colors.background;
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: bg }}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[{ padding: spacing.lg, paddingBottom: spacing.xxxl * 2, gap: spacing.lg }, contentStyle]}
          keyboardShouldPersistTaps="handled"
          {...rest}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

/* ---------------- Card ---------------- */

export function Card({
  children,
  onPress,
  style,
  padded = true,
  tone = 'default',
  accessibilityLabel,
}: {
  children: React.ReactNode;
  onPress?: PressableProps['onPress'];
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  tone?: 'default' | 'soft' | 'outline';
  accessibilityLabel?: string;
}) {
  const { colors, scheme } = useTheme();
  const base: ViewStyle = {
    backgroundColor: tone === 'soft' ? colors.primarySoft : colors.card,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: tone === 'soft' ? 'transparent' : colors.border,
    padding: padded ? spacing.lg : 0,
    ...(scheme === 'light' && tone !== 'outline'
      ? {
          shadowColor: '#0F172A',
          shadowOpacity: 0.04,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 2 },
          elevation: 1,
        }
      : null),
  };
  if (!onPress) return <View style={[base, style]}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [base, pressed && { opacity: 0.85, transform: [{ scale: 0.995 }] }, style]}
    >
      {children}
    </Pressable>
  );
}

/* ---------------- Button ---------------- */

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon: Icon,
  disabled,
  size = 'md',
  style,
  full,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  icon?: LucideIcon;
  disabled?: boolean;
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
  full?: boolean;
}) {
  const { colors } = useTheme();
  const palette = {
    primary: { bg: colors.primary, fg: colors.onPrimary, border: colors.primary },
    secondary: { bg: colors.card, fg: colors.primary, border: colors.border },
    ghost: { bg: 'transparent', fg: colors.primary, border: 'transparent' },
    danger: { bg: colors.dangerSoft, fg: colors.danger, border: 'transparent' },
  }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing.sm,
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: 1,
          borderRadius: radius.sm,
          paddingHorizontal: size === 'sm' ? spacing.md : spacing.lg,
          minHeight: size === 'sm' ? 36 : 48,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
          alignSelf: full ? 'stretch' : 'auto',
        },
        style,
      ]}
    >
      {Icon ? <Icon size={size === 'sm' ? 16 : 18} color={palette.fg} strokeWidth={2} /> : null}
      <Text variant={size === 'sm' ? 'label' : 'subheading'} style={{ color: palette.fg }}>
        {label}
      </Text>
    </Pressable>
  );
}

/* ---------------- Progress ---------------- */

export function ProgressBar({ value, height = 8, tone = 'primary' }: { value: number; height?: number; tone?: 'primary' | 'warning' | 'danger' }) {
  const { colors } = useTheme();
  const w = useSharedValue(0);
  useEffect(() => {
    w.value = withTiming(Math.max(0, Math.min(100, value)), { duration: 600, easing: Easing.out(Easing.cubic) });
  }, [value, w]);
  const style = useAnimatedStyle(() => ({ width: `${w.value}%` }));
  const fill = tone === 'primary' ? colors.primary : tone === 'warning' ? colors.warning : colors.danger;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value) }}
      style={{ height, borderRadius: height, backgroundColor: colors.track, overflow: 'hidden' }}
    >
      <Animated.View style={[{ height, borderRadius: height, backgroundColor: fill }, style]} />
    </View>
  );
}

/* ---------------- Chip / Badge ---------------- */

export function Chip({
  label,
  tone = 'neutral',
  icon: Icon,
  selected,
  onPress,
}: {
  label: string;
  tone?: 'neutral' | 'primary' | 'warning' | 'danger' | 'info';
  icon?: LucideIcon;
  selected?: boolean;
  onPress?: () => void;
}) {
  const { colors, scheme } = useTheme();
  const map = {
    neutral: { bg: colors.track, fg: colors.textMuted },
    primary: { bg: colors.primarySoft, fg: scheme === 'dark' ? colors.primary : colors.primaryDark },
    warning: { bg: colors.warningSoft, fg: colors.warning },
    danger: { bg: colors.dangerSoft, fg: colors.danger },
    info: { bg: colors.infoSoft, fg: colors.info },
  }[selected ? 'primary' : tone];
  const fg = map.fg;
  const content = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: map.bg,
        borderRadius: radius.pill,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderWidth: selected ? 1 : 0,
        borderColor: colors.primary,
        alignSelf: 'flex-start',
      }}
    >
      {Icon ? <Icon size={12} color={fg} strokeWidth={2.2} /> : null}
      <Text variant="caption" style={{ color: fg }}>
        {label}
      </Text>
    </View>
  );
  if (!onPress) return content;
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} hitSlop={6}>
      {content}
    </Pressable>
  );
}

export function difficultyTone(d: string): 'primary' | 'info' | 'warning' | 'danger' {
  return d === 'beginner' ? 'primary' : d === 'intermediate' ? 'info' : d === 'advanced' ? 'warning' : 'danger';
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------------- Icon badge ---------------- */

export function IconBadge({ icon: Icon, size = 40, tone = 'primary' }: { icon: LucideIcon; size?: number; tone?: 'primary' | 'neutral' | 'warning' | 'info' | 'danger' }) {
  const { colors } = useTheme();
  const map = {
    primary: [colors.primarySoft, colors.primary],
    neutral: [colors.track, colors.textMuted],
    warning: [colors.warningSoft, colors.warning],
    info: [colors.infoSoft, colors.info],
    danger: [colors.dangerSoft, colors.danger],
  }[tone];
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius.sm,
        backgroundColor: map[0],
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon size={size * 0.5} color={map[1]} strokeWidth={2} />
    </View>
  );
}

/* ---------------- Layout helpers ---------------- */

export function Row({ children, gap = spacing.md, style, align = 'center' }: { children: React.ReactNode; gap?: number; style?: StyleProp<ViewStyle>; align?: ViewStyle['alignItems'] }) {
  return <View style={[{ flexDirection: 'row', alignItems: align, gap }, style]}>{children}</View>;
}

export function Stack({ children, gap = spacing.md, style }: { children: React.ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ gap }, style]}>{children}</View>;
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <Row style={{ justifyContent: 'space-between', marginTop: spacing.xs }}>
      <Text variant="heading" accessibilityRole="header">
        {title}
      </Text>
      {action ? (
        <Pressable accessibilityRole="button" onPress={onAction} hitSlop={8}>
          <Text variant="label" tone="primary">
            {action}
          </Text>
        </Pressable>
      ) : null}
    </Row>
  );
}

export function Divider() {
  const { colors } = useTheme();
  return <View style={{ height: StyleSheet.hairlineWidth * 2, backgroundColor: colors.border }} />;
}

export function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card style={{ flex: 1, minWidth: 140 }}>
      <Text variant="caption" tone="muted">
        {label.toUpperCase()}
      </Text>
      <Text variant="title" style={{ marginTop: 4 }}>
        {value}
      </Text>
      {hint ? (
        <Text variant="bodySmall" tone="muted">
          {hint}
        </Text>
      ) : null}
    </Card>
  );
}

/* ---------------- Callout ---------------- */

export function Callout({ tone = 'note', title, children }: { tone?: 'tip' | 'warning' | 'framework' | 'note' | 'danger' | 'success'; title?: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  const map = {
    tip: [colors.primarySoft, colors.primary],
    success: [colors.primarySoft, colors.primary],
    framework: [colors.infoSoft, colors.info],
    note: [colors.track, colors.textMuted],
    warning: [colors.warningSoft, colors.warning],
    danger: [colors.dangerSoft, colors.danger],
  }[tone];
  return (
    <View style={{ backgroundColor: map[0], borderRadius: radius.sm, padding: spacing.md, borderLeftWidth: 3, borderLeftColor: map[1], gap: 4 }}>
      {title ? (
        <Text variant="label" style={{ color: map[1] }}>
          {title}
        </Text>
      ) : null}
      {typeof children === 'string' ? <Text variant="bodySmall">{children}</Text> : children}
    </View>
  );
}

/* ---------------- Table ---------------- */

export function DataTable({ rows }: { rows: string[][] }) {
  const { colors } = useTheme();
  if (!rows.length) return null;
  const [head, ...body] = rows;
  const cell: TextStyle = { flex: 1, paddingVertical: 8, paddingHorizontal: 8 };
  return (
    <View style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', backgroundColor: colors.primarySoft }}>
        {head.map((h, i) => (
          <Text key={i} variant="label" style={[cell, { color: colors.text }]}>
            {h}
          </Text>
        ))}
      </View>
      {body.map((r, ri) => (
        <View
          key={ri}
          style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: ri % 2 ? colors.backgroundAlt : colors.card }}
        >
          {r.map((c, ci) => (
            <Text key={ci} variant="bodySmall" style={cell}>
              {c}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

export function Bullets({ items, numbered }: { items: string[]; numbered?: boolean }) {
  const { colors } = useTheme();
  return (
    <Stack gap={spacing.sm}>
      {items.map((b, i) => (
        <Row key={i} align="flex-start" gap={spacing.sm}>
          {numbered ? (
            <Text variant="label" tone="primary" style={{ width: 20, marginTop: 3 }}>
              {i + 1}.
            </Text>
          ) : (
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary, marginTop: 9 }} />
          )}
          <Text style={{ flex: 1 }}>{b}</Text>
        </Row>
      ))}
    </Stack>
  );
}

export function EmptyState({ icon, title, body, action }: { icon: LucideIcon; title: string; body: string; action?: React.ReactNode }) {
  return (
    <Card style={{ alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxl }}>
      <IconBadge icon={icon} size={48} tone="neutral" />
      <Text variant="subheading" center>
        {title}
      </Text>
      <Text variant="bodySmall" tone="muted" center>
        {body}
      </Text>
      {action}
    </Card>
  );
}

/** Choice row used by quizzes, simulators and conversations. */
export function OptionRow({
  label,
  selected,
  state = 'idle',
  onPress,
  disabled,
  marker,
  sublabel,
}: {
  label: string;
  selected?: boolean;
  state?: 'idle' | 'correct' | 'incorrect' | 'missed';
  onPress?: () => void;
  disabled?: boolean;
  marker?: 'radio' | 'check' | 'none';
  sublabel?: string;
}) {
  const { colors } = useTheme();
  const border =
    state === 'correct' ? colors.success : state === 'incorrect' ? colors.danger : state === 'missed' ? colors.warning : selected ? colors.primary : colors.border;
  const bg = state === 'correct' ? colors.successSoft : state === 'incorrect' ? colors.dangerSoft : selected ? colors.primarySoft : colors.card;
  const m = marker ?? 'radio';
  return (
    <Pressable
      accessibilityRole={m === 'check' ? 'checkbox' : 'radio'}
      accessibilityState={{ selected, checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.md,
        padding: spacing.md,
        borderRadius: radius.sm,
        borderWidth: 1.5,
        borderColor: border,
        backgroundColor: bg,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      {m !== 'none' ? (
        <View
          style={{
            width: 20,
            height: 20,
            marginTop: 2,
            borderRadius: m === 'radio' ? 10 : 6,
            borderWidth: 2,
            borderColor: selected ? colors.primary : colors.border,
            backgroundColor: selected ? colors.primary : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {selected ? <View style={{ width: 8, height: 8, borderRadius: m === 'radio' ? 4 : 2, backgroundColor: colors.onPrimary }} /> : null}
        </View>
      ) : null}
      <View style={{ flex: 1, gap: 2 }}>
        <Text>{label}</Text>
        {sublabel ? (
          <Text variant="bodySmall" tone="muted">
            {sublabel}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

export function TextArea({
  value,
  onChangeText,
  placeholder,
  minHeight = 120,
  label,
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  minHeight?: number;
  label?: string;
}) {
  const { colors } = useTheme();
  return (
    <TextInput
      accessibilityLabel={label ?? placeholder}
      multiline
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      textAlignVertical="top"
      style={{
        minHeight,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.sm,
        padding: spacing.md,
        backgroundColor: colors.card,
        color: colors.text,
        fontFamily: fonts.regular,
        fontSize: 15,
        lineHeight: 22,
      }}
    />
  );
}
