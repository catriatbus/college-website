import { useState } from 'react'
import { useSession } from '../contexts/SessionContext'
import { useTheme } from '../contexts/ThemeContext'
import { CalendarDays } from 'lucide-react'

const ACADEMIC_YEARS = ['2024-25', '2023-24', '2022-23', '2021-22', '2020-21']

export default function SessionSelectorModal({ onComplete }) {
  const { selectSession } = useSession()
  const { isDark } = useTheme()
  const [year, setYear] = useState('2024-25')
  const [sess, setSess] = useState('W')

  const textPrimary = isDark ? '#F0F0FF' : '#111827'
  const textSecondary = isDark ? '#8A8AA8' : '#6B7280'
  const textMuted = isDark ? '#55556A' : '#9CA3AF'
  const modalBg = isDark ? '#1E1E2A' : '#FFFFFF'
  const border = isDark ? '#2A2A3C' : '#E5E7EB'
  const inputBg = isDark ? '#16161F' : '#F9FAFB'
  const unselBg = isDark ? '#16161F' : '#F9FAFB'

  function handleContinue() {
    selectSession(year, sess)
    onComplete()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
    }}>
      <div style={{
        width: '100%', maxWidth: 440, margin: '0 16px',
        background: modalBg, border: `1px solid ${border}`,
        borderRadius: 16, padding: 32,
        boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'rgba(59,127,235,0.15)', border: '1px solid rgba(59,127,235,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <CalendarDays size={18} style={{ color: '#3B7FEB' }} />
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: textPrimary }}>
              Select Academic Session
            </h2>
          </div>
        </div>
        <p style={{ fontSize: 13, color: textMuted, marginBottom: 24, paddingLeft: 52 }}>
          This filters all data across the portal
        </p>

        {/* Academic Year */}
        <div style={{ marginBottom: 20 }}>
          <label style={{
            display: 'block', fontSize: 11, fontWeight: 600,
            color: textSecondary, marginBottom: 8,
            textTransform: 'uppercase', letterSpacing: '0.06em',
          }}>
            Academic Year
          </label>
          <select
            value={year}
            onChange={e => setYear(e.target.value)}
            style={{
              width: '100%', padding: '10px 14px',
              background: inputBg, border: `1px solid ${border}`,
              borderRadius: 8, color: textPrimary, fontSize: 14,
              fontFamily: 'Inter, sans-serif', outline: 'none',
              cursor: 'pointer',
            }}
          >
            {ACADEMIC_YEARS.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Session toggle */}
        <div style={{ marginBottom: 28 }}>
          <label style={{
            display: 'block', fontSize: 11, fontWeight: 600,
            color: textSecondary, marginBottom: 8,
            textTransform: 'uppercase', letterSpacing: '0.06em',
          }}>
            Session
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { key: 'W', label: 'W — Winter Session' },
              { key: 'S', label: 'S — Summer Session' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSess(key)}
                style={{
                  flex: 1, padding: '10px 0',
                  borderRadius: 8, border: `1px solid ${sess === key ? '#3B7FEB' : border}`,
                  background: sess === key ? '#3B7FEB' : unselBg,
                  color: sess === key ? 'white' : textSecondary,
                  fontSize: 13, fontWeight: sess === key ? 600 : 400,
                  fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                  transition: 'all 150ms ease',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={handleContinue}
          style={{
            width: '100%', height: 44,
            background: '#3B7FEB', color: 'white',
            border: 'none', borderRadius: 8,
            fontSize: 14, fontWeight: 600,
            fontFamily: 'Inter, sans-serif', cursor: 'pointer',
            transition: 'background 150ms ease',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
          onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
        >
          Continue to Dashboard →
        </button>
      </div>
    </div>
  )
}
