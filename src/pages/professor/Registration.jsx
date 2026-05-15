import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { mockProfessorCourses } from '../../lib/mockData'
import StatusBadge from '../../components/ui/StatusBadge'
import Pagination from '../../components/ui/Pagination'
import { paginate } from '../../lib/utils'
import { Users, BookOpen, Clock } from 'lucide-react'
import { getStyles } from '../../lib/styles'

export default function ProfessorRegistration() {
  const { isDark } = useTheme()
  const [page, setPage] = useState(1)
  const s = getStyles(isDark)

  const perPage = 10
  const totalPages = Math.ceil(mockProfessorCourses.length / perPage)
  const paginatedCourses = paginate(mockProfessorCourses, page, perPage)

  const totalStudents = mockProfessorCourses.reduce((sum, c) => sum + c.students, 0)
  const totalCredits = mockProfessorCourses.reduce((sum, c) => sum + c.credits, 0)

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Course Registration</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>Manage your assigned courses and student registrations</p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Assigned Courses', value: mockProfessorCourses.length, icon: BookOpen, color: '#3B7FEB' },
          { label: 'Total Students', value: totalStudents, icon: Users, color: '#22C55E' },
          { label: 'Total Credit Hours', value: totalCredits, icon: Clock, color: '#F59E0B' },
        ].map(item => (
          <div key={item.label} style={{
            background: s.cardBg, border: `1px solid ${s.border}`,
            borderLeft: `3px solid ${item.color}`, borderRadius: 12, padding: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <item.icon size={16} style={{ color: item.color }} />
              <p style={{ fontSize: 12, color: s.textSecondary }}>{item.label}</p>
            </div>
            <p style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Courses table */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${s.border}` }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary }}>Assigned Courses</h2>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                {['Course', 'Code', 'Credits', 'Students', 'Status'].map(h => (
                  <th key={h} style={{
                    padding: '12px 20px', textAlign: 'left',
                    fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                    letterSpacing: '0.05em', color: s.tableHeaderText,
                    borderBottom: `1px solid ${s.border}`,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedCourses.map((course, i) => (
                <tr key={course.id} style={{
                  background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                  borderBottom: `1px solid ${s.borderSubtle}`,
                  transition: 'background 150ms ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                >
                  <td style={{ padding: '14px 20px' }}>
                    <p style={{ fontSize: 14, fontWeight: 500, color: s.textPrimary }}>{course.name}</p>
                    <p style={{ fontSize: 12, color: s.textSecondary, marginTop: 2 }}>{course.type}</p>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, fontFamily: 'monospace', color: s.textSecondary }}>{course.code}</td>
                  <td style={{ padding: '14px 20px', fontSize: 14, color: s.textPrimary }}>{course.credits}</td>
                  <td style={{ padding: '14px 20px', fontSize: 14, color: s.textPrimary }}>{course.students}</td>
                  <td style={{ padding: '14px 20px' }}><StatusBadge status={course.status} /></td>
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
