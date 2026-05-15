import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Circle, Users } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { mockProfessorCourses, mockSyllabus, mockCourseAttendance } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const s = getStyles(isDark)

  const course = mockProfessorCourses.find(c => c.id === id) || mockProfessorCourses[0]
  const [activeTab, setActiveTab] = useState('syllabus')
  const rawTopics = mockSyllabus[course.id] || mockSyllabus['c1']
  const [topics, setTopics] = useState(rawTopics)

  const attendance = mockCourseAttendance[course.id] || mockCourseAttendance['c1']

  const doneCount = topics.filter(t => t.done).length
  const totalCount = topics.length
  const progressPct = Math.round((doneCount / totalCount) * 100)

  function toggleTopic(tid) {
    setTopics(prev => prev.map(t => t.id === tid ? { ...t, done: !t.done } : t))
  }

  // Group topics by unit
  const units = topics.reduce((acc, t) => {
    if (!acc[t.unit]) acc[t.unit] = []
    acc[t.unit].push(t)
    return acc
  }, {})

  function attColor(pct) {
    return pct >= 75 ? '#22C55E' : pct >= 60 ? '#F59E0B' : '#EF4444'
  }

  const tabs = [
    { id: 'syllabus',    label: 'Syllabus Tracker' },
    { id: 'attendance',  label: 'Attendance' },
  ]

  return (
    <div>
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 13, color: s.textSecondary, fontFamily: 'Inter, sans-serif',
          marginBottom: 16, padding: 0, transition: 'color 150ms ease',
        }}
        onMouseEnter={e => e.currentTarget.style.color = '#3B7FEB'}
        onMouseLeave={e => e.currentTarget.style.color = s.textSecondary}
      >
        <ArrowLeft size={15} /> Back to Courses
      </button>

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: s.textPrimary, marginBottom: 8 }}>{course.name}</h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {[
            { label: 'CODE',    value: course.code },
            { label: 'CREDITS', value: course.credits },
            { label: 'TYPE',    value: course.type },
            { label: 'DEPT',    value: course.department },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.textMuted }}>{item.label}</span>
              <span style={{ fontSize: 12, fontWeight: 500, color: s.textSecondary }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '7px 18px', borderRadius: 999,
              border: activeTab === tab.id ? 'none' : `1px solid ${s.border}`,
              background: activeTab === tab.id ? '#3B7FEB' : 'transparent',
              color: activeTab === tab.id ? 'white' : s.textSecondary,
              fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400,
              fontFamily: 'Inter, sans-serif', cursor: 'pointer',
              transition: 'all 150ms ease',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab A: Syllabus Tracker ── */}
      {activeTab === 'syllabus' && (
        <div>
          {/* Progress bar */}
          <div style={{
            background: s.cardBg, border: `1px solid ${s.border}`,
            borderRadius: 12, padding: 20, marginBottom: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>
                {doneCount} of {totalCount} topics completed
              </p>
              <span style={{
                fontSize: 13, fontWeight: 700, color: '#22C55E',
                background: 'rgba(34,197,94,0.12)', padding: '3px 10px',
                borderRadius: 999, border: '1px solid rgba(34,197,94,0.25)',
              }}>{progressPct}%</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: s.border, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${progressPct}%`,
                background: 'linear-gradient(90deg, #3B7FEB, #22C55E)',
                borderRadius: 4, transition: 'width 400ms ease',
              }} />
            </div>
          </div>

          {/* Units */}
          {Object.entries(units).map(([unit, unitTopics]) => (
            <div key={unit} style={{
              background: s.cardBg, border: `1px solid ${s.border}`,
              borderRadius: 12, overflow: 'hidden', marginBottom: 12,
            }}>
              {/* Unit header */}
              <div style={{
                padding: '12px 20px', background: s.elevated,
                borderBottom: `1px solid ${s.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: s.textPrimary }}>{unit}</p>
                <span style={{ fontSize: 11, color: s.textMuted }}>
                  {unitTopics.filter(t => t.done).length}/{unitTopics.length}
                </span>
              </div>

              {/* Topics */}
              {unitTopics.map((topic, i) => (
                <div
                  key={topic.id}
                  onClick={() => toggleTopic(topic.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 20px', cursor: 'pointer',
                    borderBottom: i < unitTopics.length - 1 ? `1px solid ${s.borderSubtle}` : 'none',
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {topic.done
                    ? <CheckCircle2 size={18} style={{ color: '#22C55E', flexShrink: 0 }} />
                    : <Circle size={18} style={{ color: s.textMuted, flexShrink: 0 }} />
                  }
                  <span style={{
                    fontSize: 14, color: topic.done ? s.textMuted : s.textPrimary,
                    textDecoration: topic.done ? 'line-through' : 'none',
                    transition: 'all 150ms ease',
                  }}>
                    {topic.topic}
                  </span>
                  {topic.done && (
                    <span style={{
                      marginLeft: 'auto', fontSize: 10, fontWeight: 600,
                      color: '#22C55E', background: 'rgba(34,197,94,0.12)',
                      padding: '2px 8px', borderRadius: 999,
                      border: '1px solid rgba(34,197,94,0.25)', flexShrink: 0,
                    }}>Done</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* ── Tab B: Attendance ── */}
      {activeTab === 'attendance' && (
        <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
          <div style={{
            padding: '16px 20px', borderBottom: `1px solid ${s.border}`,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <Users size={16} style={{ color: '#3B7FEB' }} />
            <h2 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Student Attendance</h2>
            <span style={{ fontSize: 12, color: s.textMuted }}>· {attendance.length} students</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: s.tableHeaderBg }}>
                  {['Roll Number', 'Student Name', 'Classes Attended', 'Total Classes', 'Percentage'].map(h => (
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
                {attendance.map((row, i) => {
                  const color = attColor(row.pct)
                  return (
                    <tr key={row.id} style={{
                      background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                      borderBottom: `1px solid ${s.borderSubtle}`,
                      transition: 'background 150ms ease',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                      onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                    >
                      <td style={{ padding: '14px 20px' }}>
                        <span style={{ fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB' }}>{row.roll_no}</span>
                      </td>
                      <td style={{ padding: '14px 20px', fontSize: 14, color: s.textPrimary }}>{row.name}</td>
                      <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }}>{row.attended}</td>
                      <td style={{ padding: '14px 20px', fontSize: 14, color: s.textSecondary }}>{row.total}</td>
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 72, height: 6, borderRadius: 3, background: s.border, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${row.pct}%`, background: color, borderRadius: 3 }} />
                          </div>
                          <span style={{
                            fontSize: 13, fontWeight: 700, color,
                            minWidth: 40,
                          }}>{row.pct}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
