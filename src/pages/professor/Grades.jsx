import { useState } from 'react'
import { Save, Plus, CheckCircle, Lock, AlertTriangle, Sun } from 'lucide-react'
import GradeBadge from '../../components/ui/GradeBadge'
import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { mockProfessorCourses, mockEvaluations, mockCourseAttendance, mockReexamStudents, mockSummerStudents } from '../../lib/mockData'
import { getStyles } from '../../lib/styles'

const GRADE_OPTIONS = [
  { label: 'AA — 10 (Outstanding)', value: 'AA' },
  { label: 'AB — 9  (Excellent)',   value: 'AB' },
  { label: 'BB — 8  (Very Good)',   value: 'BB' },
  { label: 'BC — 7  (Good)',        value: 'BC' },
  { label: 'CC — 6  (Average)',     value: 'CC' },
  { label: 'DD — 5  (Pass)',        value: 'DD' },
  { label: 'FF — 0  (Failed)',      value: 'FF' },
  { label: 'W  — Withheld',         value: 'W'  },
]

function gradeFromMarks(m) {
  if (m >= 90) return 'AA'
  if (m >= 80) return 'AB'
  if (m >= 70) return 'BB'
  if (m >= 60) return 'BC'
  if (m >= 50) return 'CC'
  if (m >= 40) return 'DD'
  return 'FF'
}

const TH = {
  padding: '11px 14px', textAlign: 'left',
  fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
  letterSpacing: '0.05em', color: '#8A8AA8',
  borderBottom: '1px solid #2A2A3C',
  whiteSpace: 'nowrap',
}

