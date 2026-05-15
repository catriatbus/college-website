import { useState, useRef } from 'react'
import { Printer, TrendingUp, AlertTriangle, BookOpen, Medal } from 'lucide-react'
import GradeBadge from '../../components/ui/GradeBadge'
import { useTheme } from '../../contexts/ThemeContext'
import { useSession } from '../../contexts/SessionContext'
import { useAuth } from '../../contexts/AuthContext'
import { mockGrades } from '../../lib/mockData'
import { calculateSGPA } from '../../lib/utils'
import { getStyles } from '../../lib/styles'

const ACADEMIC_YEARS = ['2024-25', '2023-24', '2022-23']
const SESSIONS = ['W', 'S']

export default function StudentGrades() {
  const { isDark } = useTheme()
  const { academicYear: ctxYear, session: ctxSession } = useSession()
  const { profile } = useAuth()
  const [filterYear, setFilterYear] = useState(ctxYear || '2024-25')
  const [filterSession, setFilterSession] = useState(ctxSession || 'W')
  const [printing, setPrinting] = useState(false)
  const gradeCardRef = useRef(null)
  const s = getStyles(isDark)

  const sgpa = parseFloat(calculateSGPA(mockGrades))
  const cgpa = 8.61
  const totalCredits = mockGrades.reduce((sum, g) => sum + g.credits, 0)
  const totalPoints = mockGrades.reduce((sum, g) => sum + g.points * g.credits, 0)

  const selectSt = {
    padding: '9px 12px', background: s.inputBg,
    border: `1px solid ${s.border}`, borderRadius: 8,
    color: s.textPrimary, fontSize: 13,
    fontFamily: 'Inter, sans-serif', outline: 'none', cursor: 'pointer',
  }

  async function handlePrint() {
    setPrinting(true)
    try {
      const { default: jsPDF } = await import('jspdf')
      const { default: html2canvas } = await import('html2canvas')
      if (!gradeCardRef.current) return
      const canvas = await html2canvas(gradeCardRef.current, {
        scale: 2,
        backgroundColor: isDark ? '#0D0D14' : '#F5F7FA',
        useCORS: true,
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`grade-card-${profile?.roll_no || 'vnit'}.pdf`)
    } catch (err) {
      console.error('Print error:', err)
    } finally {
      setPrinting(false)
    }
  }

  return (
    <div ref={gradeCardRef}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: s.textPrimary }}>Grades Viewer</h1>
        <p style={{ fontSize: 14, color: s.textSecondary, marginTop: 4 }}>
          Academic performance and grade records
        </p>
      </div>

      {/* Filter card */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderRadius: 12, padding: '16px 20px', marginBottom: 20,
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 16 }}>
          <div>
            <label style={{
              display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary,
              marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>
              Academic Year
            </label>
            <select
              value={filterYear}
              onChange={e => setFilterYear(e.target.value)}
              style={selectSt}
              onFocus={e => e.target.style.borderColor = '#3B7FEB'}
              onBlur={e => e.target.style.borderColor = s.border}
            >
              {ACADEMIC_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div>
            <label style={{
              display: 'block', fontSize: 11, fontWeight: 600, color: s.textSecondary,
              marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>
              Session
            </label>
            <select
              value={filterSession}
              onChange={e => setFilterSession(e.target.value)}
              style={selectSt}
              onFocus={e => e.target.style.borderColor = '#3B7FEB'}
              onBlur={e => e.target.style.borderColor = s.border}
            >
              {SESSIONS.map(s => (
                <option key={s} value={s}>{s === 'W' ? 'Winter' : 'Summer'}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handlePrint}
            disabled={printing}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '9px 16px', borderRadius: 8,
              border: `1px solid ${s.border}`,
              background: s.elevated, color: s.textPrimary,
              fontSize: 13, fontWeight: 500, fontFamily: 'Inter, sans-serif',
              cursor: printing ? 'not-allowed' : 'pointer',
              opacity: printing ? 0.7 : 1,
              transition: 'background 150ms ease',
            }}
            onMouseEnter={e => { if (!printing) e.currentTarget.style.background = s.border }}
            onMouseLeave={e => e.currentTarget.style.background = s.elevated}
          >
            <Printer size={15} />
            {printing ? 'Generating…' : 'Print Grade Card'}
          </button>
        </div>
      </div>

      {/* SGPA + CGPA cards */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 16, marginBottom: 20,
      }}>
        {/* SGPA */}
        <div style={{
          background: s.cardBg, border: `1px solid ${s.border}`,
          borderLeft: '3px solid #22C55E', borderRadius: 12,
          padding: 24, position: 'relative', overflow: 'hidden',
        }}>
          <p style={{
            fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.06em', color: s.textSecondary, marginBottom: 10,
          }}>
            Current SGPA
          </p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginBottom: 8 }}>
            <p style={{ fontSize: 56, fontWeight: 700, color: '#22C55E', lineHeight: 1 }}>
              {sgpa}
            </p>
            <div style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#22C55E' }}>
                <TrendingUp size={12} />
                <span>+0.4 from last semester</span>
              </div>
            </div>
          </div>
          {/* Faded watermark */}
          <div style={{
            position: 'absolute', right: 8, bottom: -12,
            fontSize: 100, fontWeight: 900, color: '#22C55E',
            opacity: 0.05, lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
          }}>
            A
          </div>
        </div>

        {/* CGPA */}
        <div style={{
          background: s.cardBg, border: `1px solid ${s.border}`,
          borderLeft: '3px solid #F59E0B', borderRadius: 12,
          padding: 24, position: 'relative', overflow: 'hidden',
        }}>
          <p style={{
            fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.06em', color: s.textSecondary, marginBottom: 10,
          }}>
            Aggregate CGPA
          </p>
          <p style={{ fontSize: 56, fontWeight: 700, color: '#F59E0B', lineHeight: 1, marginBottom: 8 }}>
            {cgpa}
          </p>
          <p style={{ fontSize: 12, color: s.textMuted }}>Class Rank: 14 / 120</p>
          {/* Faded watermark */}
          <div style={{
            position: 'absolute', right: 8, bottom: -12,
            fontSize: 100, fontWeight: 900, color: '#F59E0B',
            opacity: 0.05, lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
          }}>
            B
          </div>
        </div>
      </div>

      {/* Academic Performance Details */}
      <div style={{
        background: s.cardBg, border: `1px solid ${s.border}`,
        borderRadius: 12, overflow: 'hidden', marginBottom: 20,
      }}>
        <div style={{
          padding: '16px 20px', borderBottom: `1px solid ${s.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 8,
        }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: s.textPrimary }}>
            Academic Performance Details
          </h2>
          <span style={{
            fontSize: 12, fontWeight: 500, padding: '3px 10px',
            background: 'rgba(59,127,235,0.15)', color: '#3B7FEB',
            border: '1px solid rgba(59,127,235,0.25)', borderRadius: 999,
          }}>
            {mockGrades.length} Courses Registered
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: s.tableHeaderBg }}>
                {['Course Code', 'Course Name', 'Credits', 'Marks', 'Grade', 'Points'].map(h => (
                  <th key={h} style={{
                    padding: '12px 20px', textAlign: 'left',
                    fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
                    letterSpacing: '0.05em', color: s.tableHeaderText,
                    borderBottom: `1px solid ${s.border}`,
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockGrades.map((g, i) => (
                <tr
                  key={g.id}
                  style={{
                    background: i % 2 === 0 ? s.rowEven : s.rowOdd,
                    borderBottom: `1px solid ${s.borderSubtle}`,
                    transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = s.rowHover}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? s.rowEven : s.rowOdd}
                >
                  <td style={{ padding: '14px 20px' }}>
                    <span
                      style={{ fontSize: 13, fontFamily: 'monospace', color: '#3B7FEB', cursor: 'pointer' }}
                      onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                    >
                      {g.course_code}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, color: s.textPrimary }}>
                    {g.course_name}
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: s.textSecondary }}>
                    {g.credits}
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 500, color: s.textPrimary }}>
                    {g.marks}
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <GradeBadge grade={g.grade} />
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 600, color: '#3B7FEB' }}>
                    {g.points}
                  </td>
                </tr>
              ))}
              {/* Semester total row */}
              <tr style={{ background: s.elevated }}>
                <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: s.textPrimary }} colSpan={2}>
                  Semester Total
                </td>
                <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: s.textPrimary }}>
                  {totalCredits}
                </td>
                <td style={{ padding: '14px 20px', fontSize: 14, color: s.textMuted }}>—</td>
                <td style={{ padding: '14px 20px', fontSize: 13, fontWeight: 600, color: '#22C55E' }}>
                  SGPA: {sgpa}
                </td>
                <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: '#3B7FEB' }}>
                  {totalPoints}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom status cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {/* Backlogs */}
        <div style={{
          background: s.cardBg, border: `1px solid ${s.border}`,
          borderLeft: '3px solid #F59E0B', borderRadius: 12, padding: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={16} style={{ color: '#F59E0B' }} />
              <p style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Backlogs</p>
            </div>
            <span style={{
              fontSize: 11, fontWeight: 600, padding: '2px 8px',
              background: 'rgba(245,158,11,0.15)', color: '#F59E0B',
              border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999,
            }}>
              01 (Active)
            </span>
          </div>
          <p style={{ fontSize: 12, color: s.textSecondary }}>1 active backlog pending clearance</p>
        </div>

        {/* Academic Status */}
        <div style={{
          background: s.cardBg, border: `1px solid ${s.border}`,
          borderLeft: '3px solid #22C55E', borderRadius: 12, padding: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Medal size={16} style={{ color: '#22C55E' }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Academic Status</p>
          </div>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#22C55E', marginBottom: 2 }}>Good Standing</p>
          <p style={{ fontSize: 12, color: s.textSecondary }}>No academic warnings</p>
        </div>

        {/* Degree Eligibility */}
        <div style={{
          background: s.cardBg, border: `1px solid ${s.border}`,
          borderLeft: '3px solid #3B7FEB', borderRadius: 12, padding: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <BookOpen size={16} style={{ color: '#3B7FEB' }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: s.textPrimary }}>Degree Eligibility</p>
          </div>
          <p style={{ fontSize: 15, fontWeight: 700, color: s.textPrimary, marginBottom: 10 }}>
            82 / 160 Credits
          </p>
          <div style={{ height: 6, borderRadius: 3, background: s.border, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '51.25%', background: '#3B7FEB', borderRadius: 3 }} />
          </div>
          <p style={{ fontSize: 11, color: s.textMuted, marginTop: 4 }}>51% complete</p>
        </div>
      </div>
    </div>
  )
}
