import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Users, TrendingUp, ArrowRight } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { mockProfessorCourses, mockCourseAttendance } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

// Attendance % per course (avg of all students)
function courseAvgAttendance(courseId) {
  const rows = mockCourseAttendance[courseId]
  if (!rows || rows.length === 0) return 82
  return Math.round(rows.reduce((s, r) => s + r.pct, 0) / rows.length)
}

function AttBar({ pct }) {
  const color = pct >= 75 ? '#22C55E' : pct >= 60 ? '#F59E0B' : '#EF4444'
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: '#8A8AA8' }}>Avg Attendance</span>
        <span style={{ fontSize: 12, fontWeight: 600, color }}>{pct}%</span>
      </div>
      <div style={{ height: 5, borderRadius: 3, background: '#2A2A3C', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 3, transition: 'width 400ms ease' }} />
      </div>
    </div>
  )
}

export default function ProfessorCourses() {
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const s = getStyles(isDark)

  const totalStudents = mockProfessorCourses.reduce((sum, c) => sum + c.students, 0)
  const overallAvgAtt = Math.round(
    mockProfessorCourses.reduce((sum, c) => sum + courseAvgAttendance(c.id), 0) / mockProfessorCourses.length
  )

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>My Courses</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          Current semester — {mockProfessorCourses.length} courses assigned
        </p>
      </div>

      {/* Summary card */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderLeft: '3px solid #3B7FEB', borderRadius: 12,
        padding: 20, marginBottom: 24,
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 20,
      }}>
        {[
          { label: 'Courses Teaching', value: mockProfessorCourses.length, icon: BookOpen, color: '#3B7FEB' },
          { label: 'Total Students',   value: totalStudents,               icon: Users,    color: '#22C55E' },
          { label: 'Avg Attendance',   value: `${overallAvgAtt}%`,         icon: TrendingUp, color: overallAvgAtt >= 75 ? '#22C55E' : '#F59E0B' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, flexShrink: 0,
              background: `${item.color}22`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <item.icon size={18} style={{ color: item.color }} />
            </div>
            <div>
              <p style={{ fontSize: 11, color: s.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                {item.label}
              </p>
              <p style={{ fontSize: 22, fontWeight: 700, color: s.textPrimary, lineHeight: 1.2 }}>{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Course cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {mockProfessorCourses.map(course => {
          const avgAtt = courseAvgAttendance(course.id)
          const attColor = avgAtt >= 75 ? '#22C55E' : avgAtt >= 60 ? '#F59E0B' : '#EF4444'
          return (
            <div
              key={course.id}
              style={{
                background: s.cardBg, border: `1px solid ${s.border}`,
                borderRadius: 12, padding: 20, cursor: 'pointer',
                transition: 'border-color 150ms ease, box-shadow 150ms ease',
              }}
              onClick={() => navigate(`/professor/courses/${course.id}`)}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#3B7FEB'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(59,127,235,0.12)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = s.border
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12, gap: 8 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary, lineHeight: 1.3, marginBottom: 4 }}>
                    {course.name}
                  </h3>
                  <p style={{ fontSize: 12, color: s.textSecondary }}>{course.code} · {course.credits} Credits</p>
                </div>
                <span style={{
                  fontSize: 11, padding: '2px 8px', borderRadius: 999, flexShrink: 0,
                  background: course.type === 'Core' ? 'rgba(59,127,235,0.12)' : 'rgba(245,158,11,0.12)',
                  color: course.type === 'Core' ? '#3B7FEB' : '#F59E0B',
                  border: `1px solid ${course.type === 'Core' ? 'rgba(59,127,235,0.25)' : 'rgba(245,158,11,0.25)'}`,
                  fontWeight: 600,
                }}>{course.type}</span>
              </div>

              {/* Students */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                <Users size={13} style={{ color: s.textMuted }} />
                <span style={{ fontSize: 13, color: s.textSecondary }}>{course.students} students enrolled</span>
              </div>

              {/* Attendance bar */}
              <AttBar pct={avgAtt} />

              {/* Open link */}
              <div style={{
                marginTop: 14, paddingTop: 14, borderTop: `1px solid ${s.borderSubtle}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#3B7FEB' }}>Open Course</span>
                <ArrowRight size={14} style={{ color: '#3B7FEB' }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
