import { NavLink } from 'react-router-dom'
import { LayoutDashboard, BookOpen, CreditCard, BarChart2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'
import { useState, useEffect } from 'react'

const MOBILE_BREAKPOINT = 768

export default function BottomNav() {
  const { profile } = useAuth()
  const { isDark } = useTheme()
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_BREAKPOINT)

  useEffect(() => {
    function onResize() { setIsMobile(window.innerWidth < MOBILE_BREAKPOINT) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Only render on mobile
  if (!isMobile) return null

  const base = profile?.role === 'professor' ? '/professor' : '/student'

  const items = [
    { label: 'DASH',    icon: LayoutDashboard, to: `${base}/dashboard` },
    { label: 'COURSES', icon: BookOpen,         to: `${base}/courses` },
    { label: 'FEES',    icon: CreditCard,       to: `${base}/fees` },
    { label: 'GRADES',  icon: BarChart2,        to: `${base}/grades` },
  ]

  const bg     = isDark ? '#111118' : '#FFFFFF'
  const border = isDark ? '#2A2A3C' : '#E5E7EB'
  const muted  = isDark ? '#55556A' : '#9CA3AF'

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0, left: 0, right: 0,
      zIndex: 50,
      display: 'flex',
      background: bg,
      borderTop: `1px solid ${border}`,
      height: 64,
    }}>
      {items.map(({ label, icon: Icon, to }) => (
        <NavLink
          key={to}
          to={to}
          style={{ flex: 1, textDecoration: 'none' }}
        >
          {({ isActive }) => (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: 3,
              color: isActive ? '#3B7FEB' : muted,
            }}>
              <Icon size={20} />
              <span style={{ fontSize: 10, fontWeight: isActive ? 600 : 400 }}>{label}</span>
            </div>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
