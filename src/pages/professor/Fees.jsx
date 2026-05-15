import { useTheme } from '../../contexts/ThemeContext'
import { mockProfessorPay } from '../../lib/mockData'
import { formatCurrency } from '../../lib/utils'
import StatusBadge from '../../components/ui/StatusBadge'
import { Download } from 'lucide-react'
import { getStyles } from '../../lib/styles'

export default function ProfessorFees() {
  const { isDark } = useTheme()
  const s = getStyles(isDark)
  const latest = mockProfessorPay[0]

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Salary & Pay</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>View your monthly salary details and payslips</p>
      </div>

      {/* Latest payslip card */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderLeft: '3px solid #22C55E', borderRadius: 12, padding: 24, marginBottom: 24,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span style={{
              display: 'inline-flex', padding: '2px 10px', borderRadius: 999,
              fontSize: 10, fontWeight: 600,
              background: 'rgba(34,197,94,0.15)', color: '#22C55E',
              border: '1px solid rgba(34,197,94,0.3)', marginBottom: 8,
            }}>LATEST PAYSLIP</span>
            <h2 style={{ fontSize: 18, fontWeight: 600, color: s.textPrimary }}>{latest.month}</h2>
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 14px', borderRadius: 8,
            border: `1px solid ${s.border}`, background: s.elevated,
            color: s.textSecondary, fontSize: 12, fontWeight: 500,
            fontFamily: 'Inter, sans-serif', cursor: 'pointer',
          }}>
            <Download size={13} /> Download
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 20 }}>
          {[
            { label: 'Basic Pay', value: formatCurrency(latest.basic_pay), color: s.textPrimary },
            { label: 'Allowances', value: formatCurrency(latest.allowances), color: '#22C55E' },
            { label: 'Deductions', value: formatCurrency(latest.deductions), color: '#EF4444' },
            { label: 'Net Pay', value: formatCurrency(latest.net_pay), color: '#3B7FEB' },
          ].map(item => (
            <div key={item.label}>
              <p style={{ fontSize: 11, color: s.textMuted, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: item.color }}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pay history table */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${s.border}` }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary }}>Pay History</h2>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                {['Month', 'Basic Pay', 'Allowances', 'Deductions', 'Net Pay', 'Status', 'Action'].map((h, i) => (
                  <th key={h}
                    className={i === 2 || i === 3 ? 'hidden md:table-cell' : ''}
                    style={{
                      padding: '12px 20px', textAlign: 'left',
                      fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                      letterSpacing: '0.05em', color: s.tableHeaderText,
                      borderBottom: `1px solid ${s.border}`,
                    }}
                  >{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockProfessorPay.map((pay, i) => (
                <tr key={pay.id} style={{
                  background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                  borderBottom: `1px solid ${s.borderSubtle}`,
                  transition: 'background 150ms ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                >
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }}>{pay.month}</td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: s.textSecondary }}>{formatCurrency(pay.basic_pay)}</td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: '#22C55E' }} className="hidden md:table-cell">{formatCurrency(pay.allowances)}</td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: '#EF4444' }} className="hidden md:table-cell">{formatCurrency(pay.deductions)}</td>
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 600, color: '#3B7FEB' }}>{formatCurrency(pay.net_pay)}</td>
                  <td style={{ padding: '14px 20px' }}><StatusBadge status={pay.status} /></td>
                  <td style={{ padding: '14px 20px' }}>
                    <button style={{
                      display: 'flex', alignItems: 'center', gap: 4,
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: 12, color: '#3B7FEB', fontFamily: 'Inter, sans-serif',
                    }}>
                      <Download size={12} /> Slip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
