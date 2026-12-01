/**
 * Design-system primitives. Every screen is composed from these so the
 * Academy, simulators, labs, assessments and analytics look like one product.
 *
 * Style: flat, hairline-bordered surfaces, restrained radii, tight headline
 * type and generous whitespace. Layout adapts to the window size class via the
 * layout values on the theme (see `theme/responsive.ts`).
 */
import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text as RNText,
  TextInput,
  View,
  type PressableProps,
  type ScrollViewProps,
  type StyleProp,
  type TextInputProps,
  type TextProps as RNTextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets, type Edge } from 'react-native-safe-area-context';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { contentWidth, resolveColumns, type ColumnSpec, type ContentWidth } from '@/theme/responsive';
import { fonts, radius, spacing, type ThemeColors, type TypeVariant } from '@/theme/tokens';

/** `hovered` exists on web only; it is not part of the native Pressable state type. */
type PressState = { pressed: boolean; hovered?: boolean };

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
  const { colors, layout } = useTheme();
  return (
    <RNText
      maxFontSizeMultiplier={1.6}
      style={[
        layout.type[variant],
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

/**
 * Page container. Centres content with a maximum width so text never runs
 * edge-to-edge on tablets and desktop, applies responsive gutters and respects
 * safe-area insets (including left/right in landscape).
 *
 * `width`: 'narrow' (reading, default), 'regular', or 'wide' (dashboards with grids).
 * Screens that include the top edge are tab roots (the tab bar owns the bottom
 * inset); stack screens (edges = []) get the bottom inset as extra padding.
 */
export function Screen({
  children,
  scroll = true,
  edges = ['top'],
  alt = true,
  width = 'narrow',
  contentStyle,
  ...rest
}: {
  children: React.ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  alt?: boolean;
  width?: ContentWidth;
  contentStyle?: StyleProp<ViewStyle>;
} & ScrollViewProps) {
  const { colors, layout } = useTheme();
  const insets = useSafeAreaInsets();
  const bg = alt ? colors.backgroundAlt : colors.background;
  const safeEdges = Array.from(new Set<Edge>([...edges, 'left', 'right']));
  const isTabRoot = edges.includes('top');
  const inner: ViewStyle = {
    width: '100%',
    maxWidth: contentWidth[width],
    alignSelf: 'center',
    paddingHorizontal: layout.gutter,
    paddingTop: layout.blockGap,
    paddingBottom: spacing.huge + (isTabRoot ? 0 : insets.bottom),
    gap: layout.blockGap,
  };
  return (
    <SafeAreaView edges={safeEdges} style={{ flex: 1, backgroundColor: bg }}>
      {scroll ? (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" {...rest}>
          <View style={[inner, contentStyle]}>{children}</View>
        </ScrollView>
      ) : (
        <View style={[{ flex: 1, width: '100%', maxWidth: contentWidth[width], alignSelf: 'center' }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

/* ---------------- Page header & sections ---------------- */

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  variant = 'title',
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  variant?: 'title' | 'display';
}) {
  return (
    <View style={{ gap: spacing.xs, paddingTop: spacing.xs }}>
      {eyebrow ? (
        <Text variant="caption" tone="primary">
          {eyebrow.toUpperCase()}
        </Text>
      ) : null}
      <Text variant={variant} accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? (
        <Text tone="muted" style={{ maxWidth: 640 }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

/* ---------------- Grid ---------------- */

/**
 * Responsive card grid. `columns` is a number or a per-breakpoint map, e.g.
 * `{ compact: 1, medium: 2, expanded: 3 }`. Uses percentage widths plus
 * symmetric item padding, so it needs no measuring and never flashes.
 * Direct children grow to fill the row height so cards line up.
 */
export function Grid({
  children,
  columns = { compact: 1, medium: 2, expanded: 2 },
  gap,
  style,
}: {
  children: React.ReactNode;
  columns?: ColumnSpec;
  gap?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { layout } = useTheme();
  const cols = resolveColumns(columns, layout.breakpoint);
  const g = gap ?? layout.gridGap;
  const items = React.Children.toArray(children).filter(Boolean);
  if (!items.length) return null;
  return (
    <View style={[{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -g / 2, marginVertical: -g / 2 }, style]}>
      {items.map((child, i) => (
        <View key={(React.isValidElement(child) && child.key) || i} style={{ width: `${100 / cols}%`, padding: g / 2 }}>
          {cols > 1 && React.isValidElement<{ style?: StyleProp<ViewStyle> }>(child)
            ? React.cloneElement(child, { style: [child.props.style, { flexGrow: 1 }] })
            : child}
        </View>
      ))}
    </View>
  );
}

/** A titled group of content: header row plus its children with consistent spacing. */
export function Section({
  title,
  action,
  onAction,
  children,
  style,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ gap: spacing.lg }, style]}>
      <SectionHeader title={title} action={action} onAction={onAction} />
      {children}
    </View>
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
  const { colors, layout } = useTheme();
  const base: ViewStyle = {
    backgroundColor: tone === 'soft' ? colors.primaryTint : colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: tone === 'soft' ? colors.primaryBorder : colors.border,
    padding: padded ? (layout.isCompact ? spacing.lg : spacing.xl) : 0,
  };
  if (!onPress) return <View style={[base, style]}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={(state) => {
        const { pressed, hovered } = state as PressState;
        return [
          base,
          hovered && { borderColor: colors.borderStrong },
          pressed && { backgroundColor: tone === 'soft' ? colors.primarySoft : colors.surfaceHover },
          style,
        ];
      }}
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
    primary: { bg: colors.primary, hover: colors.primaryDark, fg: colors.onPrimary, border: colors.primary },
    secondary: { bg: colors.card, hover: colors.surfaceHover, fg: colors.text, border: colors.border },
    ghost: { bg: 'transparent', hover: colors.surfaceHover, fg: colors.primary, border: 'transparent' },
    danger: { bg: colors.dangerSoft, hover: colors.dangerSoft, fg: colors.danger, border: 'transparent' },
  }[variant];
  const small = size === 'sm';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label || undefined}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={(state) => {
        const { pressed, hovered } = state as PressState;
        return [
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: label ? spacing.sm : 0,
            backgroundColor: hovered || pressed ? palette.hover : palette.bg,
            borderColor: variant === 'secondary' && hovered ? colors.borderStrong : palette.border,
            borderWidth: 1,
            borderRadius: radius.sm,
            paddingHorizontal: label ? (small ? spacing.md : spacing.lg) : spacing.sm,
            minHeight: small ? 36 : 44,
            minWidth: small ? 36 : 44,
            opacity: disabled ? 0.45 : pressed ? 0.9 : 1,
            alignSelf: full ? 'stretch' : 'auto',
          } satisfies ViewStyle,
          style,
        ];
      }}
    >
      {Icon ? <Icon size={small ? 16 : 18} color={palette.fg} strokeWidth={2} /> : null}
      {label ? (
        <Text variant={small ? 'label' : 'subheading'} style={{ color: palette.fg, fontSize: small ? 13 : 14 }}>
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}

/* ---------------- Progress ---------------- */

export function ProgressBar({ value, height = 6, tone = 'primary' }: { value: number; height?: number; tone?: 'primary' | 'warning' | 'danger' }) {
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
        paddingVertical: 3,
        borderWidth: 1,
        borderColor: selected ? colors.primary : 'transparent',
        alignSelf: 'flex-start',
      }}
    >
      {Icon ? <Icon size={12} color={fg} strokeWidth={2.2} /> : null}
      <Text variant="caption" style={{ color: fg, letterSpacing: 0.2 }}>
        {label}
      </Text>
    </View>
  );
  if (!onPress) return content;
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} hitSlop={8}>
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
        borderRadius: size >= 40 ? radius.md : radius.sm,
        backgroundColor: map[0],
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon size={Math.round(size * 0.5)} color={map[1]} strokeWidth={2} />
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
    <Row style={{ justifyContent: 'space-between', marginTop: spacing.xs, marginBottom: -spacing.xs }}>
      <Text variant="heading" accessibilityRole="header" style={{ flexShrink: 1 }}>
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
  return <View style={{ height: 1, backgroundColor: colors.border }} />;
}

export function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card>
      <Text variant="caption" tone="muted">
        {label.toUpperCase()}
      </Text>
      <Text variant="title" style={{ marginTop: spacing.xs }}>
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

/* ---------------- Segmented control ---------------- */

export function SegmentedControl<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      style={{ flexDirection: 'row', backgroundColor: colors.track, borderRadius: radius.md, padding: 3, gap: 2 }}
    >
      {options.map((o) => {
        const active = o === value;
        return (
          <Pressable
            key={o}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o)}
            style={(state) => ({
              flex: 1,
              minHeight: 36,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: radius.sm,
              backgroundColor: active ? colors.card : (state as PressState).hovered ? colors.surfaceHover : 'transparent',
              borderWidth: 1,
              borderColor: active ? colors.border : 'transparent',
            })}
          >
            <Text variant="label" tone={active ? 'default' : 'muted'} weight={active ? 'semibold' : 'medium'} numberOfLines={1}>
              {o}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------------- Callout ---------------- */

export function Callout({ tone = 'note', title, children }: { tone?: 'tip' | 'warning' | 'framework' | 'note' | 'danger' | 'success'; title?: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  const map = {
    tip: [colors.primaryTint, colors.primary],
    success: [colors.primaryTint, colors.primary],
    framework: [colors.infoSoft, colors.info],
    note: [colors.backgroundAlt, colors.textMuted],
    warning: [colors.warningSoft, colors.warning],
    danger: [colors.dangerSoft, colors.danger],
  }[tone];
  return (
    <View
      style={{
        backgroundColor: map[0],
        borderRadius: radius.md,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: `${map[1]}33`,
        borderLeftWidth: 3,
        borderLeftColor: map[1],
        gap: spacing.xs,
      }}
    >
      {title ? (
        <Text variant="caption" style={{ color: map[1] }}>
          {title}
        </Text>
      ) : null}
      {typeof children === 'string' ? <Text variant="bodySmall">{children}</Text> : children}
    </View>
  );
}

/* ---------------- Table ---------------- */

const MIN_COLUMN_WIDTH = 120;

/** Table that scrolls horizontally instead of squashing columns when the container is narrow. */
export function DataTable({ rows }: { rows: string[][] }) {
  const { colors } = useTheme();
  const [containerWidth, setContainerWidth] = useState(0);
  if (!rows.length) return null;
  const [head, ...body] = rows;
  const minWidth = head.length * MIN_COLUMN_WIDTH;
  const scrolls = containerWidth > 0 && minWidth > containerWidth;
  const cell: TextStyle = { flex: 1, paddingVertical: 10, paddingHorizontal: 12 };
  const table = (
    <View style={scrolls ? { minWidth } : undefined}>
      <View style={{ flexDirection: 'row', backgroundColor: colors.backgroundAlt }}>
        {head.map((h, i) => (
          <Text key={i} variant="label" tone="muted" weight="semibold" style={cell}>
            {h}
          </Text>
        ))}
      </View>
      {body.map((r, ri) => (
        <View key={ri} style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.card }}>
          {r.map((c, ci) => (
            <Text key={ci} variant="bodySmall" weight={ci === 0 ? 'medium' : 'regular'} style={cell}>
              {c}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
  return (
    <View
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
      style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, overflow: 'hidden' }}
    >
      {scrolls ? (
        <ScrollView horizontal showsHorizontalScrollIndicator>
          {table}
        </ScrollView>
      ) : (
        table
      )}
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
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary, marginTop: 8.5 }} />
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
  const bg = state === 'correct' ? colors.successSoft : state === 'incorrect' ? colors.dangerSoft : selected ? colors.primaryTint : colors.card;
  const m = marker ?? 'radio';
  return (
    <Pressable
      accessibilityRole={m === 'check' ? 'checkbox' : 'radio'}
      accessibilityState={{ selected, checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={(st) => {
        const { pressed, hovered } = st as PressState;
        return {
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: spacing.md,
          padding: spacing.md + 2,
          borderRadius: radius.md,
          borderWidth: 1,
          borderColor: hovered && state === 'idle' && !selected && !disabled ? colors.borderStrong : border,
          backgroundColor: pressed || (hovered && state === 'idle' && !selected && !disabled) ? (selected ? colors.primarySoft : colors.surfaceHover) : bg,
        };
      }}
    >
      {m !== 'none' ? (
        <View
          style={{
            width: 20,
            height: 20,
            marginTop: 1.5,
            borderRadius: m === 'radio' ? 10 : 6,
            borderWidth: 1.5,
            borderColor: selected ? colors.primary : colors.borderStrong,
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

/* ---------------- Inputs ---------------- */

/** Single-line text input with a visible focus ring. */
export function Input({ style, onFocus, onBlur, ...rest }: TextInputProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      placeholderTextColor={colors.textMuted}
      {...rest}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      style={[
        {
          minHeight: 44,
          borderWidth: 1,
          borderColor: focused ? colors.primary : colors.border,
          borderRadius: radius.sm,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          backgroundColor: colors.card,
          color: colors.text,
          fontFamily: fonts.regular,
          fontSize: 15,
        },
        style,
      ]}
    />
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
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      accessibilityLabel={label ?? placeholder}
      multiline
      value={value}
      onChangeText={onChangeText}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      textAlignVertical="top"
      style={{
        minHeight,
        borderWidth: 1,
        borderColor: focused ? colors.primary : colors.border,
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
