import { breakpoints, contentWidth, getBreakpoint, layoutFor, resolveColumns } from '@/theme/responsive';
import { lightColors, darkColors } from '@/theme/tokens';

describe('breakpoints', () => {
  it('classifies window widths into size classes at the documented thresholds', () => {
    expect(getBreakpoint(320)).toBe('compact');
    expect(getBreakpoint(390)).toBe('compact');
    expect(getBreakpoint(breakpoints.medium - 1)).toBe('compact');
    expect(getBreakpoint(breakpoints.medium)).toBe('medium');
    expect(getBreakpoint(820)).toBe('medium');
    expect(getBreakpoint(breakpoints.expanded - 1)).toBe('medium');
    expect(getBreakpoint(breakpoints.expanded)).toBe('expanded');
    expect(getBreakpoint(1920)).toBe('expanded');
  });

  it('returns a referentially stable layout per size class (so context consumers do not re-render needlessly)', () => {
    expect(layoutFor('compact')).toBe(layoutFor('compact'));
    expect(layoutFor('compact')).not.toBe(layoutFor('expanded'));
  });

  it('grows gutters and headline type with the size class but keeps body text constant', () => {
    const c = layoutFor('compact');
    const m = layoutFor('medium');
    const e = layoutFor('expanded');
    expect(c.gutter).toBeLessThan(m.gutter);
    expect(m.gutter).toBeLessThan(e.gutter);
    expect(e.type.display.fontSize).toBeGreaterThan(c.type.display.fontSize);
    expect(e.type.title.fontSize).toBeGreaterThan(c.type.title.fontSize);
    expect(e.type.body.fontSize).toBe(c.type.body.fontSize);
    expect(e.type.bodySmall.fontSize).toBe(c.type.bodySmall.fontSize);
    expect(c.isCompact && m.isMedium && e.isExpanded).toBe(true);
  });
});

describe('column resolution', () => {
  it('accepts a fixed number', () => {
    expect(resolveColumns(3, 'compact')).toBe(3);
    expect(resolveColumns(0, 'compact')).toBe(1);
  });

  it('uses the value for the current size class', () => {
    const spec = { compact: 1, medium: 2, expanded: 3 };
    expect(resolveColumns(spec, 'compact')).toBe(1);
    expect(resolveColumns(spec, 'medium')).toBe(2);
    expect(resolveColumns(spec, 'expanded')).toBe(3);
  });

  it('falls back to the next smaller size class when a class is omitted', () => {
    expect(resolveColumns({ compact: 1, medium: 2 }, 'expanded')).toBe(2);
    expect(resolveColumns({ compact: 2 }, 'expanded')).toBe(2);
    expect(resolveColumns({}, 'expanded')).toBe(1);
  });
});

describe('layout constants', () => {
  it('keeps reading width narrower than dashboard width', () => {
    expect(contentWidth.narrow).toBeLessThan(contentWidth.regular);
    expect(contentWidth.regular).toBeLessThan(contentWidth.wide);
  });
});

describe('theme tokens', () => {
  it('defines every colour token in both light and dark schemes', () => {
    expect(Object.keys(darkColors).sort()).toEqual(Object.keys(lightColors).sort());
    for (const v of Object.values({ ...lightColors, ...darkColors })) expect(typeof v).toBe('string');
  });
});
