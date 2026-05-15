import { getGradeColors } from '../../lib/utils'

export default function GradeBadge({ grade }) {
  const { bg, text } = getGradeColors(grade || '—')
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      borderRadius: 8,
      backgroundColor: bg,
      color: text,
      fontWeight: 700,
      fontSize: 13,
      flexShrink: 0,
      letterSpacing: '-0.02em',
    }}>
      {grade || '—'}
    </span>
  )
}
