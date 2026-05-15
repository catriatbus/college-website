import { useTheme } from '../../contexts/ThemeContext'
import { mockProfessorQuarters } from '../../lib/mockData'
import { formatDate } from '../../lib/utils'
import { Building2, MapPin, Calendar, CheckCircle } from 'lucide-react'
import { getStyles } from '../../lib/styles'

export default function ProfessorQuarters() {
  const { isDark } = useTheme()
  const q = mockProfessorQuarters
  const s = getStyles(isDark)

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Faculty Quarters</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>Your residential allotment details</p>
      </div>

      {/* Allotment card */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderLeft: '3px solid #3B7FEB', borderRadius: 12, padding: 24, marginBottom: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <span style={{
              display: 'inline-flex', padding: '2px 10px', borderRadius: 999,
              fontSize: 10, fontWeight: 600,
              background: 'rgba(34,197,94,0.15)', color: '#22C55E',
              border: '1px solid rgba(34,197,94,0.3)', marginBottom: 8,
            }}>{q.status}</span>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: s.textPrimary }}>Quarter {q.quarter_number}</h2>
            <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 2 }}>{q.block}</p>
          </div>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: 'rgba(59,127,235,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Building2 size={22} style={{ color: '#3B7FEB' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          {[
            { icon: MapPin, color: '#3B7FEB', label: 'ADDRESS', value: q.address },
            { icon: Calendar, color: '#22C55E', label: 'ALLOTMENT DATE', value: formatDate(q.allotment_date) },
            { icon: CheckCircle, color: '#22C55E', label: 'STATUS', value: q.status, highlight: true },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              padding: 12, borderRadius: 8, background: s.elevated,
            }}>
              <item.icon size={16} style={{ color: item.color, marginTop: 2, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4 }}>
                  {item.label}
                </p>
                <p style={{ fontSize: 13, color: item.highlight ? '#22C55E' : s.textPrimary, fontWeight: item.highlight ? 600 : 400 }}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Facilities */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary, marginBottom: 16 }}>Quarter Facilities</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
          {['24/7 Security', 'Water Supply', 'Power Backup', 'Maintenance Support', 'Parking', 'Garden Area', 'Community Hall', 'Medical Room'].map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: s.textSecondary }}>
              <CheckCircle size={12} style={{ color: '#22C55E', flexShrink: 0 }} />
              {f}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
