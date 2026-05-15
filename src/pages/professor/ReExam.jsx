import { useState } from 'react'
import { Save, AlertTriangle, CheckCircle, Sun } from 'lucide-react'
import GradeBadge from '../../components/ui/GradeBadge'
import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { mockReexamStudents, mockSummerStudents, mockProfessorCourses } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

const GRADE_OPTIONS = ['AA','AB','BB','BC','CC','DD','FF','W']

export default function ProfessorReExam() {
  const { isDark } = useTheme()
  const toast = useToast()
  const s = getStyles(isDark)

  const [activeTab, setActiveTab] = useState('reexam')
  const [reexam, setReexam] = useState(mockReexamStudents)
  const [summer, setSummer] = useState(mockSummerStudents.map(st => ({
    ...st,
    evals: [null, null],
    final: null,
    grade: null,
    remark: '',
  })))
  const [summerCols] = useState(['Summer Mid', 'Summer End'])
  const [summerMax] = useState([30, 70])

  function updateReexam(id, field, val) {
    setReexam(prev => prev.map(st => {
      if (st.id !== id) return st
      const updated = { ...st, [field]: val }
      if (field === 'new_marks') {
        const m = parseInt(val) || 0
        updated.new_grade = m >= 80 ? 'AB' : m >= 70 ? 'BB' : m >= 60 ? 'BC' : m >= 50 ? 'CC' : m >= 40 ? 'DD' : 'FF'
      }
      return updated
    }))
  }

  function saveReexam(id) {
    setReexam(prev => prev.map(st => st.id === id ? { ...st, status: 'Evaluated' } : st))
    toast.success('Re-exam marks saved!')
  }

  function updateSummerEval(id, ci, val) {
    setSummer(prev => prev.map(st => {
      if (st.id !== id) return st
      const evals = [...st.evals]
      evals[ci] = val === '' ? null : Math.min(summerMax[ci], Math.max(0, Number(val)))
      const total = evals.reduce((s, v) => s + (v || 0), 0)
      const maxTotal = summerMax.reduce((s, v) => s + v, 0)
      const final = Math.round((total / maxTotal) * 100)
      const grade = final >= 80 ? 'AB' : final >= 70 ? 'BB' : final >= 60 ? 'BC' : final >= 50 ? 'CC' : final >= 40 ? 'DD' : 'FF'
      return { ...st, evals, final, grade }
    }))
  }

  function updateSummerGrade(id, grade) {
    setSummer(prev => prev.map(st => st.id === id ? { ...st, grade } : st))
  }

  const inputSt = {
    padding: '5px 8px', background: s.inputBg,
    border: `1px solid ${s.border}`, borderRadius: 6,
    color: s.textPrimary, fontSize: 13,
    fontFamily: 'Inter, sans-serif', outline: 'none',
  }

  const tabs = [
    { id: 'reexam',  label: 'Re-Exam Management' },
    { id: 'summer',  label: 'Summer Term' },
  ]

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Re-Exam & Summer Term</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          Manage re-examinations and summer term evaluations
        </p>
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

      {/* ── Re-Exam Tab ── */}
      {activeTab === 'reexam' && (
        <div>
          {/* Info banner */}
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
            padding: '12px 16px', borderRadius: 10, marginBottom: 20,
            background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)',
          }}>
            <AlertTriangle size={15} style={{ color: '#F59E0B', marginTop: 1, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: '#F59E0B', lineHeight: 1.5 }}>
              Students listed below received an FF grade and are eligible for re-examination. Enter new marks and confirm the updated grade.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {reexam.map(st => (
              <div key={st.id} style={{
                background: s.cardBg, border: `1px solid ${s.border}`,
                borderLeft: `3px solid ${st.status === 'Evaluated' ? '#22C55E' : '#F59E0B'}`,
                borderRadius: 12, padding: 20,
              }}>
                {/* Top row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB' }}>{st.roll_no}</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>{st.name}</span>
                    </div>
                    <p style={{ fontSize: 12, color: s.textSecondary }}>{st.course} · {st.code}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ fontSize: 10, color: s.textMuted, marginBottom: 2 }}>PREV MARKS</p>
                      <p style={{ fontSize: 16, fontWeight: 700, color: '#EF4444' }}>{st.prev_marks}</p>
                    </div>
                    <GradeBadge grade={st.prev_grade} />
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999,
                      background: st.status === 'Evaluated' ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.12)',
                      color: st.status === 'Evaluated' ? '#22C55E' : '#F59E0B',
                      border: `1px solid ${st.status === 'Evaluated' ? 'rgba(34,197,94,0.3)' : 'rgba(245,158,11,0.3)'}`,
                    }}>{st.status}</span>
                  </div>
                </div>

                {/* Input row */}
                {st.status !== 'Evaluated' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 16 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        New Marks (/100)
                      </label>
                      <input
                        type="number" min={0} max={100}
                        value={st.new_marks ?? ''}
                        onChange={e => updateReexam(st.id, 'new_marks', e.target.value)}
                        style={{ ...inputSt, width: 80 }}
                        onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                        onBlur={e => e.target.style.borderColor = s.border}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Updated Grade
                      </label>
                      <select
                        value={st.new_grade || ''}
                        onChange={e => updateReexam(st.id, 'new_grade', e.target.value)}
                        style={{ ...inputSt, width: 100 }}
                        onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                        onBlur={e => e.target.style.borderColor = s.border}
                      >
                        <option value="">Select</option>
                        {GRADE_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Remark
                      </label>
                      <input
                        type="text"
                        value={st.remark}
                        onChange={e => updateReexam(st.id, 'remark', e.target.value)}
                        placeholder="Optional observation..."
                        style={{ ...inputSt, width: '100%' }}
                        onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                        onBlur={e => e.target.style.borderColor = s.border}
                      />
                    </div>
                    <button
                      onClick={() => saveReexam(st.id)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '8px 16px', background: '#3B7FEB', color: 'white',
                        border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600,
                        fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                        transition: 'background 150ms ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
                      onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
                    >
                      <Save size={13} /> Save
                    </button>
                  </div>
                )}

                {st.status === 'Evaluated' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <CheckCircle size={16} style={{ color: '#22C55E' }} />
                    <span style={{ fontSize: 13, color: '#22C55E' }}>
                      Evaluated — New marks: {st.new_marks}, Grade: {st.new_grade}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Summer Term Tab ── */}
      {activeTab === 'summer' && (
        <div>
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
            padding: '12px 16px', borderRadius: 10, marginBottom: 20,
            background: 'rgba(59,127,235,0.08)', border: '1px solid rgba(59,127,235,0.2)',
          }}>
            <Sun size={15} style={{ color: '#3B7FEB', marginTop: 1, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: '#3B7FEB', lineHeight: 1.5 }}>
              Students enrolled in the summer term for your courses. Enter marks for Summer Mid and Summer End evaluations.
            </p>
          </div>

          <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: `1px solid ${s.border}` }}>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Summer Term Students</h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
                <thead>
                  <tr style={{ background: s.tableHeaderBg }}>
                    <th style={thSt2(s)}>Roll No.</th>
                    <th style={thSt2(s)}>Name</th>
                    <th style={thSt2(s)}>Course</th>
                    {summerCols.map((col, i) => (
                      <th key={i} style={thSt2(s)}>
                        {col}
                        <span style={{ display: 'block', fontSize: 10, color: s.textMuted, fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                          /{summerMax[i]}
                        </span>
                      </th>
                    ))}
                    <th style={thSt2(s)}>Final</th>
                    <th style={thSt2(s)}>Grade</th>
                    <th style={thSt2(s)}>Remark</th>
                  </tr>
                </thead>
                <tbody>
                  {summer.map((st, i) => (
                    <tr key={st.id} style={{
                      background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                      borderBottom: `1px solid ${s.borderSubtle}`,
                    }}>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ fontSize: 12, fontFamily: 'monospace', color: '#3B7FEB' }}>{st.roll_no}</span>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500, color: s.textPrimary }}>{st.name}</td>
                      <td style={{ padding: '12px 16px', fontSize: 12, color: s.textSecondary }}>{st.code}</td>
                      {summerCols.map((_, ci) => (
                        <td key={ci} style={{ padding: '12px 16px' }}>
                          <input
                            type="number" min={0} max={summerMax[ci]}
                            value={st.evals[ci] ?? ''}
                            onChange={e => updateSummerEval(st.id, ci, e.target.value)}
                            style={{ ...inputSt, width: 64, textAlign: 'center' }}
                            onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                            onBlur={e => e.target.style.borderColor = s.border}
                          />
                        </td>
                      ))}
                      <td style={{ padding: '12px 16px', fontSize: 14, fontWeight: 700, color: s.textPrimary }}>
                        {st.final ?? '—'}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <select
                          value={st.grade || ''}
                          onChange={e => updateSummerGrade(st.id, e.target.value)}
                          style={{ ...inputSt, width: 70 }}
                          onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                          onBlur={e => e.target.style.borderColor = s.border}
                        >
                          <option value="">—</option>
                          {GRADE_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <input
                          type="text"
                          value={st.remark}
                          onChange={e => setSummer(prev => prev.map(s => s.id === st.id ? { ...s, remark: e.target.value } : s))}
                          placeholder="Optional..."
                          style={{ ...inputSt, width: 120 }}
                          onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                          onBlur={e => e.target.style.borderColor = s.border}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: '14px 20px', borderTop: `1px solid ${s.border}`, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => toast.success('Summer term grades saved!')}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '9px 20px', background: '#3B7FEB', color: 'white',
                  border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600,
                  fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                  transition: 'background 150ms ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
                onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
              >
                <Save size={14} /> Save All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function thSt2(s) {
  return {
    padding: '12px 16px', textAlign: 'left',
    fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
    letterSpacing: '0.05em', color: s.tableHeaderText,
    borderBottom: `1px solid ${s.border}`,
    whiteSpace: 'nowrap',
  }
}
