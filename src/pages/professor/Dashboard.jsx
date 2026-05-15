import { useNavigate } from 'react-router-dom'
import { BookOpen, Users, BarChart2, AlertTriangle, ArrowRight, Clock } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useSession } from '../../contexts/SessionContext'
import { useAuth } from '../../contexts/AuthContext'
import { mockProfessorCourses, mockReexamStudents, mockUpcomingLectures, mockCourseAttendance } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

function courseAvgAtt(courseId) {
  const rows = mockCourseAttendance[courseId]
  if (!rows || rows.length === 0) return 82
  return Math.round(rows.reduce((s, r) => s + r.pct, 0) / rows.length)
}

export default function ProfessorDashboard() {
  const { isDark } = useTheme()
  const { academicYear, session } = useSession()
  const { profile } = useAuth()
  const navigate = useNavigate()
  const s = getStyles(isDark)

  const totalStudents = mockProfessorCourses.reduce((sum, c) => sum + c.students, 0)
  const pendingReexam = mockReexamStudents.filter(r => r.status === 'Pending').length
  const overallAvgAtt = Math.round(
    mockProfessorCourses.reduce((sum, c) => sum + courseAvgAtt(c.id), 0) / mockProfessorCourses.length
  )

  const statCards = [
    { label: 'Courses Teaching', value: mockProfessorCourses.length, icon: BookOpen,      color: '#3B7FEB', badge: 'This Sem',      route: '/professor/courses' },
    { label: 'Total Students',   value: totalStudents,               icon: Users,         color: '#22C55E', badge: 'Enrolled',      route: '/professor/courses' },
    { label: 'Avg Attendance',   value: `${overallAvgAtt}%`,         icon: BarChart2,     color: overallAvgAtt >= 75 ? '#22C55E' : '#F59E0B', badge: 'All Courses', route: '/professor/courses' },
    { label: 'Re-Exam Pending',  value: pendingReexam,               icon: AlertTriangle, color: '#EF4444', badge: 'Action Needed', route: '/professor/grades' },
  ]

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary, marginBottom: 4 }}>
          Professor Dashboard
        </h1>
        <p style={{ fontSize: 14, color: s.textSecondary }}>
          Welcome, {profile?.name?.split(' ').slice(0, 2).join(' ') || 'Professor'} · AY {academicYear} · {session === 'W' ? 'Winter' : 'Summer'} Semester
        </p>
      </div>

      {/* 2×2 stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 24 }}>
        {statCards.map(card => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              onClick={() => navigate(card.route)}
              style={{
                background: s.cardBg, border: `1px solid ${s.border}`,
                borderLeft: `3px solid ${card.color}`, borderRadius: 12,
                padding: 20, position: 'relative', overflow: 'hidden',
                cursor: 'pointer', transition: 'border-color 150ms ease, box-shadow 150ms ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = card.color
                e.currentTarget.style.boxShadow = `0 4px 20px ${card.color}22`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = s.border
                e.currentTarget.style.borderLeftColor = card.color
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Top-right: badge + icon */}
              <div style={{ position: 'absolute', top: 14, right: 14, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                <span style={{
                  fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 999,
                  background: `${card.color}22`, color: card.color,
                  border: `1px solid ${card.color}40`, whiteSpace: 'nowrap',
                }}>{card.badge}</span>
                <div style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: `${card.color}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={16} style={{ color: card.color }} />
                </div>
              </div>
              <div style={{ paddingRight: 72 }}>
                <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.textSecondary, marginBottom: 8 }}>
                  {card.label}
                </p>
                <p style={{ fontSize: 32, fontWeight: 700, color: s.textPrimary, lineHeight: 1 }}>{card.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* My Courses quick view */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{
          padding: '14px 20px', borderBottom: `1px solid ${s.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={15} style={{ color: '#3B7FEB' }} />
            <h2 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>My Courses This Semester</h2>
          </div>
          <button
            onClick={() => navigate('/professor/courses')}
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 12, fontWeight: 600, color: '#3B7FEB',
              fontFamily: 'Inter, sans-serif', padding: 0,
            }}
          >
            View All <ArrowRight size={12} />
          </button>
        </div>
        {mockProfessorCourses.map((course, i) => {
          const avgAtt = courseAvgAtt(course.id)
          const attColor = avgAtt >= 75 ? '#22C55E' : avgAtt >= 60 ? '#F59E0B' : '#EF4444'
          return (
            <div
              key={course.id}
              onClick={() => navigate(`/professor/courses/${course.id}`)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '12px 20px', cursor: 'pointer',
                borderBottom: i < mockProfessorCourses.length - 1 ? `1px solid ${s.borderSubtle}` : 'none',
                transition: 'background 150ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 500, color: s.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {course.name}
                </p>
                <p style={{ fontSize: 12, color: s.textSecondary, marginTop: 2 }}>{course.code} · {course.students} students</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <div style={{ width: 60, height: 5, borderRadius: 3, background: s.border, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${avgAtt}%`, background: attColor, borderRadius: 3 }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: attColor, minWidth: 36 }}>{avgAtt}%</span>
              </div>
              <ArrowRight size={14} style={{ color: s.textMuted, flexShrink: 0 }} />
            </div>
          )
        })}
      </div>

      {/* Upcoming Lectures */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${s.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Clock size={15} style={{ color: '#3B7FEB' }} />
          <h2 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Upcoming Lectures</h2>
        </div>
        {mockUpcomingLectures.slice(0, 4).map((lec, i) => (
          <div key={lec.id} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '11px 20px',
            borderBottom: i < 3 ? `1px solid ${s.borderSubtle}` : 'none',
            transition: 'background 150ms ease',
          }}
            onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div style={{ flexShrink: 0 }}>
              <div style={{
                background: 'rgba(59,127,235,0.12)', border: '1px solid rgba(59,127,235,0.25)',
                borderRadius: 8, padding: '5px 10px', textAlign: 'center', minWidth: 52,
              }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#3B7FEB', textTransform: 'uppercase' }}>{lec.day}</p>
                <p style={{ fontSize: 11, fontWeight: 500, color: s.textPrimary }}>{lec.date}</p>
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 13, fontWeight: 500, color: s.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lec.course}</p>
              <p style={{ fontSize: 11, color: s.textSecondary, marginTop: 1 }}>{lec.room}</p>
            </div>
            <p style={{ fontSize: 12, fontWeight: 500, color: s.textPrimary, flexShrink: 0 }}>{lec.time}</p>
          </div>
        ))}
      </div>

      {/* Quick nav cards — only the 3 active sections */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
        {[
          { label: 'My Courses',      desc: 'Syllabus tracker & attendance', color: '#3B7FEB', route: '/professor/courses' },
          { label: 'Grade Management', desc: 'Enter marks, re-exam & summer', color: '#22C55E', route: '/professor/grades' },
          { label: 'Student Feedback', desc: 'View anonymized feedback',      color: '#F59E0B', route: '/professor/feedback' },
        ].map(item => (
          <div
            key={item.label}
            onClick={() => navigate(item.route)}
            style={{
              background: s.cardBg, border: `1px solid ${s.border}`,
              borderLeft: `3px solid ${item.color}`, borderRadius: 12,
              padding: '14px 16px', cursor: 'pointer',
              transition: 'border-color 150ms ease, box-shadow 150ms ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = item.color
              e.currentTarget.style.boxShadow = `0 4px 16px ${item.color}22`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = s.border
              e.currentTarget.style.borderLeftColor = item.color
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary, marginBottom: 4 }}>{item.label}</p>
            <p style={{ fontSize: 12, color: s.textSecondary }}>{item.desc}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: item.color }}>Go to section</span>
              <ArrowRight size={11} style={{ color: item.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
