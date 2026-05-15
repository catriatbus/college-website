import { useState } from 'react'
import { Download, Building2, ArrowRight, X } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { mockFees, mockTransactions } from '../../lib/mockData'
import { formatCurrency, formatDate } from '../../lib/utils'
import Pagination from '../../components/ui/Pagination'
import { paginate } from '../../lib/utils'
import { getStyles } from '../../lib/styles'

export default function StudentFees() {
  const { isDark } = useTheme()
  const toast = useToast()
  const [page, setPage] = useState(1)
  const [payingFee, setPayingFee] = useState(null)
  const s = getStyles(isDark)

  const perPage = 10
  const totalPages = Math.ceil(mockTransactions.length / perPage)
  const paginatedTx = paginate(mockTransactions, page, perPage)

  const statusStyle = {
    Overdue: { bg: 'rgba(239,68,68,0.15)',  color: '#EF4444', border: 'rgba(239,68,68,0.3)' },
    Pending: { bg: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: 'rgba(245,158,11,0.3)' },
    Paid:    { bg: 'rgba(34,197,94,0.15)',  color: '#22C55E', border: 'rgba(34,197,94,0.3)' },
  }
  const categoryStyle = {
    tuition: { bg: 'rgba(59,127,235,0.15)', color: '#3B7FEB', border: 'rgba(59,127,235,0.3)', label: 'ACADEMIC' },
    hostel:  { bg: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: 'rgba(245,158,11,0.3)', label: 'RESIDENTIAL' },
  }

  function Pill({ bg, color, border, text }) {
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center',
        padding: '3px 10px', borderRadius: 999,
        fontSize: 11, fontWeight: 600,
        background: bg, color, border: `1px solid ${border}`,
      }}>
        {text}
      </span>
    )
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Fee Management</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          View and settle your academic and residential dues for the current semester.
        </p>
      </div>

      {/* Fee cards — stacked full width */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
        {mockFees.map(fee => {
          const cat = categoryStyle[fee.fee_type]
          const stat = statusStyle[fee.status] || statusStyle.Pending
          return (
            <div
              key={fee.id}
              style={{
                background: s.cardBg, border: `1px solid ${s.border}`,
                borderRadius: 12, padding: 24,
              }}
            >
              {/* Category + Status badges */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <Pill bg={cat.bg} color={cat.color} border={cat.border} text={cat.label} />
                <Pill bg={stat.bg} color={stat.color} border={stat.border} text={fee.status} />
              </div>

              {/* Fee name */}
              <p style={{ fontSize: 18, fontWeight: 600, color: s.textPrimary, marginBottom: 12 }}>
                {fee.fee_type === 'tuition' ? 'Tuition Fees' : 'Hostel & Mess'}
              </p>

              {/* Amount label + value */}
              <p style={{
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4,
              }}>
                Total Amount
              </p>
              <p style={{ fontSize: 36, fontWeight: 700, color: s.textPrimary, marginBottom: 20 }}>
                {formatCurrency(fee.amount)}
              </p>

              {/* Due date + billing cycle — two columns */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                <div>
                  <p style={{
                    fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                    letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4,
                  }}>
                    Due Date
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 500, color: s.textPrimary }}>
                    {formatDate(fee.due_date)}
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
                    {fee.billing_cycle}
                  </p>
                </div>
              </div>

              {/* Buttons — Download Challan FIRST, then Pay Now */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  onClick={() => toast.success('Challan downloaded successfully!')}
                  style={{
                    width: '100%', height: 44,
                    background: s.elevated, color: s.textPrimary,
                    border: `1px solid ${s.border}`,
                    borderRadius: 8, fontSize: 14, fontWeight: 600,
                    fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = s.border}
                  onMouseLeave={e => e.currentTarget.style.background = s.elevated}
                >
                  <Download size={15} /> DOWNLOAD CHALLAN
                </button>
                <button
                  onClick={() => setPayingFee(fee)}
                  style={{
                    width: '100%', height: 44,
                    background: 'rgba(59,127,235,0.12)',
                    color: '#3B7FEB',
                    border: '1px solid rgba(59,127,235,0.4)',
                    borderRadius: 8, fontSize: 14, fontWeight: 600,
                    fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(59,127,235,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(59,127,235,0.12)'}
                >
                  PAY NOW →
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent History */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderRadius: 12, overflow: 'hidden', marginBottom: 20,
      }}>
        <div style={{
          padding: '16px 20px', borderBottom: `1px solid ${s.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: s.textPrimary }}>Recent History</h2>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 4,
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 12, color: '#3B7FEB', fontFamily: 'Inter, sans-serif',
          }}>
            View All Records <ArrowRight size={12} />
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                {[
                  { label: 'Transaction ID', hide: false },
                  { label: 'Category', hide: false },
                  { label: 'Date', hide: true },
                  { label: 'Amount', hide: false },
                ].map(h => (
                  <th
                    key={h.label}
                    className={h.hide ? 'hidden md:table-cell' : ''}
                    style={{
                      padding: '12px 20px', textAlign: 'left',
                      fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                      letterSpacing: '0.05em', color: s.tableHeaderText,
                      borderBottom: `1px solid ${s.border}`,
                    }}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedTx.map((tx, i) => (
                <tr
                  key={tx.id}
                  style={{
                    background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                    borderBottom: `1px solid ${s.borderSubtle}`,
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                >
                  <td style={{ padding: '14px 20px' }}>
                    <span
                      style={{ fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB', cursor: 'pointer' }}
                      onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                    >
                      {tx.transaction_ref}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, color: s.textPrimary }}>
                    {tx.category}
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: s.textSecondary }} className="hidden md:table-cell">
                    {formatDate(tx.date)}
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 600, color: '#22C55E' }}>
                    {formatCurrency(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 20px', borderTop: `1px solid ${s.border}` }}>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} isDark={isDark} />
        </div>
      </div>

      {/* Education Loan promo */}
      <div style={{
        borderRadius: 12, padding: 20,
        background: isDark
          ? 'linear-gradient(135deg, #1A1A24 0%, #16161F 100%)'
          : 'linear-gradient(135deg, #EFF6FF 0%, #F0F4FF 100%)',
        border: `1px solid ${isDark ? '#2A2A3C' : '#DBEAFE'}`,
        display: 'flex', alignItems: 'flex-start', gap: 16,
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12, flexShrink: 0,
          background: 'rgba(59,127,235,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Building2 size={22} style={{ color: '#3B7FEB' }} />
        </div>
        <div style={{ flex: 1 }}>
          <span style={{
            display: 'inline-flex', padding: '2px 8px', borderRadius: 999,
            fontSize: 10, fontWeight: 600,
            background: 'rgba(59,127,235,0.15)', color: '#3B7FEB',
            border: '1px solid rgba(59,127,235,0.3)', marginBottom: 8,
          }}>
            INSTITUTIONAL
          </span>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary, marginBottom: 4 }}>
            Education Loan Assistance
          </h3>
          <p style={{ fontSize: 13, color: s.textSecondary, lineHeight: 1.5 }}>
            VNIT partners with leading banks to offer education loans at preferential rates. Apply through the institute portal for faster processing.
          </p>
          <button style={{
            marginTop: 12, background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 500, color: '#3B7FEB', fontFamily: 'Inter, sans-serif',
            display: 'flex', alignItems: 'center', gap: 4, padding: 0,
          }}>
            Learn More <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Pay modal */}
      {payingFee && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
        }}>
          <div style={{
            width: '100%', maxWidth: 380, margin: '0 16px',
            background: s.modalBg, border: `1px solid ${s.border}`,
            borderRadius: 16, padding: 28,
            boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: s.textPrimary }}>Payment Gateway</h2>
              <button
                onClick={() => setPayingFee(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: s.textMuted, padding: 0 }}
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: 13, color: s.textSecondary, marginBottom: 8, lineHeight: 1.5 }}>
              Amount: <strong style={{ color: s.textPrimary }}>{formatCurrency(payingFee.amount)}</strong>
            </p>
            <p style={{ fontSize: 13, color: s.textSecondary, marginBottom: 20, lineHeight: 1.5 }}>
              This would redirect to the payment gateway. In production, integrate with Razorpay or SBI Collect.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => setPayingFee(null)}
                style={{
                  flex: 1, height: 42, borderRadius: 8,
                  border: `1px solid ${s.border}`, background: 'transparent',
                  color: s.textSecondary, fontSize: 13, fontWeight: 500,
                  fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setPayingFee(null)
                  toast.success('Redirecting to payment gateway…')
                }}
                style={{
                  flex: 1, height: 42, borderRadius: 8,
                  border: 'none', background: '#3B7FEB',
                  color: 'white', fontSize: 13, fontWeight: 600,
                  fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                  transition: 'background 150ms ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
                onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
