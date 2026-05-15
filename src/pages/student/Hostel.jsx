import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { mockHostel, mockFees } from '../../lib/mockData'
import { formatDate, formatCurrency } from '../../lib/utils'
import { Home, MapPin, Calendar, DoorOpen, Download, Wifi, Utensils, Shield, Zap } from 'lucide-react'
import { getStyles } from '../../lib/styles'

export default function StudentHostel() {
  const { isDark } = useTheme()
  const toast = useToast()
  const hostelFee = mockFees.find(f => f.fee_type === 'hostel')
  const s = getStyles(isDark)

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Hostel Management</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          Your residential allotment and fee details
        </p>
      </div>

      {/* Allotment card */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderLeft: '3px solid #3B7FEB', borderRadius: 12,
        padding: 24, marginBottom: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <span style={{
              display: 'inline-flex', padding: '2px 10px', borderRadius: 999,
              fontSize: 10, fontWeight: 600,
              background: 'rgba(34,197,94,0.15)', color: '#22C55E',
              border: '1px solid rgba(34,197,94,0.3)', marginBottom: 10,
            }}>
              ALLOTTED
            </span>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: s.textPrimary }}>
              {mockHostel.hostel_name}
            </h2>
            <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 2 }}>Block {mockHostel.block}</p>
          </div>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: 'rgba(59,127,235,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Home size={22} style={{ color: '#3B7FEB' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          {[
            { icon: DoorOpen, color: '#3B7FEB', label: 'ROOM NUMBER', value: mockHostel.room_number, large: true },
            { icon: MapPin,   color: '#22C55E', label: 'BLOCK',       value: `Block ${mockHostel.block}`, large: true },
            { icon: Calendar, color: '#F59E0B', label: 'ALLOTMENT DATE', value: formatDate(mockHostel.allotment_date), large: false },
          ].map(item => (
            <div
              key={item.label}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                padding: 14, borderRadius: 10, background: s.elevated,
                border: `1px solid ${s.border}`,
              }}
            >
              <item.icon size={16} style={{ color: item.color, marginTop: 2, flexShrink: 0 }} />
              <div>
                <p style={{
                  fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
                  letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4,
                }}>
                  {item.label}
                </p>
                <p style={{
                  fontSize: item.large ? 22 : 14,
                  fontWeight: item.large ? 700 : 500,
                  color: s.textPrimary,
                }}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hostel fee card */}
      {hostelFee && (
        <div style={{
          background: s.cardBg, border: `1px solid ${s.border}`,
          borderRadius: 12, padding: 24, marginBottom: 20,
        }}>
          {/* Badges */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{
              display: 'inline-flex', padding: '3px 10px', borderRadius: 999,
              fontSize: 11, fontWeight: 600,
              background: 'rgba(245,158,11,0.15)', color: '#F59E0B',
              border: '1px solid rgba(245,158,11,0.3)',
            }}>
              RESIDENTIAL
            </span>
            <span style={{
              display: 'inline-flex', padding: '3px 10px', borderRadius: 999,
              fontSize: 11, fontWeight: 600,
              background: hostelFee.status === 'Overdue'
                ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)',
              color: hostelFee.status === 'Overdue' ? '#EF4444' : '#F59E0B',
              border: `1px solid ${hostelFee.status === 'Overdue' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`,
            }}>
              {hostelFee.status}
            </span>
          </div>

          <p style={{
            fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4,
          }}>
            Total Amount
          </p>
          <p style={{ fontSize: 36, fontWeight: 700, color: s.textPrimary, marginBottom: 20 }}>
            {formatCurrency(hostelFee.amount)}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <p style={{
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4,
              }}>
                Due Date
              </p>
              <p style={{ fontSize: 14, fontWeight: 500, color: s.textPrimary }}>
                {formatDate(hostelFee.due_date)}
              </p>
            </div>
            <div>
              <p style={{
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4,
              }}>
                Billing Cycle
              </p>
              <p style={{ fontSize: 14, fontWeight: 500, color: s.textPrimary }}>
                {hostelFee.billing_cycle}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              onClick={() => toast.info('Redirecting to payment gateway…')}
              style={{
                width: '100%', height: 44,
                background: 'rgba(59,127,235,0.12)', color: '#3B7FEB',
                border: '1px solid rgba(59,127,235,0.4)', borderRadius: 8,
                fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                transition: 'background 150ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(59,127,235,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(59,127,235,0.12)'}
            >
              PAY NOW
            </button>
            <button
              onClick={() => toast.info('Challan download will be available after payment.')}
              style={{
                width: '100%', height: 44,
                background: s.elevated, color: s.textPrimary,
                border: `1px solid ${s.border}`, borderRadius: 8,
                fontSize: 14, fontWeight: 500, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 150ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = s.border}
              onMouseLeave={e => e.currentTarget.style.background = s.elevated}
            >
              <Download size={15} /> DOWNLOAD CHALLAN
            </button>
          </div>
        </div>
      )}

      {/* Facilities */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderRadius: 12, padding: 20,
      }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary, marginBottom: 16 }}>
          Hostel Facilities
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
          {[
            { icon: Wifi,     label: 'Wi-Fi Internet' },
            { icon: Utensils, label: 'Mess / Canteen' },
            { icon: Shield,   label: '24/7 Security' },
            { icon: Zap,      label: 'Power Backup' },
            { icon: Home,     label: 'Laundry Room' },
            { icon: MapPin,   label: 'Reading Room' },
            { icon: Home,     label: 'Sports Area' },
            { icon: Shield,   label: 'Medical Room' },
          ].map(f => (
            <div
              key={f.label}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 12px', borderRadius: 8,
                background: s.elevated, border: `1px solid ${s.border}`,
              }}
            >
              <f.icon size={13} style={{ color: '#22C55E', flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: s.textSecondary }}>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
