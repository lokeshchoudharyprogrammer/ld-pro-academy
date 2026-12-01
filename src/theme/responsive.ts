/**
 * Responsive layout primitives.
 *
 * Breakpoints follow the common "window size class" approach (compact phones,
 * medium tablets / large foldables, expanded landscape tablets and desktop web).
 * `getBreakpoint` / `layoutFor` are pure functions so they can be unit tested;
 * `useResponsive` wraps them with React Native's `useWindowDimensions`, which
 * updates on rotation, split-screen and window resizing.
 */
import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { typeScale, type TypeVariant } from './tokens';

export type Breakpoint = 'compact' | 'medium' | 'expanded';

/** Minimum window width (dp) at which each size class starts. */
export const breakpoints = { medium: 600, expanded: 900 } as const;

/** Maximum content widths (dp). Reading text stays near 65–75 characters per line. */
export const contentWidth = { narrow: 680, regular: 840, wide: 1120 } as const;
export type ContentWidth = keyof typeof contentWidth;

export function getBreakpoint(width: number): Breakpoint {
  if (width >= breakpoints.expanded) return 'expanded';
  if (width >= breakpoints.medium) return 'medium';
  return 'compact';
}

type ScaledType = Record<TypeVariant, { fontSize: number; lineHeight: number; fontFamily: string; letterSpacing?: number }>;

/** Headline sizes grow slightly on larger screens; body text stays constant for readability. */
const headlineBoost: Record<Breakpoint, number> = { compact: 1, medium: 1.06, expanded: 1.12 };

function scaleType(bp: Breakpoint): ScaledType {
  const k = headlineBoost[bp];
  const out = {} as ScaledType;
  (Object.keys(typeScale) as TypeVariant[]).forEach((v) => {
    const t = typeScale[v];
    const grow = v === 'display' || v === 'title';
    out[v] = grow
      ? { ...t, fontSize: Math.round(t.fontSize * k), lineHeight: Math.round(t.lineHeight * k) }
      : { ...t };
  });
  return out;
}

export interface Layout {
  breakpoint: Breakpoint;
  isCompact: boolean;
  isMedium: boolean;
  isExpanded: boolean;
  /** Horizontal page padding. */
  gutter: number;
  /** Vertical gap between top-level blocks on a screen. */
  blockGap: number;
  /** Gap inside card grids. */
  gridGap: number;
  type: ScaledType;
}

const layoutCache: Partial<Record<Breakpoint, Layout>> = {};

/** Stable (referentially equal) layout for a breakpoint, so context consumers only re-render when the class changes. */
export function layoutFor(bp: Breakpoint): Layout {
  const cached = layoutCache[bp];
  if (cached) return cached;
  const layout: Layout = {
    breakpoint: bp,
    isCompact: bp === 'compact',
    isMedium: bp === 'medium',
    isExpanded: bp === 'expanded',
    gutter: bp === 'compact' ? 16 : bp === 'medium' ? 24 : 32,
    blockGap: bp === 'compact' ? 16 : 20,
    gridGap: bp === 'compact' ? 12 : 16,
    type: scaleType(bp),
  };
  layoutCache[bp] = layout;
  return layout;
}

export type ColumnSpec = number | Partial<Record<Breakpoint, number>>;

/** Resolve a column spec for a breakpoint, falling back to the next smaller class. */
export function resolveColumns(spec: ColumnSpec, bp: Breakpoint): number {
  if (typeof spec === 'number') return Math.max(1, Math.floor(spec));
  const order: Breakpoint[] = ['expanded', 'medium', 'compact'];
  for (let i = order.indexOf(bp); i < order.length; i++) {
    const v = spec[order[i]];
    if (v) return Math.max(1, Math.floor(v));
  }
  return 1;
}

export interface Responsive extends Layout {
  width: number;
  height: number;
  fontScale: number;
  isLandscape: boolean;
  /** Content width actually available after the maximum width and gutters are applied. */
  contentWidthFor: (size: ContentWidth) => number;
}

/**
 * Live window dimensions plus derived layout values.
 * Use this when you need raw numbers; prefer `useLayout()` (from ThemeProvider)
 * when only the size class matters, since it re-renders far less often.
 */
export function useResponsive(): Responsive {
  const { width, height, fontScale } = useWindowDimensions();
  return useMemo(() => {
    const layout = layoutFor(getBreakpoint(width));
    return {
      ...layout,
      width,
      height,
      fontScale,
      isLandscape: width > height,
      contentWidthFor: (size: ContentWidth) => Math.min(width, contentWidth[size]) - layout.gutter * 2,
    };
  }, [width, height, fontScale]);
}
