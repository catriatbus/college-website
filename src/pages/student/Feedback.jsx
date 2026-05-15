import { useState } from 'react'
import { Send, X, CheckCircle, Lock, MessageSquare } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { mockFeedbackCourses, feedbackQuestions } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

/* ── Feedback Modal ── */
function FeedbackModal({ course, onClose, onSubmit, isDark }) {
  const s = getStyles(isDark)
  const [ratings, setRatings] = useState(
    Object.fromEntries(feedbackQuestions.map((_, i) => [i, 5]))
  )
  const [remarks, setRemarks] = useState('')

  const avgRating = (
    Object.values(ratings).reduce((sum, v) => sum + v, 0) / feedbackQuestions.length
  ).toFixed(1)

  function handleSubmit() {
    onSubmit(course.id, ratings, remarks)
    onClose()
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(4px)',
      }}
      className="md:items-center"
    >
      <div
        style={{
          width: '100%', maxWidth: 520,
          maxHeight: '92vh', overflowY: 'auto',
          background: isDark ? '#1E1E2A' : '#FFFFFF',
          border: `1px solid ${s.border}`,
          borderRadius: '16px 16px 0 0',
          padding: 28,
          boxShadow: '0 -8px 48px rgba(0,0,0,0.5)',
        }}
        className="md:rounded-2xl"
      >
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <p style={{
            fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.1em', color: s.textMuted, marginBottom: 10,
          }}>
            Evaluating Course
          </p>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: s.textPrimary, marginBottom: 4, lineHeight: 1.3 }}>
                {course.code} — {course.name}
              </h2>
              <p style={{ fontSize: 14, color: s.textSecondary }}>{course.professor}</p>
            </div>
            <button
              onClick={onClose}
              style={{
                padding: 6, borderRadius: 8, border: 'none', cursor: 'pointer',
                background: 'transparent', color: s.textSecondary, flexShrink: 0,
                transition: 'background 150ms ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = s.border}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Anonymity notice */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 10,
          padding: '12px 14px', borderRadius: 8,
          background: isDark ? '#16161F' : '#F0F4FF',
          border: `1px solid ${s.border}`,
          marginBottom: 24,
        }}>
          <Lock size={14} style={{ color: '#3B7FEB', marginTop: 1, flexShrink: 0 }} />
          <p style={{ fontSize: 13, fontStyle: 'italic', color: s.textSecondary, lineHeight: 1.5 }}>
            Your feedback is completely anonymous. Responses are aggregated and shared with faculty only after the semester ends.
          </p>
        </div>

        {/* Questions with sliders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {feedbackQuestions.map((question, i) => {
            const val = ratings[i]
            const fillPct = ((val - 1) / 9) * 100
            return (
              <div key={i}>
                {/* Question + rating number */}
                <div style={{
                  display: 'flex', alignItems: 'flex-start',
                  justifyContent: 'space-between', marginBottom: 12, gap: 12,
                }}>
                  <p style={{ fontSize: 14, color: s.textPrimary, flex: 1, lineHeight: 1.5 }}>
                    <span style={{ fontSize: 12, color: s.textMuted, marginRight: 6 }}>{i + 1}.</span>
                    {question}
                  </p>
                  <span style={{
                    fontSize: 22, fontWeight: 700, color: '#3B7FEB',
                    flexShrink: 0, minWidth: 32, textAlign: 'right',
                  }}>
                    {val}
                  </span>
                </div>
                {/* Slider */}
                <input
                  type="range"
                  min={1} max={10}
                  value={val}
                  onChange={e => setRatings(prev => ({ ...prev, [i]: parseInt(e.target.value) }))}
                  style={{
                    width: '100%',
                    background: `linear-gradient(to right, #3B7FEB ${fillPct}%, ${isDark ? '#2A2A3C' : '#E5E7EB'} ${fillPct}%)`,
                  }}
                />
                {/* Labels */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: s.textMuted }}>1 — POOR</span>
                  <span style={{ fontSize: 11, color: s.textMuted }}>10 — EXCELLENT</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Remarks */}
        <div style={{ marginTop: 28 }}>
          <label style={{
            display: 'block', fontSize: 11, fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.05em',
            color: s.textSecondary, marginBottom: 8,
          }}>
            Additional Remarks (Optional)
          </label>
          <textarea
            value={remarks}
            onChange={e => setRemarks(e.target.value)}
            rows={3}
            placeholder="Share any additional thoughts about this course..."
            style={{
              width: '100%', padding: '10px 14px',
              background: isDark ? '#16161F' : '#F9FAFB',
              border: `1px solid ${s.border}`,
              borderRadius: 8, color: s.textPrimary, fontSize: 13,
              fontFamily: 'Inter, sans-serif', outline: 'none', resize: 'none',
              transition: 'border-color 150ms ease',
            }}
            onFocus={e => e.target.style.borderColor = '#3B7FEB'}
            onBlur={e => e.target.style.borderColor = s.border}
          />
        </div>

        {/* Overall rating display */}
        <div style={{
          marginTop: 16, padding: '12px 16px', borderRadius: 8,
          background: isDark ? '#16161F' : '#F0F4FF',
          border: `1px solid ${s.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 13, color: s.textSecondary }}>Overall Rating</span>
          <span style={{ fontSize: 22, fontWeight: 700, color: '#3B7FEB' }}>{avgRating} / 10</span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 13, color: s.textMuted, fontFamily: 'Inter, sans-serif', padding: 0,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              flex: 1, height: 48,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              background: '#22C55E', color: 'white',
              border: 'none', borderRadius: 8,
              fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
              transition: 'background 150ms ease',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#16A34A'}
            onMouseLeave={e => e.currentTarget.style.background = '#22C55E'}
          >
            <Send size={15} /> Submit Feedback
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Main Page ── */
export default function StudentFeedback() {
  const { isDark } = useTheme()
  const toast = useToast()
  const [courses, setCourses] = useState(mockFeedbackCourses)
  const [activeCourse, setActiveCourse] = useState(null)
  const s = getStyles(isDark)

  function handleSubmit(courseId) {
    setCourses(prev => prev.map(c => c.id === courseId ? { ...c, submitted: true } : c))
    toast.success('Feedback submitted successfully!')
  }

  const pending = courses.filter(c => !c.submitted)
  const submitted = courses.filter(c => c.submitted)

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Course Feedback</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          {pending.length} course{pending.length !== 1 ? 's' : ''} pending feedback
        </p>
      </div>

      {/* Pending courses */}
      {pending.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <p style={{
            fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.06em', color: s.textSecondary, marginBottom: 12,
          }}>
            Pending ({pending.length})
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {pending.map(course => (
              <div
                key={course.id}
                style={{
                  background: s.cardBg, border: `1px solid ${s.border}`,
                  borderRadius: 12, padding: 20,
                  transition: 'border-color 150ms ease',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#3B7FEB'}
                onMouseLeave={e => e.currentTarget.style.borderColor = s.border}
              >
                <span style={{
                  display: 'inline-flex', padding: '3px 10px', borderRadius: 999,
                  fontSize: 11, fontWeight: 600,
                  background: 'rgba(59,127,235,0.15)', color: '#3B7FEB',
                  border: '1px solid rgba(59,127,235,0.25)', marginBottom: 12,
                }}>
                  {course.code}
                </span>
                <h3 style={{
                  fontSize: 15, fontWeight: 600, color: s.textPrimary,
                  marginBottom: 6, lineHeight: 1.3,
                }}>
                  {course.name}
                </h3>
                <p style={{ fontSize: 13, color: s.textSecondary, marginBottom: 16 }}>
                  {course.professor}
                </p>
                <button
                  onClick={() => setActiveCourse(course)}
                  style={{
                    width: '100%', padding: '9px 0',
                    background: 'transparent', color: '#3B7FEB',
                    border: '1px solid #3B7FEB', borderRadius: 8,
                    fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(59,127,235,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  Give Feedback →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submitted courses */}
      {submitted.length > 0 && (
        <div>
          <p style={{
            fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.06em', color: s.textSecondary, marginBottom: 12,
          }}>
            Submitted ({submitted.length})
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {submitted.map(course => (
              <div
                key={course.id}
                style={{
                  background: s.cardBg, border: `1px solid ${s.border}`,
                  borderRadius: 12, padding: '14px 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  opacity: 0.75,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                    background: 'rgba(34,197,94,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <CheckCircle size={16} style={{ color: '#22C55E' }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>{course.name}</p>
                    <p style={{ fontSize: 12, color: s.textSecondary }}>{course.code} · {course.professor}</p>
                  </div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 500, color: '#22C55E', flexShrink: 0 }}>
                  Submitted ✓
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {pending.length === 0 && submitted.length === 0 && (
        <div style={{ textAlign: 'center', padding: '80px 0', color: s.textMuted }}>
          <MessageSquare size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
          <p style={{ fontSize: 14 }}>No feedback forms available</p>
        </div>
      )}

      {/* Feedback modal */}
      {activeCourse && (
        <FeedbackModal
          course={activeCourse}
          onClose={() => setActiveCourse(null)}
          onSubmit={handleSubmit}
          isDark={isDark}
        />
      )}
    </div>
  )
}
