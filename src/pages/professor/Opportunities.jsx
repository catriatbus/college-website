import { useState } from 'react'
import { Calendar, MapPin, ExternalLink, Briefcase, FlaskConical, GraduationCap, Landmark, Layers } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { mockOpportunities } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'
import { formatDate } from '../../lib/utils'

const TYPE_CONFIG = {
  Conference: { color: '#3B7FEB', bg: 'rgba(59,127,235,0.12)', border: 'rgba(59,127,235,0.25)', icon: Briefcase },
  Grant:      { color: '#22C55E', bg: 'rgba(34,197,94,0.12)',  border: 'rgba(34,197,94,0.25)',  icon: Landmark },
  FDP:        { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)', icon: GraduationCap },
  Workshop:   { color: '#F97316', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.25)', icon: FlaskConical },
}

const FILTER_TABS = ['All', 'Conferences', 'Workshops', 'Grants', 'FDPs']

function typeKey(tab) {
  if (tab === 'All') return null
  if (tab === 'Conferences') return 'Conference'
  if (tab === 'Workshops') return 'Workshop'
  if (tab === 'Grants') return 'Grant'
  if (tab === 'FDPs') return 'FDP'
  return null
}

export default function ProfessorOpportunities() {
  const { isDark } = useTheme()
  const s = getStyles(isDark)
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? mockOpportunities
    : mockOpportunities.filter(o => o.type === typeKey(activeFilter))

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Opportunities</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          Upcoming conferences, FDPs, workshops, and research grants
        </p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {FILTER_TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            style={{
              padding: '6px 16px', borderRadius: 999,
              border: `1px solid ${activeFilter === tab ? '#3B7FEB' : s.border}`,
              background: activeFilter === tab ? '#3B7FEB' : 'transparent',
              color: activeFilter === tab ? 'white' : s.textSecondary,
              fontSize: 13, fontWeight: activeFilter === tab ? 600 : 400,
              fontFamily: 'Inter, sans-serif', cursor: 'pointer',
              transition: 'all 150ms ease',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map(op => {
          const cfg = TYPE_CONFIG[op.type] || TYPE_CONFIG.Conference
          const Icon = cfg.icon
          return (
            <div key={op.id} style={{
              background: s.cardBg, border: `1px solid ${s.border}`,
              borderRadius: 12, padding: 20,
              transition: 'border-color 150ms ease, box-shadow 150ms ease',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = cfg.color
                e.currentTarget.style.boxShadow = `0 4px 20px ${cfg.bg}`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = s.border
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Type badge + icon */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999,
                  background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
                }}>{op.type}</span>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: cfg.bg, border: `1px solid ${cfg.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={16} style={{ color: cfg.color }} />
                </div>
              </div>

              {/* Title */}
              <h3 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary, lineHeight: 1.4, marginBottom: 12 }}>
                {op.title}
              </h3>

              {/* Meta */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Calendar size={12} style={{ color: s.textMuted, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: s.textSecondary }}>
                    {formatDate(op.date)}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <MapPin size={12} style={{ color: s.textMuted, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: s.textSecondary }}>{op.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Layers size={12} style={{ color: s.textMuted, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: s.textSecondary }}>{op.organizer}</span>
                </div>
              </div>

              {/* Deadline */}
              <div style={{
                padding: '8px 12px', borderRadius: 8, marginBottom: 14,
                background: s.elevated, border: `1px solid ${s.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 11, color: s.textMuted }}>Application Deadline</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#EF4444' }}>{formatDate(op.deadline)}</span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{
                  flex: 1, height: 36, borderRadius: 8,
                  border: `1px solid ${s.border}`, background: 'transparent',
                  color: s.textSecondary, fontSize: 12, fontWeight: 500,
                  fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                  transition: 'background 150ms ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = s.elevated}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  View Details
                </button>
                <button style={{
                  flex: 1, height: 36, borderRadius: 8,
                  border: 'none', background: cfg.color,
                  color: 'white', fontSize: 12, fontWeight: 600,
                  fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                  transition: 'opacity 150ms ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  Apply <ExternalLink size={11} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '64px 0', color: s.textMuted }}>
          <Briefcase size={36} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
          <p style={{ fontSize: 14 }}>No opportunities found for this filter</p>
        </div>
      )}
    </div>
  )
}
