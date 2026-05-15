import { Bell, Sun, Moon, Menu } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useSession } from '../../contexts/SessionContext'
import { useAuth } from '../../contexts/AuthContext'
import { useState, useEffect } from 'react'
import { mockNotifications } from '../../lib/mockData'

const MOBILE_BREAKPOINT = 768

export default function Navbar({ onMenuToggle }) {
  const { isDark, toggleTheme } = useTheme()
  const { academicYear, session } = useSession()
  const { profile } = useAuth()
  const [showNotifs, setShowNotifs] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_BREAKPOINT)

  useEffect(() => {
    function onResize() { setIsMobile(window.innerWidth < MOBILE_BREAKPOINT) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const unread = mockNotifications.filter(n => !n.read).length

  const bg           = isDark ? '#111118' : '#FFFFFF'
  const border       = isDark ? '#2A2A3C' : '#E5E7EB'
  const textPrimary  = isDark ? '#F0F0FF' : '#111827'
  const textSecondary= isDark ? '#8A8AA8' : '#6B7280'
  const textMuted    = isDark ? '#55556A' : '#9CA3AF'
  const pillBg       = isDark ? '#1E1E2A' : '#F0F4FF'
  const hoverBg      = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
  const notifBg      = isDark ? '#1A1A24' : '#FFFFFF'
  const notifUnread  = isDark ? '#1E1E2A' : '#EFF6FF'

  const initials = profile?.avatar_initials
    || profile?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    || 'U'

  const iconBtn = {
    padding: 7, borderRadius: 8, border: 'none',
    cursor: 'pointer', background: 'transparent', color: textMuted,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'background 150ms ease',
  }

  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '100%',
      height: 52,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      background: bg,
      borderBottom: `1px solid ${border}`,
      boxSizing: 'border-box',
    }}>

      {/* Left: hamburger (mobile only) + logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {isMobile && (
          <button
            onClick={onMenuToggle}
            style={{ ...iconBtn, padding: 6 }}
            onMouseEnter={e => e.currentTarget.style.background = hoverBg}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Menu size={20} />
          </button>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: '#3B7FEB',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <span style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>V</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, color: textPrimary, letterSpacing: '-0.01em' }}>
            VNIT ERP
          </span>
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>

        {/* AY pill — hide on very small screens */}
        {academicYear && !isMobile && (
          <div style={{
            display: 'flex', alignItems: 'center',
            padding: '4px 12px',
            background: pillBg, border: `1px solid ${border}`,
            borderRadius: 999, fontSize: 12, color: textSecondary, fontWeight: 500,
            whiteSpace: 'nowrap',
          }}>
            AY {academicYear}{session ? ` · ${session === 'W' ? 'Winter' : 'Summer'}` : ''}
          </div>
        )}

        {/* Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifs(v => !v)}
            style={{ ...iconBtn, position: 'relative' }}
            onMouseEnter={e => e.currentTarget.style.background = hoverBg}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Bell size={18} />
            {unread > 0 && (
              <span style={{
                position: 'absolute', top: 5, right: 5,
                width: 7, height: 7, background: '#EF4444', borderRadius: '50%',
                border: `1.5px solid ${bg}`,
              }} />
            )}
          </button>

          {showNotifs && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                onClick={() => setShowNotifs(false)}
              />
              <div style={{
                position: 'absolute', right: 0, top: 44,
                width: 300, borderRadius: 12,
                background: notifBg, border: `1px solid ${border}`,
                boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
                zIndex: 51, overflow: 'hidden',
              }}>
                <div style={{
                  padding: '12px 16px', borderBottom: `1px solid ${border}`,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: textPrimary, flex: 1 }}>Notifications</p>
                  {unread > 0 && (
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: '2px 8px',
                      background: 'rgba(59,127,235,0.15)', color: '#3B7FEB', borderRadius: 999,
                    }}>
                      {unread} new
                    </span>
                  )}
                </div>
                <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                  {mockNotifications.map((n, i) => (
                    <div key={n.id} style={{
                      padding: '12px 16px',
                      borderBottom: i < mockNotifications.length - 1 ? `1px solid ${border}` : 'none',
                      background: !n.read ? notifUnread : 'transparent',
                    }}>
                      <p style={{ fontSize: 12, color: textPrimary, lineHeight: 1.5 }}>{n.message}</p>
                      {!n.read && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#3B7FEB' }} />
                          <span style={{ fontSize: 10, color: '#3B7FEB' }}>New</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={iconBtn}
          onMouseEnter={e => e.currentTarget.style.background = hoverBg}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          {isDark
            ? <Sun size={18} />
            : <Moon size={18} />
          }
        </button>

        {/* Avatar */}
        <div style={{
          width: 32, height: 32, borderRadius: '50%', background: '#3B7FEB',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginLeft: 2, flexShrink: 0, cursor: 'pointer',
        }}>
          <span style={{ color: 'white', fontSize: 12, fontWeight: 600 }}>{initials}</span>
        </div>
      </div>
    </header>
  )
}
