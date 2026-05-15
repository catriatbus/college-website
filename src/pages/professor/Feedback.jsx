import { useState } from 'react'
import { Star, MessageSquare, Quote } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import {
  mockProfessorCourses,
  mockFeedbackQuestionScores,
  feedbackQuestionLabels,
  mockFeedbackRemarks,
} from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

export default function ProfessorFeedback() {
  const { isDark } = useTheme()
  const s = getStyles(isDark)
  const [selectedCourse, setSelectedCourse] = useState(mockProfessorCourses[0].id)

  const scores = mockFeedbackQuestionScores[selectedCourse] || mockFeedbackQuestionScores['c1']
  const remarks = mockFeedbackRemarks[selectedCourse] || mockFeedbackRemarks['c1']
  const avgScore = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)

  function scoreColor(v) {
    return v >= 8 ? '#22C55E' : v >= 6 ? '#F59E0B' : '#EF4444'
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Student Feedback</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          Anonymized feedback from students — no names or roll numbers are shown
        </p>
      </div>

      {/* Course filter */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: '16px 20px', marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: s.textSecondary, marginBottom: 8 }}>
          Filter by Course
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {mockProfessorCourses.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCourse(c.id)}
              style={{
                padding: '6px 14px', borderRadius: 999,
                border: `1px solid ${selectedCourse === c.id ? '#3B7FEB' : s.border}`,
                background: selectedCourse === c.id ? '#3B7FEB' : 'transparent',
                color: selectedCourse === c.id ? 'white' : s.textSecondary,
                fontSize: 12, fontWeight: selectedCourse === c.id ? 600 : 400,
                fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                transition: 'all 150ms ease',
              }}
            >
              {c.code} — {c.name.split(' ').slice(0, 3).join(' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Overall score card */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderLeft: '3px solid #F59E0B', borderRadius: 12,
        padding: 20, marginBottom: 20,
        display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'rgba(245,158,11,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Star size={26} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: s.textMuted, marginBottom: 4 }}>
              Overall Rating
            </p>
            <p style={{ fontSize: 40, fontWeight: 700, color: '#F59E0B', lineHeight: 1 }}>
              {avgScore}
              <span style={{ fontSize: 16, fontWeight: 400, color: s.textMuted }}> / 10</span>
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontSize: 11, color: s.textMuted, marginBottom: 4 }}>Responses</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: s.textPrimary }}>{remarks.length * 6}</p>
          </div>
          <div>
            <p style={{ fontSize: 11, color: s.textMuted, marginBottom: 4 }}>Questions</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: s.textPrimary }}>{scores.length}</p>
          </div>
        </div>
      </div>

      {/* Per-question horizontal bars */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary, marginBottom: 20 }}>Question-wise Scores</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {feedbackQuestionLabels.map((label, i) => {
            const score = scores[i]
            const color = scoreColor(score)
            const pct = (score / 10) * 100
            return (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: s.textPrimary, fontWeight: 500 }}>{label}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color, minWidth: 36, textAlign: 'right' }}>{score}</span>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: s.border, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${pct}%`,
                    background: color, borderRadius: 4,
                    transition: 'width 500ms ease',
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                  <span style={{ fontSize: 10, color: s.textMuted }}>1 — Poor</span>
                  <span style={{ fontSize: 10, color: s.textMuted }}>10 — Excellent</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Anonymous remarks */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <MessageSquare size={16} style={{ color: '#3B7FEB' }} />
          <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary }}>Anonymous Remarks</h2>
          <span style={{
            fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999,
            background: 'rgba(59,127,235,0.12)', color: '#3B7FEB',
            border: '1px solid rgba(59,127,235,0.25)',
          }}>{remarks.length} responses</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {remarks.map((remark, i) => (
            <div key={i} style={{
              padding: '16px 20px', borderRadius: 10,
              background: s.elevated, border: `1px solid ${s.border}`,
              position: 'relative',
            }}>
              <Quote size={20} style={{
                position: 'absolute', top: 12, left: 14,
                color: '#3B7FEB', opacity: 0.3,
              }} />
              <p style={{
                fontSize: 14, color: s.textPrimary, lineHeight: 1.6,
                paddingLeft: 28, fontStyle: 'italic',
              }}>
                {remark}
              </p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 11, color: s.textMuted, marginTop: 16, textAlign: 'center' }}>
          All feedback is completely anonymous. No identifying information is stored or displayed.
        </p>
      </div>
    </div>
  )
}
