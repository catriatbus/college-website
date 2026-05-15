import { NavLink, useNavigate } from 'react-router-dom'
import {
  BookOpen, BarChart2, MessageSquare, LogOut,
  LayoutDashboard, ClipboardList, CreditCard, Home
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'
import { useSession } from '../../contexts/SessionContext'

const NAVBAR_H = 52
const SIDEBAR_W = 220

const studentNav = [
  { label: 'Dashboard',    icon: LayoutDashboard, to: '/student/dashboard' },
  { label: 'Courses',      icon: BookOpen,         to: '/student/courses' },
  { label: 'Registration', icon: ClipboardList,    to: '/student/registration' },
  { label: 'Grades',       icon: BarChart2,        to: '/student/grades' },
  { label: 'Fees',         icon: CreditCard,       to: '/student/fees' },
  { label: 'Hostel',       icon: Home,             to: '/student/hostel' },
  { label: 'Feedback',     icon: MessageSquare,    to: '/student/feedback' },
]

// Professor: Dashboard + exactly 3 sections + Sign Out
const professorNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/professor/dashboard' },
  { label: 'Courses',   icon: BookOpen,        to: '/professor/courses' },
  { label: 'Grades',    icon: BarChart2,       to: '/professor/grades' },
  { label: 'Feedback',  icon: MessageSquare,   to: '/professor/feedback' },
]

export default function Sidebar({ isOpen, onClose }) {
  const { profile, signOut } = useAuth()
  const { isDark } = useTheme()
  const { clearSession } = useSession()
  const navigate = useNavigate()

  // Support both real Supabase profile and demo mode
  const demoRole = localStorage.getItem('demoRole')
  const effectiveRole = profile?.role || demoRole || 'student'
  const isProf = effectiveRole === 'professor'

  const navItems = isProf ? professorNav : studentNav

  const bg      = isDark ? '#111118' : '#FFFFFF'
  const border  = isDark ? '#2A2A3C' : '#E5E7EB'
  const textPrimary   = isDark ? '#F0F0FF' : '#111827'
  const textSecondary = isDark ? '#8A8AA8' : '#6B7280'
  const textMuted     = isDark ? '#55556A' : '#9CA3AF'
  const hoverBg = isDark ? '#1E1E2A' : '#F0F4FF'

  async function handleSignOut() {
    clearSession()
    localStorage.removeItem('demoMode')
    localStorage.removeItem('demoRole')
    await signOut()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile overlay — only shown when sidebar is open on mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, zIndex: 30,
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(2px)',
          }}
          /* Only visible below md breakpoint — hide on desktop via inline check in AppLayout */
        />
      )}

      {/* ── Sidebar ──
          Desktop: always visible, fixed left
          Mobile:  slides in/out via transform
      ── */}
      <aside
        style={{
          position: 'fixed',
          top: NAVBAR_H,
          left: 0,
          width: SIDEBAR_W,
          height: `calc(100vh - ${NAVBAR_H}px)`,
          zIndex: 40,
          display: 'flex',
          flexDirection: 'column',
          background: bg,
          borderRight: `1px solid ${border}`,
          /* Mobile: slide off-screen when closed */
          transform: isOpen ? 'translateX(0)' : undefined,
          transition: 'transform 200ms ease',
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
        /* Tailwind handles the mobile hide/show */
        className={isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      >
        {/* Portal header */}
        <div style={{ padding: '20px 16px 16px', borderBottom: `1px solid ${border}`, flexShrink: 0 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: textPrimary, marginBottom: 2 }}>
            Academic Portal
          </p>
          <p style={{ fontSize: 12, color: textMuted }}>
            {isProf ? 'Faculty Access' : 'Student Access'}
          </p>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
          {navItems.map(({ label, icon: Icon, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              style={{ textDecoration: 'none', display: 'block' }}
            >
              {({ isActive }) => (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    height: 42,
                    paddingLeft: 12,
                    paddingRight: 12,
                    /* Active: flush left, rounded right — per spec */
                    marginLeft: 0,
                    marginRight: isActive ? 8 : 8,
                    marginTop: 2,
                    marginBottom: 2,
                    borderRadius: isActive ? '0 8px 8px 0' : 8,
                    background: isActive ? '#3B7FEB' : 'transparent',
                    color: isActive ? 'white' : textSecondary,
                    fontWeight: isActive ? 600 : 400,
                    fontSize: 14,
                    cursor: 'pointer',
                    transition: 'background 150ms ease, color 150ms ease',
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = hoverBg }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                >
                  <Icon size={20} style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {label}
                  </span>
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom: sign out + version */}
        <div style={{ padding: '8px 0 16px', borderTop: `1px solid ${border}`, flexShrink: 0 }}>
          <button
            onClick={handleSignOut}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              width: 'calc(100% - 16px)', height: 42,
              margin: '2px 8px',
              padding: '0 12px',
              borderRadius: 8, border: 'none', cursor: 'pointer',
              background: 'transparent', color: '#EF4444',
              fontSize: 14, fontFamily: 'Inter, sans-serif',
              transition: 'background 150ms ease',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={20} style={{ flexShrink: 0 }} />
            <span>Sign Out</span>
          </button>
          <p style={{ fontSize: 11, color: textMuted, padding: '4px 20px 0' }}>v1.2.0</p>
        </div>
      </aside>
    </>
  )
}
