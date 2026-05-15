import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { useSession } from '../../contexts/SessionContext'
import { mockGrades, mockCourses } from '../../lib/mockData'
import GradeBadge from '../../components/ui/GradeBadge'
import Pagination from '../../components/ui/Pagination'
import { paginate } from '../../lib/utils'
import { getStyles } from '../../lib/styles'
import { BookOpen, Users, TrendingUp, Clock } from 'lucide-react'

export default function StudentCourses() {
  const { isDark } = useTheme()
  const { academicYear, session } = useSession()
  const s = getStyles(isDark)
  const [page, setPage] = useState(1)
  const [view, setView] = useState('grid') // 'grid' | 'table'

  const perPage = 9
  const totalPages = Math.ceil(mockGrades.length / perPage)
  const paginatedGrades = paginate(mockGrades, page, perPage)

  const totalCredits = mockGrades.reduce((sum, g) => sum + g.credits, 0)
  const avgAttendance = Math.round(mockGrades.reduce((sum, g) => sum + g.attendance, 0) / mockGrades.length)
  const avgMarks = Math.round(mockGrades.reduce((sum, g) => sum + g.marks, 0) / mockGrades.length)

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>My Courses</h1>
          <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
            AY {academicYear} · {session === 'W' ? 'Winter' : 'Summer'} Semester · {mockGrades.length} courses enrolled
          </p>
        </div>
        {/* View toggle */}
        <div style={{ display: 'flex', gap: 4, background: s.elevated, borderRadius: 8, padding: 4, border: `1px solid ${s.border}` }}>
          {[
            { key: 'grid', label: 'Grid' },
            { key: 'table', label: 'Table' },
          ].map(v => (
            <button
              key={v.key}
              onClick={() => setView(v.key)}
              style={{
                padding: '5px 14px', borderRadius: 6, border: 'none', cursor: 'pointer',
                background: view === v.key ? '#3B7FEB' : 'transparent',
                color: view === v.key ? 'white' : s.textSecondary,
                fontSize: 12, fontWeight: view === v.key ? 600 : 400,
                fontFamily: 'Inter, sans-serif', transition: 'all 150ms ease',
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stat row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { icon: BookOpen, label: 'Total Credits', value: totalCredits, color: '#3B7FEB' },
          { icon: TrendingUp, label: 'Avg Marks', value: `${avgMarks}/100`, color: '#22C55E' },
          { icon: Clock, label: 'Avg Attendance', value: `${avgAttendance}%`, color: avgAttendance >= 75 ? '#22C55E' : '#EF4444' },
        ].map(item => (
          <div key={item.label} style={{
            background: s.cardBg, border: `1px solid ${s.border}`,
            borderLeft: `3px solid ${item.color}`, borderRadius: 12, padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8, flexShrink: 0,
              background: `${item.color}22`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <item.icon size={16} style={{ color: item.color }} />
            </div>
            <div>
              <p style={{ fontSize: 11, color: s.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{item.label}</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: s.textPrimary, lineHeight: 1.2 }}>{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Grid View */}
      {view === 'grid' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginBottom: 16 }}>
            {paginatedGrades.map(g => {
              const course = mockCourses.find(c => c.code === g.course_code)
              const attendanceOk = g.attendance >= 75
              return (
                <div key={g.id} style={{
                  background: s.cardBg, border: `1px solid ${s.border}`,
                  borderRadius: 12, padding: 20,
                  transition: 'border-color 150ms ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = '#3B7FEB'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = s.border}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14, gap: 8 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary, lineHeight: 1.3, marginBottom: 4 }}>
                        {g.course_name}
                      </h3>
                      <p style={{ fontSize: 12, color: s.textSecondary }}>{g.course_code} · {g.credits} Credits</p>
                    </div>
                    <GradeBadge grade={g.grade} />
                  </div>

                  {/* Stats row */}
                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 8, marginBottom: 14,
                    padding: '10px 0', borderTop: `1px solid ${s.borderSubtle}`, borderBottom: `1px solid ${s.borderSubtle}`,
                  }}>
                    {[
                      { label: 'Marks', value: `${g.marks}` },
                      { label: 'Points', value: g.points, blue: true },
                      { label: 'Attend.', value: `${g.attendance}%` },
                    ].map(item => (
                      <div key={item.label} style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: 16, fontWeight: 700, color: item.blue ? '#3B7FEB' : s.textPrimary }}>{item.value}</p>
                        <p style={{ fontSize: 10, color: s.textMuted, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{item.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Attendance bar */}
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ height: 5, borderRadius: 3, background: s.border, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${g.attendance}%`,
                        background: attendanceOk ? '#22C55E' : '#EF4444',
                        borderRadius: 3, transition: 'width 300ms ease',
                      }} />
                    </div>
                    <p style={{ fontSize: 11, marginTop: 4, color: attendanceOk ? '#22C55E' : '#EF4444' }}>
                      {attendanceOk ? `${g.attendance}% — Attendance OK` : `${g.attendance}% — Below 75% threshold`}
                    </p>
                  </div>

                  {/* Instructor */}
                  {course && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Users size={11} style={{ color: s.textMuted, flexShrink: 0 }} />
                      <p style={{ fontSize: 12, color: s.textMuted }}>
                        <span style={{ color: s.textSecondary }}>{course.professor}</span>
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: '12px 20px' }}>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} isDark={isDark} />
            </div>
          )}
        </>
      )}

      {/* Table View */}
      {view === 'table' && (
        <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: s.tableHeaderBg }}>
                  {[
                    { label: 'Course', always: true },
                    { label: 'Code', always: true },
                    { label: 'Credits', always: false },
                    { label: 'Marks', always: false },
                    { label: 'Attendance', always: false },
                    { label: 'Grade', always: true },
                    { label: 'Points', always: false },
                  ].map(h => (
                    <th key={h.label}
                      className={h.always ? '' : 'hidden md:table-cell'}
                      style={{
                        padding: '12px 20px', textAlign: 'left',
                        fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                        letterSpacing: '0.05em', color: s.tableHeaderText,
                        borderBottom: `1px solid ${s.border}`,
                      }}
                    >{h.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginate(mockGrades, page, 10).map((g, i) => (
                  <tr key={g.id} style={{
                    background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                    borderBottom: `1px solid ${s.borderSubtle}`,
                    transition: 'background 150ms ease',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                  >
                    <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }}>{g.course_name}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{ fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB', cursor: 'pointer' }}
                        onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                      >{g.course_code}</span>
                    </td>
                    <td style={{ padding: '14px 20px', fontSize: 13, color: s.textSecondary }} className="hidden md:table-cell">{g.credits}</td>
                    <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }} className="hidden md:table-cell">{g.marks}</td>
                    <td style={{ padding: '14px 20px' }} className="hidden md:table-cell">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 60, height: 5, borderRadius: 3, background: s.border, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${g.attendance}%`, background: g.attendance >= 75 ? '#22C55E' : '#EF4444', borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 12, color: s.textSecondary }}>{g.attendance}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px' }}><GradeBadge grade={g.grade} /></td>
                    <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 600, color: '#3B7FEB' }} className="hidden md:table-cell">{g.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '12px 20px', borderTop: `1px solid ${s.border}` }}>
            <Pagination page={page} totalPages={Math.ceil(mockGrades.length / 10)} onPageChange={setPage} isDark={isDark} />
          </div>
        </div>
      )}
    </div>
  )
}
