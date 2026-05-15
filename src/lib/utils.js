// Format currency in Indian Rupees
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount)
}

// Format date
export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

// Get grade color classes
export function getGradeColors(grade) {
  const map = {
    AA: { bg: '#16A34A', text: 'white' },
    AB: { bg: '#22C55E', text: 'white' },
    BB: { bg: '#3B7FEB', text: 'white' },
    BC: { bg: '#60A5FA', text: '#111827' },
    CC: { bg: '#F59E0B', text: '#111827' },
    CD: { bg: '#F97316', text: 'white' },
    DD: { bg: '#EA580C', text: 'white' },
    FF: { bg: '#EF4444', text: 'white' },
    W:  { bg: '#6B7280', text: 'white' },
  }
  return map[grade] || { bg: '#6B7280', text: 'white' }
}

// Calculate SGPA from grades
export function calculateSGPA(grades) {
  if (!grades || grades.length === 0) return 0
  const totalCredits = grades.reduce((sum, g) => sum + (g.credits || 0), 0)
  const totalPoints = grades.reduce((sum, g) => sum + ((g.points || 0) * (g.credits || 0)), 0)
  if (totalCredits === 0) return 0
  return (totalPoints / totalCredits).toFixed(2)
}

// Determine grade from marks using intervals
export function getGradeFromMarks(marks, intervals) {
  if (!intervals || intervals.length === 0) return '—'
  const interval = intervals.find(i => marks >= i.min_marks && marks <= i.max_marks)
  return interval ? interval.grade_label : 'FF'
}

// Paginate array
export function paginate(array, page, perPage = 10) {
  const start = (page - 1) * perPage
  return array.slice(start, start + perPage)
}

// Truncate text
export function truncate(str, n) {
  return str.length > n ? str.slice(0, n - 1) + '…' : str
}

// Get status badge style
export function getStatusStyle(status) {
  const map = {
    Active: { bg: 'rgba(34,197,94,0.15)', text: '#22C55E', border: 'rgba(34,197,94,0.3)' },
    Inactive: { bg: 'rgba(107,114,128,0.15)', text: '#6B7280', border: 'rgba(107,114,128,0.3)' },
    Paid: { bg: 'rgba(34,197,94,0.15)', text: '#22C55E', border: 'rgba(34,197,94,0.3)' },
    Pending: { bg: 'rgba(245,158,11,0.15)', text: '#F59E0B', border: 'rgba(245,158,11,0.3)' },
    Overdue: { bg: 'rgba(239,68,68,0.15)', text: '#EF4444', border: 'rgba(239,68,68,0.3)' },
    'Good Standing': { bg: 'rgba(34,197,94,0.15)', text: '#22C55E', border: 'rgba(34,197,94,0.3)' },
  }
  return map[status] || { bg: 'rgba(107,114,128,0.15)', text: '#6B7280', border: 'rgba(107,114,128,0.3)' }
}
