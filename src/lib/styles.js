/**
 * Returns a consistent set of style values based on dark/light mode.
 * Use these in inline styles across all pages.
 */
export function getStyles(isDark) {
  return {
    // Backgrounds
    pageBg:    isDark ? '#0D0D14' : '#F5F7FA',
    surfaceBg: isDark ? '#111118' : '#FFFFFF',
    cardBg:    isDark ? '#16161F' : '#FFFFFF',
    elevated:  isDark ? '#1E1E2A' : '#F0F4FF',
    inputBg:   isDark ? '#1E1E2A' : '#FFFFFF',
    modalBg:   isDark ? '#1A1A24' : '#FFFFFF',

    // Borders
    border:       isDark ? '#2A2A3C' : '#E5E7EB',
    borderSubtle: isDark ? '#222230' : '#F3F4F6',

    // Text
    textPrimary:   isDark ? '#F0F0FF' : '#111827',
    textSecondary: isDark ? '#8A8AA8' : '#6B7280',
    textMuted:     isDark ? '#55556A' : '#9CA3AF',

    // Table rows
    rowEven: isDark ? '#16161F' : '#FFFFFF',
    rowOdd:  isDark ? '#1A1A24' : '#F9FAFB',
    rowHover: 'rgba(59,127,235,0.05)',

    // Table header
    tableHeaderBg:   isDark ? '#1E1E2A' : '#F9FAFB',
    tableHeaderText: isDark ? '#8A8AA8' : '#6B7280',
  }
}

/** Shared input style */
export function inputStyle(isDark) {
  const s = getStyles(isDark)
  return {
    width: '100%',
    padding: '10px 14px',
    background: s.inputBg,
    border: `1px solid ${s.border}`,
    borderRadius: 8,
    color: s.textPrimary,
    fontSize: 14,
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
  }
}

/** Shared card style */
export function cardStyle(isDark, extra = {}) {
  const s = getStyles(isDark)
  return {
    background: s.cardBg,
    border: `1px solid ${s.border}`,
    borderRadius: 12,
    ...extra,
  }
}

/** Accent card with left border */
export function accentCardStyle(isDark, color, extra = {}) {
  return {
    ...cardStyle(isDark),
    borderLeft: `3px solid ${color}`,
    ...extra,
  }
}
