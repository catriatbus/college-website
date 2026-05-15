import { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { mockGrades, mockCourses } from '../../lib/mockData'
import GradeBadge from '../../components/ui/GradeBadge'
import Pagination from '../../components/ui/Pagination'
import { paginate } from '../../lib/utils'
import { getStyles } from '../../lib/styles'
import { Trash2, Plus, Search, ChevronDown, ChevronUp } from 'lucide-react'

export default function StudentRegistration() {
  const { isDark } = useTheme()
  const [registered, setRegistered] = useState(mockGrades)
  const [page, setPage] = useState(1)
  const [showAdd, setShowAdd] = useState(false)
  const [search, setSearch] = useState('')
  const s = getStyles(isDark)

  const totalCredits = registered.reduce((sum, g) => sum + g.credits, 0)
  const perPage = 10
  const totalPages = Math.ceil(registered.length / perPage)
  const paginatedCourses = paginate(registered, page, perPage)

  const availableCourses = mockCourses.filter(c =>
    !registered.find(r => r.course_code === c.code) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()))
  )

  function dropCourse(id) {
    setRegistered(prev => prev.filter(g => g.id !== id))
  }

  function addCourse(course) {
    setRegistered(prev => [...prev, {
      id: `new-${course.id}`,
      course_id: course.id,
      course_name: course.name,
      course_code: course.code,
      credits: course.credits,
      marks: null, grade: '—', points: 0, attendance: 0,
    }])
    setSearch('')
  }

  const inputSt = {
    width: '100%', padding: '10px 14px',
    background: s.inputBg, border: `1px solid ${s.border}`,
    borderRadius: 8, color: s.textPrimary, fontSize: 14,
    fontFamily: 'Inter, sans-serif', outline: 'none',
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Course Registration</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>Manage your course registrations for the current semester</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }} className="lg:flex-row">
        {/* Main table */}
        <div style={{ flex: 1 }}>
          {/* Registered courses */}
          <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${s.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary }}>Registered Courses</h2>
              <span style={{
                fontSize: 12, padding: '2px 10px', borderRadius: 999,
                background: s.elevated, color: s.textSecondary,
              }}>{registered.length} courses</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: s.tableHeaderBg }}>
                    {['Course', 'Code', 'Credits', 'Grade', 'Action'].map(h => (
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
                  {paginatedCourses.map((g, i) => (
                    <tr key={g.id} style={{
                      background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                      borderBottom: `1px solid ${s.borderSubtle}`,
                      transition: 'background 150ms ease',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                      onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                    >
                      <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }}>{g.course_name}</td>
                      <td style={{ padding: '14px 20px', fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB' }}>{g.course_code}</td>
                      <td style={{ padding: '14px 20px', fontSize: 13, color: s.textSecondary }}>{g.credits}</td>
                      <td style={{ padding: '14px 20px' }}><GradeBadge grade={g.grade} /></td>
                      <td style={{ padding: '14px 20px' }}>
                        <button
                          onClick={() => dropCourse(g.id)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 4,
                            background: 'none', border: 'none', cursor: 'pointer',
                            fontSize: 12, color: '#EF4444', fontFamily: 'Inter, sans-serif',
                          }}
                        >
                          <Trash2 size={13} /> Drop
                        </button>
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

          {/* Add Course panel */}
          <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
            <button
              onClick={() => setShowAdd(v => !v)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 14, fontWeight: 600, color: s.textPrimary, fontFamily: 'Inter, sans-serif',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Plus size={16} style={{ color: '#3B7FEB' }} />
                Add Course
              </div>
              {showAdd ? <ChevronUp size={16} style={{ color: s.textSecondary }} /> : <ChevronDown size={16} style={{ color: s.textSecondary }} />}
            </button>

            {showAdd && (
              <div style={{ padding: '0 20px 20px', borderTop: `1px solid ${s.border}` }}>
                <div style={{ position: 'relative', marginTop: 16, marginBottom: 12 }}>
                  <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: s.textSecondary }} />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search courses by name or code..."
                    style={{ ...inputSt, paddingLeft: 36 }}
                    onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                    onBlur={e => e.target.style.borderColor = s.border}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 200, overflowY: 'auto' }}>
                  {availableCourses.slice(0, 8).map(course => (
                    <div key={course.id} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: 12, borderRadius: 8, background: s.elevated,
                      transition: 'background 150ms ease',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = s.border}
                      onMouseLeave={e => e.currentTarget.style.background = s.elevated}
                    >
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 500, color: s.textPrimary }}>{course.name}</p>
                        <p style={{ fontSize: 12, color: s.textSecondary, marginTop: 2 }}>{course.code} · {course.credits} Credits · {course.type}</p>
                      </div>
                      <button
                        onClick={() => addCourse(course)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          padding: '6px 12px', borderRadius: 6,
                          background: 'rgba(59,127,235,0.15)', color: '#3B7FEB',
                          border: '1px solid rgba(59,127,235,0.3)',
                          fontSize: 12, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                          flexShrink: 0, marginLeft: 12,
                        }}
                      >
                        <Plus size={12} /> Add
                      </button>
                    </div>
                  ))}
                  {availableCourses.length === 0 && (
                    <p style={{ fontSize: 13, textAlign: 'center', padding: '16px 0', color: s.textMuted }}>No courses found</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Credits sidebar */}
        <div style={{ width: 256, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }} className="lg:w-64">
          <div style={{
            background: s.cardBg, border: `1px solid ${s.border}`,
            borderLeft: '3px solid #3B7FEB', borderRadius: 12, padding: 16,
          }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary, marginBottom: 16 }}>Credits Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {[
                { label: 'Registered', value: totalCredits, color: s.textPrimary },
                { label: 'Maximum', value: 28, color: s.textPrimary },
                { label: 'Remaining', value: 28 - totalCredits, color: '#22C55E' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: s.textSecondary }}>{item.label}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
            <div style={{ height: 6, borderRadius: 3, background: s.border, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${Math.min((totalCredits / 28) * 100, 100)}%`,
                background: '#3B7FEB', borderRadius: 3,
              }} />
            </div>
            <p style={{ fontSize: 11, color: s.textMuted, marginTop: 6 }}>{totalCredits}/28 credits used</p>
          </div>

          <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary, marginBottom: 10 }}>Registration Status</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E' }} />
              <span style={{ fontSize: 13, color: s.textSecondary }}>Open until Jan 20, 2025</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
