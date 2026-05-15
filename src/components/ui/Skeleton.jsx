export function Skeleton({ width, height = 16, borderRadius = 6, style = {} }) {
  return (
    <div
      style={{
        width: width || '100%',
        height,
        borderRadius,
        background: 'linear-gradient(90deg, #1E1E2A 25%, #2A2A3C 50%, #1E1E2A 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        ...style,
      }}
    />
  )
}

export function SkeletonCard({ isDark = true }) {
  const bg = isDark ? '#16161F' : '#FFFFFF'
  const border = isDark ? '#2A2A3C' : '#E5E7EB'
  return (
    <div style={{
      background: bg, border: `1px solid ${border}`,
      borderRadius: 12, padding: 20,
      display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      <Skeleton height={12} width="40%" />
      <Skeleton height={32} width="30%" />
      <Skeleton height={10} width="60%" />
    </div>
  )
}

export function SkeletonTable({ rows = 5, cols = 4, isDark = true }) {
  const bg = isDark ? '#16161F' : '#FFFFFF'
  const border = isDark ? '#2A2A3C' : '#E5E7EB'
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, overflow: 'hidden' }}>
      <div style={{ padding: '12px 20px', borderBottom: `1px solid ${border}`, background: isDark ? '#1E1E2A' : '#F9FAFB' }}>
        <Skeleton height={10} width="30%" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{
          display: 'flex', gap: 16, padding: '14px 20px',
          borderBottom: i < rows - 1 ? `1px solid ${border}` : 'none',
          background: i % 2 === 0 ? bg : (isDark ? '#1A1A24' : '#F9FAFB'),
        }}>
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} height={12} style={{ flex: 1 }} />
          ))}
        </div>
      ))}
    </div>
  )
}

// Add shimmer keyframes via a style tag
if (typeof document !== 'undefined' && !document.getElementById('skeleton-styles')) {
  const style = document.createElement('style')
  style.id = 'skeleton-styles'
  style.textContent = `
    @keyframes shimmer {
      0%   { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `
  document.head.appendChild(style)
}
