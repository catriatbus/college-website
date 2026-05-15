import { useState } from 'react'
import { BookOpen, Award, TrendingUp, CreditCard } from 'lucide-react'
import StatCard from '../../components/ui/StatCard'
import GradeBadge from '../../components/ui/GradeBadge'
import Pagination from '../../components/ui/Pagination'
import { useTheme } from '../../contexts/ThemeContext'
import { useSession } from '../../contexts/SessionContext'
import { useAuth } from '../../contexts/AuthContext'
import { mockGrades, mockFees } from '../../lib/mockData'
import { calculateSGPA, paginate } from '../../lib/utils'
import { getStyles } from '../../lib/styles'

export default function StudentDashboard() {
  const { isDark } = useTheme()
  const { academicYear, session } = useSession()
  const { profile } = useAuth()
  const [page, setPage] = useState(1)
  const s = getStyles(isDark)

  const sgpa = calculateSGPA(mockGrades)
  const totalCredits = mockGrades.reduce((sum, g) => sum + g.credits, 0)
  const feeStatus = mockFees.some(f => f.status === 'Overdue') ? 'Overdue' : 'Pending'

  const perPage = 10
  const totalPages = Math.ceil(mockGrades.length / perPage)
  const paginatedGrades = paginate(mockGrades, page, perPage)

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary, marginBottom: 4 }}>
          Student Dashboard
        </h1>
        <p style={{ fontSize: 14, color: s.textSecondary }}>
          Welcome back, {profile?.name?.split(' ')[0] || 'Student'} · AY {academicYear} · {session === 'W' ? 'Winter' : 'Summer'} Semester
        </p>
      </div>

      {/* 2×2 Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard
          label="Registered Courses"
          value={mockGrades.length}
          badge="Sem-VII"
          icon={BookOpen}
          accentColor="#3B7FEB"
          isDark={isDark}
        />
        <StatCard
          label="Total Credits"
          value={totalCredits}
          badge="This Sem"
          icon={Award}
          accentColor="#3B7FEB"
          isDark={isDark}
        />
        <StatCard
          label="CGPA"
          value={sgpa}
          badge="+0.4"
          icon={TrendingUp}
          accentColor="#22C55E"
          isDark={isDark}
        />
        <StatCard
          label="Fee Status"
          value={feeStatus}
          badge="Due in 2d"
          icon={CreditCard}
          accentColor={feeStatus === 'Overdue' ? '#EF4444' : '#F59E0B'}
          isDark={isDark}
        />
      </div>

      {/* Current semester courses table */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderRadius: 12, overflow: 'hidden',
      }}>
        <div style={{
          padding: '16px 20px', borderBottom: `1px solid ${s.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary }}>
            Current Semester Courses
          </h2>
          <span style={{
            fontSize: 12, padding: '2px 10px', borderRadius: 999,
            background: 'rgba(59,127,235,0.15)', color: '#3B7FEB',
            border: '1px solid rgba(59,127,235,0.25)',
          }}>
            {mockGrades.length} Courses
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                {[
                  { label: 'Course', hide: false },
                  { label: 'Code', hide: false },
                  { label: 'Credits', hide: true },
                  { label: 'Marks', hide: true },
                  { label: 'Grade', hide: false },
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
              {paginatedGrades.map((g, i) => (
                <tr
                  key={g.id}
                  style={{
                    background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                    borderBottom: `1px solid ${s.borderSubtle}`,
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                >
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }}>
                    {g.course_name}
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <span
                      style={{ fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB', cursor: 'pointer' }}
                      onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                    >
                      {g.course_code}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: s.textSecondary }} className="hidden md:table-cell">
                    {g.credits}
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, color: s.textPrimary }} className="hidden md:table-cell">
                    {g.marks}
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <GradeBadge grade={g.grade} />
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
    </div>
  )
}
