/**
 * Design tokens for L&D Pro Academy.
 * Green-and-white corporate palette. Every screen reads colours, spacing,
 * radii and type from here so the whole app stays visually consistent.
 */

export const palette = {
  green600: '#15803D', // primary
  green700: '#166534', // dark green
  green100: '#DCFCE7', // light green
  green50: '#F0FDF4',
  white: '#FFFFFF',
  grey50: '#FAFAFA',
  grey100: '#F3F4F6',
  grey200: '#E8EAED',
  grey400: '#9CA3AF',
  grey500: '#6B7280',
  grey700: '#374151',
  grey800: '#1F2937',
  grey900: '#111827',
  charcoal: '#16191D',
  charcoal2: '#1E2227',
  charcoal3: '#2A2F36',
  amber600: '#B45309',
  amber100: '#FEF3C7',
  red600: '#B91C1C',
  red100: '#FEE2E2',
  blue600: '#1D4ED8',
  blue100: '#DBEAFE',
};

export type ColorScheme = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primarySoft: string;
  /** Very light green for large surfaces (soft cards); primarySoft is for small badges and chips. */
  primaryTint: string;
  /** Hairline border for tinted surfaces. */
  primaryBorder: string;
  /** Pressed / hover surface for interactive cards. */
  surfaceHover: string;
  onPrimary: string;
  background: string;
  backgroundAlt: string;
  card: string;
  text: string;
  textMuted: string;
  border: string;
  /** Border for hover / focus emphasis. */
  borderStrong: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
  track: string;
}

export const lightColors: ThemeColors = {
  primary: palette.green600,
  primaryDark: palette.green700,
  primarySoft: palette.green100,
  primaryTint: palette.green50,
  primaryBorder: '#BBF7D0',
  surfaceHover: palette.grey50,
  onPrimary: palette.white,
  background: palette.white,
  backgroundAlt: palette.grey50,
  card: palette.white,
  text: palette.grey800,
  textMuted: palette.grey500,
  border: palette.grey200,
  borderStrong: '#CBD0D6',
  success: palette.green600,
  successSoft: palette.green100,
  warning: palette.amber600,
  warningSoft: palette.amber100,
  danger: palette.red600,
  dangerSoft: palette.red100,
  info: palette.blue600,
  infoSoft: palette.blue100,
  track: palette.grey100,
};

/** Dark theme: charcoal surfaces, the same restrained green — no neon. */
export const darkColors: ThemeColors = {
  primary: '#22A04F',
  primaryDark: '#15803D',
  primarySoft: '#1B3A26',
  primaryTint: '#16241B',
  primaryBorder: '#24472F',
  surfaceHover: '#252A31',
  onPrimary: palette.white,
  background: palette.charcoal,
  backgroundAlt: '#121417',
  card: palette.charcoal2,
  text: '#E5E7EB',
  textMuted: palette.grey400,
  border: palette.charcoal3,
  borderStrong: '#434B55',
  success: '#22A04F',
  successSoft: '#1B3A26',
  warning: '#D97706',
  warningSoft: '#3A2C12',
  danger: '#EF4444',
  dangerSoft: '#3B1A1A',
  info: '#60A5FA',
  infoSoft: '#172A46',
  track: palette.charcoal3,
};

export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32, huge: 48 } as const;

export const radius = { sm: 8, md: 10, lg: 12, xl: 16, pill: 999 } as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const typeScale = {
  display: { fontSize: 28, lineHeight: 34, fontFamily: fonts.bold, letterSpacing: -0.6 },
  title: { fontSize: 22, lineHeight: 28, fontFamily: fonts.bold, letterSpacing: -0.4 },
  heading: { fontSize: 17, lineHeight: 24, fontFamily: fonts.semibold, letterSpacing: -0.2 },
  subheading: { fontSize: 15, lineHeight: 21, fontFamily: fonts.semibold, letterSpacing: -0.1 },
  body: { fontSize: 15, lineHeight: 23, fontFamily: fonts.regular },
  bodySmall: { fontSize: 13, lineHeight: 19, fontFamily: fonts.regular },
  label: { fontSize: 12, lineHeight: 16, fontFamily: fonts.medium, letterSpacing: 0.1 },
  caption: { fontSize: 11, lineHeight: 14, fontFamily: fonts.medium, letterSpacing: 0.4 },
} as const;

export type TypeVariant = keyof typeof typeScale;
