export default function StatCard({ label, value, badge, icon: Icon, accentColor = '#3B7FEB', isDark = true }) {
  const cardBg = isDark ? '#16161F' : '#FFFFFF'
  const cardBorder = isDark ? '#2A2A3C' : '#E5E7EB'
  const textPrimary = isDark ? '#F0F0FF' : '#111827'
  const textSecondary = isDark ? '#8A8AA8' : '#6B7280'
  const iconBg = `${accentColor}22`

  return (
    <div style={{
      background: cardBg,
      border: `1px solid ${cardBorder}`,
      borderLeft: `3px solid ${accentColor}`,
      borderRadius: 12,
      padding: 20,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top-right: icon with badge overlay */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6,
      }}>
        {/* Badge above icon */}
        {badge && (
          <span style={{
            fontSize: 10, fontWeight: 600, padding: '2px 8px',
            background: `${accentColor}22`, color: accentColor,
            border: `1px solid ${accentColor}40`,
            borderRadius: 999, whiteSpace: 'nowrap',
          }}>
            {badge}
          </span>
        )}
        {/* Icon box */}
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {Icon && <Icon size={18} style={{ color: accentColor }} />}
        </div>
      </div>

      {/* Content — padded right to avoid overlap */}
      <div style={{ paddingRight: 72 }}>
        <p style={{
          fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
          letterSpacing: '0.06em', color: textSecondary, marginBottom: 8,
        }}>
          {label}
        </p>
        <p style={{ fontSize: 32, fontWeight: 700, color: textPrimary, lineHeight: 1 }}>
          {value}
        </p>
      </div>
    </div>
  )
}