// ─────────────────────────────────────────────
// Sub-component: Regular Grades tab
// ─────────────────────────────────────────────
function RegularGrades({ s, isDark, toast }) {
  const [selectedCourse, setSelectedCourse] = useState(mockProfessorCourses[0].id)
  const [submitted, setSubmitted] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)

  function buildData(cid) {
    const base = mockEvaluations[cid] || mockEvaluations['c1']
    return {
      columns: [...base.columns],
      maxMarks: [...base.maxMarks],
      students: base.students.map(st => ({
        ...st, evals: [...st.evals],
        grade: st.grade || gradeFromMarks(st.final || 0),
      })),
    }
  }
  const [data, setData] = useState(() => buildData(mockProfessorCourses[0].id))

  function switchCourse(cid) {
    setSelectedCourse(cid)
    setData(buildData(cid))
  }

  function updateEval(sid, ci, val) {
    setData(prev => {
      const students = prev.students.map(st => {
        if (st.id !== sid) return st
        const evals = [...st.evals]
        evals[ci] = val === '' ? null : Math.min(prev.maxMarks[ci], Math.max(0, Number(val)))
        const total = evals.reduce((a, v) => a + (v || 0), 0)
        const maxTotal = prev.maxMarks.reduce((a, v) => a + v, 0)
        const final = maxTotal > 0 ? Math.round((total / maxTotal) * 100) : 0
        return { ...st, evals, final, grade: gradeFromMarks(final) }
      })
      return { ...prev, students }
    })
  }

  function updateGrade(sid, grade) {
    setData(prev => ({ ...prev, students: prev.students.map(st => st.id === sid ? { ...st, grade } : st) }))
  }

  function updateRemark(sid, remark) {
    setData(prev => ({ ...prev, students: prev.students.map(st => st.id === sid ? { ...st, remark } : st) }))
  }

  function addEvalColumn() {
    setData(prev => ({
      columns: [...prev.columns, `Eval ${prev.columns.length + 1}`],
      maxMarks: [...prev.maxMarks, 10],
      students: prev.students.map(st => ({ ...st, evals: [...st.evals, null] })),
    }))
  }

  const isSubmitted = submitted[selectedCourse]
  const attMap = (mockCourseAttendance[selectedCourse] || mockCourseAttendance['c1'])
    .reduce((acc, r) => { acc[r.id] = r.pct; return acc }, {})

  const inp = {
    padding: '5px 8px', background: s.inputBg,
    border: `1px solid ${s.border}`, borderRadius: 6,
    color: s.textPrimary, fontSize: 13,
    fontFamily: 'Inter, sans-serif', outline: 'none',
    width: 60, textAlign: 'center',
  }

  return (
    <div>
      {/* Course selector + submit */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, padding: '16px 20px', marginBottom: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: s.textSecondary, marginBottom: 8 }}>
              Select Course
            </label>
            <select
              value={selectedCourse}
              onChange={e => switchCourse(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', background: s.inputBg, border: `1px solid ${s.border}`, borderRadius: 8, color: s.textPrimary, fontSize: 14, fontFamily: 'Inter, sans-serif', outline: 'none', cursor: 'pointer' }}
            >
              {mockProfessorCourses.map(c => <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
            </select>
          </div>
          {isSubmitted
            ? <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#22C55E', background: 'rgba(34,197,94,0.12)', padding: '8px 14px', borderRadius: 8, border: '1px solid rgba(34,197,94,0.25)' }}>
                <CheckCircle size={14} /> Submitted
              </span>
            : <button onClick={() => setShowConfirm(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', background: '#22C55E', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = '#16A34A'}
                onMouseLeave={e => e.currentTarget.style.background = '#22C55E'}
              >
                <Lock size={13} /> Submit Grades
              </button>
          }
        </div>

        {/* Submission checklist */}
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${s.border}` }}>
          <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: s.textSecondary, marginBottom: 8 }}>Submission Status</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {mockProfessorCourses.map(c => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 8, background: submitted[c.id] ? 'rgba(34,197,94,0.12)' : s.elevated, border: `1px solid ${submitted[c.id] ? 'rgba(34,197,94,0.3)' : s.border}` }}>
                {submitted[c.id] ? <CheckCircle size={11} style={{ color: '#22C55E' }} /> : <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#F59E0B' }} />}
                <span style={{ fontSize: 12, color: submitted[c.id] ? '#22C55E' : s.textSecondary, fontWeight: 500 }}>{c.code}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grade table */}
      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${s.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>
            {mockProfessorCourses.find(c => c.id === selectedCourse)?.name}
            {isSubmitted && <span style={{ marginLeft: 10, fontSize: 11, color: '#22C55E', fontWeight: 500 }}>— Read Only</span>}
          </h2>
          {!isSubmitted && (
            <button onClick={addEvalColumn} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: 'rgba(59,127,235,0.12)', color: '#3B7FEB', border: '1px solid rgba(59,127,235,0.3)', borderRadius: 8, fontSize: 12, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>
              <Plus size={13} /> Add Evaluation
            </button>
          )}
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                <th style={{ ...TH, minWidth: 120 }}>Roll No.</th>
                <th style={{ ...TH, minWidth: 140 }}>Name</th>
                {data.columns.map((col, i) => (
                  <th key={i} style={{ ...TH, minWidth: 80 }}>
                    {col}
                    <span style={{ display: 'block', fontSize: 10, color: s.textMuted, fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>/{data.maxMarks[i]}</span>
                  </th>
                ))}
                <th style={{ ...TH, minWidth: 70 }}>Final</th>
                <th style={{ ...TH, minWidth: 120 }}>Grade</th>
                <th style={{ ...TH, minWidth: 140 }}>Remark</th>
              </tr>
            </thead>
            <tbody>
              {data.students.map((st, i) => {
                const att = attMap[st.id] || 80
                const lowAtt = att < 75
                return (
                  <tr key={st.id} style={{ background: i % 2 === 0 ? s.rowEven : s.rowOdd, borderBottom: `1px solid ${s.borderSubtle}`, transition: 'background 150ms ease' }}
                    onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                  >
                    <td style={{ padding: '10px 14px' }}><span style={{ fontSize: 12, fontFamily: 'monospace', color: '#3B7FEB' }}>{st.roll_no}</span></td>
                    <td style={{ padding: '10px 14px' }}>
                      <p style={{ fontSize: 13, fontWeight: 500, color: s.textPrimary }}>{st.name}</p>
                      {lowAtt && <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}><AlertTriangle size={10} style={{ color: '#F59E0B' }} /><span style={{ fontSize: 10, color: '#F59E0B' }}>{att}% att.</span></div>}
                    </td>
                    {data.columns.map((_, ci) => (
                      <td key={ci} style={{ padding: '10px 14px' }}>
                        {isSubmitted
                          ? <span style={{ fontSize: 13, color: s.textPrimary }}>{st.evals[ci] ?? '—'}</span>
                          : <input type="number" value={st.evals[ci] ?? ''} onChange={e => updateEval(st.id, ci, e.target.value)} style={inp} min={0} max={data.maxMarks[ci]}
                              onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                              onBlur={e => e.target.style.borderColor = s.border}
                            />
                        }
                      </td>
                    ))}
                    <td style={{ padding: '10px 14px', fontSize: 14, fontWeight: 700, color: s.textPrimary }}>{st.final ?? '—'}</td>
                    <td style={{ padding: '10px 14px' }}>
                      {isSubmitted
                        ? <GradeBadge grade={st.grade} />
                        : <div>
                            <select value={st.grade || ''} onChange={e => updateGrade(st.id, e.target.value)}
                              style={{ padding: '5px 8px', background: s.inputBg, border: `1px solid ${s.border}`, borderRadius: 6, color: s.textPrimary, fontSize: 12, fontFamily: 'Inter, sans-serif', outline: 'none', cursor: 'pointer' }}
                              onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                              onBlur={e => e.target.style.borderColor = s.border}
                            >
                              {GRADE_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                            </select>
                            {lowAtt && st.grade !== 'W' && <p style={{ fontSize: 10, color: '#F59E0B', marginTop: 3 }}>Consider W</p>}
                          </div>
                      }
                    </td>
                    <td style={{ padding: '10px 14px' }}>
                      {isSubmitted
                        ? <span style={{ fontSize: 12, color: s.textSecondary }}>{st.remark || '—'}</span>
                        : <input type="text" value={st.remark} onChange={e => updateRemark(st.id, e.target.value)} placeholder="Optional..."
                            style={{ padding: '5px 8px', background: s.inputBg, border: `1px solid ${s.border}`, borderRadius: 6, color: s.textPrimary, fontSize: 12, fontFamily: 'Inter, sans-serif', outline: 'none', width: 120 }}
                            onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                            onBlur={e => e.target.style.borderColor = s.border}
                          />
                      }
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '14px 20px', borderTop: `1px solid ${s.border}`, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          {isSubmitted
            ? <button onClick={() => toast.info('Correction request sent to department.')} style={{ padding: '8px 16px', background: 'transparent', color: s.textSecondary, border: `1px solid ${s.border}`, borderRadius: 8, fontSize: 13, fontWeight: 500, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>Request Correction</button>
            : <button onClick={() => toast.success('Grades saved!')} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 20px', background: '#3B7FEB', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
                onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
              ><Save size={14} /> Save All</button>
          }
        </div>
      </div>

      {/* Confirm submit dialog */}
      {showConfirm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}>
          <div style={{ width: '100%', maxWidth: 400, margin: '0 16px', background: s.modalBg, border: `1px solid ${s.border}`, borderRadius: 16, padding: 28, boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Lock size={18} style={{ color: '#22C55E' }} />
              <h2 style={{ fontSize: 16, fontWeight: 700, color: s.textPrimary }}>Submit Grade Sheet?</h2>
            </div>
            <p style={{ fontSize: 13, color: s.textSecondary, lineHeight: 1.6, marginBottom: 20 }}>Once submitted, the grade sheet will be locked and sent to the department. You can request a correction if needed.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowConfirm(false)} style={{ flex: 1, height: 40, borderRadius: 8, border: `1px solid ${s.border}`, background: 'transparent', color: s.textSecondary, fontSize: 13, fontWeight: 500, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => { setSubmitted(p => ({ ...p, [selectedCourse]: true })); setShowConfirm(false); toast.success('Grade sheet submitted and locked!') }} style={{ flex: 1, height: 40, borderRadius: 8, border: 'none', background: '#22C55E', color: 'white', fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>Confirm Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// Sub-component: Re-Exam tab
// ─────────────────────────────────────────────
function ReExamTab({ s, toast }) {
  const [reexam, setReexam] = useState(mockReexamStudents)

  function update(id, field, val) {
    setReexam(prev => prev.map(st => {
      if (st.id !== id) return st
      const updated = { ...st, [field]: val }
      if (field === 'new_marks') {
        const m = parseInt(val) || 0
        updated.new_grade = gradeFromMarks(m)
      }
      return updated
    }))
  }

  function save(id) {
    setReexam(prev => prev.map(st => st.id === id ? { ...st, status: 'Evaluated' } : st))
    toast.success('Re-exam marks saved!')
  }

  const inp = { padding: '5px 8px', background: s.inputBg, border: `1px solid ${s.border}`, borderRadius: 6, color: s.textPrimary, fontSize: 13, fontFamily: 'Inter, sans-serif', outline: 'none' }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', borderRadius: 10, marginBottom: 20, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)' }}>
        <AlertTriangle size={15} style={{ color: '#F59E0B', marginTop: 1, flexShrink: 0 }} />
        <p style={{ fontSize: 13, color: '#F59E0B', lineHeight: 1.5 }}>Students below received FF and are eligible for re-examination. Enter new marks and confirm the updated grade.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {reexam.map(st => (
          <div key={st.id} style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderLeft: `3px solid ${st.status === 'Evaluated' ? '#22C55E' : '#F59E0B'}`, borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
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
                <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999, background: st.status === 'Evaluated' ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.12)', color: st.status === 'Evaluated' ? '#22C55E' : '#F59E0B', border: `1px solid ${st.status === 'Evaluated' ? 'rgba(34,197,94,0.3)' : 'rgba(245,158,11,0.3)'}` }}>{st.status}</span>
              </div>
            </div>

            {st.status !== 'Evaluated' ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>New Marks (/100)</label>
                  <input type="number" min={0} max={100} value={st.new_marks ?? ''} onChange={e => update(st.id, 'new_marks', e.target.value)} style={{ ...inp, width: 80 }} onFocus={e => e.target.style.borderColor = '#3B7FEB'} onBlur={e => e.target.style.borderColor = s.border} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Updated Grade</label>
                  <select value={st.new_grade || ''} onChange={e => update(st.id, 'new_grade', e.target.value)} style={{ ...inp, width: 110 }} onFocus={e => e.target.style.borderColor = '#3B7FEB'} onBlur={e => e.target.style.borderColor = s.border}>
                    <option value="">Select</option>
                    {GRADE_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                  </select>
                </div>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Remark</label>
                  <input type="text" value={st.remark} onChange={e => update(st.id, 'remark', e.target.value)} placeholder="Optional observation..." style={{ ...inp, width: '100%' }} onFocus={e => e.target.style.borderColor = '#3B7FEB'} onBlur={e => e.target.style.borderColor = s.border} />
                </div>
                <button onClick={() => save(st.id)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: '#3B7FEB', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
                  onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
                ><Save size={13} /> Save</button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle size={15} style={{ color: '#22C55E' }} />
                <span style={{ fontSize: 13, color: '#22C55E' }}>Evaluated — New marks: {st.new_marks}, Grade: {st.new_grade}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// Sub-component: Summer Term tab
// ─────────────────────────────────────────────
function SummerTab({ s, toast }) {
  const [students, setStudents] = useState(mockSummerStudents.map(st => ({ ...st, evals: [null, null], final: null, grade: null, remark: '' })))
  const cols = ['Summer Mid', 'Summer End']
  const maxM = [30, 70]

  function updateEval(id, ci, val) {
    setStudents(prev => prev.map(st => {
      if (st.id !== id) return st
      const evals = [...st.evals]
      evals[ci] = val === '' ? null : Math.min(maxM[ci], Math.max(0, Number(val)))
      const total = evals.reduce((a, v) => a + (v || 0), 0)
      const maxTotal = maxM.reduce((a, v) => a + v, 0)
      const final = maxTotal > 0 ? Math.round((total / maxTotal) * 100) : 0
      return { ...st, evals, final, grade: gradeFromMarks(final) }
    }))
  }

  const inp = { padding: '5px 8px', background: s.inputBg, border: `1px solid ${s.border}`, borderRadius: 6, color: s.textPrimary, fontSize: 13, fontFamily: 'Inter, sans-serif', outline: 'none' }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', borderRadius: 10, marginBottom: 20, background: 'rgba(59,127,235,0.08)', border: '1px solid rgba(59,127,235,0.2)' }}>
        <Sun size={15} style={{ color: '#3B7FEB', marginTop: 1, flexShrink: 0 }} />
        <p style={{ fontSize: 13, color: '#3B7FEB', lineHeight: 1.5 }}>Students enrolled in the summer term. Enter marks for Summer Mid and Summer End evaluations.</p>
      </div>

      <div style={{ background: s.cardBg, border: `1px solid ${s.border}`, borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${s.border}` }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Summer Term Students</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                <th style={TH}>Roll No.</th>
                <th style={TH}>Name</th>
                <th style={TH}>Course</th>
                {cols.map((col, i) => (
                  <th key={i} style={TH}>{col}<span style={{ display: 'block', fontSize: 10, color: s.textMuted, fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>/{maxM[i]}</span></th>
                ))}
                <th style={TH}>Final</th>
                <th style={TH}>Grade</th>
                <th style={TH}>Remark</th>
              </tr>
            </thead>
            <tbody>
              {students.map((st, i) => (
                <tr key={st.id} style={{ background: i % 2 === 0 ? s.rowEven : s.rowOdd, borderBottom: `1px solid ${s.borderSubtle}` }}>
                  <td style={{ padding: '11px 14px' }}><span style={{ fontSize: 12, fontFamily: 'monospace', color: '#3B7FEB' }}>{st.roll_no}</span></td>
                  <td style={{ padding: '11px 14px', fontSize: 13, fontWeight: 500, color: s.textPrimary }}>{st.name}</td>
                  <td style={{ padding: '11px 14px', fontSize: 12, color: s.textSecondary }}>{st.code}</td>
                  {cols.map((_, ci) => (
                    <td key={ci} style={{ padding: '11px 14px' }}>
                      <input type="number" min={0} max={maxM[ci]} value={st.evals[ci] ?? ''} onChange={e => updateEval(st.id, ci, e.target.value)} style={{ ...inp, width: 64, textAlign: 'center' }} onFocus={e => e.target.style.borderColor = '#3B7FEB'} onBlur={e => e.target.style.borderColor = s.border} />
                    </td>
                  ))}
                  <td style={{ padding: '11px 14px', fontSize: 14, fontWeight: 700, color: s.textPrimary }}>{st.final ?? '—'}</td>
                  <td style={{ padding: '11px 14px' }}>
                    <select value={st.grade || ''} onChange={e => setStudents(prev => prev.map(r => r.id === st.id ? { ...r, grade: e.target.value } : r))} style={{ ...inp, width: 70 }} onFocus={e => e.target.style.borderColor = '#3B7FEB'} onBlur={e => e.target.style.borderColor = s.border}>
                      <option value="">—</option>
                      {GRADE_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.value}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '11px 14px' }}>
                    <input type="text" value={st.remark} onChange={e => setStudents(prev => prev.map(r => r.id === st.id ? { ...r, remark: e.target.value } : r))} placeholder="Optional..." style={{ ...inp, width: 120 }} onFocus={e => e.target.style.borderColor = '#3B7FEB'} onBlur={e => e.target.style.borderColor = s.border} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '14px 20px', borderTop: `1px solid ${s.border}`, display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={() => toast.success('Summer term grades saved!')} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 20px', background: '#3B7FEB', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#4D8FFF'}
            onMouseLeave={e => e.currentTarget.style.background = '#3B7FEB'}
          ><Save size={14} /> Save All</button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// Main export: Grades page with top-level tabs
// ─────────────────────────────────────────────
export default function ProfessorGrades() {
  const { isDark } = useTheme()
  const toast = useToast()
  const s = getStyles(isDark)
  const [activeTab, setActiveTab] = useState('regular')

  const tabs = [
    { id: 'regular', label: 'Grade Entry' },
    { id: 'reexam',  label: 'Re-Exam' },
    { id: 'summer',  label: 'Summer Term' },
  ]

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Grade Management</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>Enter marks, assign grades, and manage re-exams</p>
      </div>

      {/* Top-level tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '7px 20px', borderRadius: 999,
              border: activeTab === tab.id ? 'none' : `1px solid ${s.border}`,
              background: activeTab === tab.id ? '#3B7FEB' : 'transparent',
              color: activeTab === tab.id ? 'white' : s.textSecondary,
              fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400,
              fontFamily: 'Inter, sans-serif', cursor: 'pointer',
              transition: 'all 150ms ease',
            }}
            onMouseEnter={e => { if (activeTab !== tab.id) e.currentTarget.style.borderColor = '#3B7FEB' }}
            onMouseLeave={e => { if (activeTab !== tab.id) e.currentTarget.style.borderColor = s.border }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'regular' && <RegularGrades s={s} isDark={isDark} toast={toast} />}
      {activeTab === 'reexam'  && <ReExamTab s={s} toast={toast} />}
      {activeTab === 'summer'  && <SummerTab s={s} toast={toast} />}
    </div>
  )
}
