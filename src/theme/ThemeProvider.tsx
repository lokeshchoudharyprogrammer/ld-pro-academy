import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';
import { darkColors, lightColors, type ColorScheme, type ThemeColors } from './tokens';
import { getBreakpoint, layoutFor, type Layout } from './responsive';
import { useProgressStore } from '@/store/progressStore';

interface ThemeValue {
  scheme: ColorScheme;
  colors: ThemeColors;
  /** Size-class layout values. Changes only when the window crosses a breakpoint. */
  layout: Layout;
}

const ThemeContext = createContext<ThemeValue>({ scheme: 'light', colors: lightColors, layout: layoutFor('compact') });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const pref = useProgressStore((s) => s.settings.theme);
  // Subscribe to window size once, here. Consumers re-render only when the size class changes.
  const { width } = useWindowDimensions();
  const breakpoint = getBreakpoint(width);
  const scheme: ColorScheme = pref === 'system' ? (system === 'dark' ? 'dark' : 'light') : pref;
  const value = useMemo(
    () => ({ scheme, colors: scheme === 'dark' ? darkColors : lightColors, layout: layoutFor(breakpoint) }),
    [scheme, breakpoint],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
/** Size-class layout values (gutters, gaps, scaled type). */
export const useLayout = () => useContext(ThemeContext).layout;
