import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onPageChange, isDark = true }) {
  if (totalPages <= 1) return null

  const textSecondary = isDark ? '#8A8AA8' : '#6B7280'
  const hoverBg = isDark ? '#1E1E2A' : '#F0F4FF'
  const border = isDark ? '#2A2A3C' : '#E5E7EB'

  const pages = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...')
    }
  }

  const btnBase = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: 6, border: 'none', cursor: 'pointer',
    fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 500,
    transition: 'background 150ms ease',
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <p style={{ fontSize: 12, color: textSecondary }}>
        Page {page} of {totalPages}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          style={{
            ...btnBase, width: 28, height: 28,
            background: 'transparent', color: textSecondary,
            opacity: page === 1 ? 0.3 : 1,
            cursor: page === 1 ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => { if (page !== 1) e.currentTarget.style.background = hoverBg }}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <ChevronLeft size={15} />
        </button>

        {pages.map((p, i) => (
          <button
            key={i}
            onClick={() => typeof p === 'number' && onPageChange(p)}
            style={{
              ...btnBase,
              minWidth: 28, height: 28, padding: '0 4px',
              background: p === page ? '#3B7FEB' : 'transparent',
              color: p === page ? 'white' : p === '...' ? textSecondary : textSecondary,
              cursor: p === '...' ? 'default' : 'pointer',
            }}
            onMouseEnter={e => { if (p !== page && p !== '...') e.currentTarget.style.background = hoverBg }}
            onMouseLeave={e => { if (p !== page) e.currentTarget.style.background = 'transparent' }}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          style={{
            ...btnBase, width: 28, height: 28,
            background: 'transparent', color: textSecondary,
            opacity: page === totalPages ? 0.3 : 1,
            cursor: page === totalPages ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => { if (page !== totalPages) e.currentTarget.style.background = hoverBg }}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  )
}
