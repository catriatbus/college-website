import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import { useTheme } from '../../contexts/ThemeContext'

const NAVBAR_H = 52
const SIDEBAR_W = 220
const MOBILE_BREAKPOINT = 768

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { isDark } = useTheme()
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_BREAKPOINT)

  useEffect(() => {
    function onResize() {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
      if (window.innerWidth >= MOBILE_BREAKPOINT) setSidebarOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: isDark ? '#0D0D14' : '#F5F7FA' }}>

      {/* ── Fixed Navbar: top 0, full width, height 52px, z-index 50 ── */}
      <Navbar onMenuToggle={() => setSidebarOpen(v => !v)} />

      {/* ── Fixed Sidebar: top 52px, left 0, width 220px ── */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* ── Main content wrapper ──
          Desktop: margin-left 220px (sidebar), margin-top 52px (navbar)
          Mobile:  margin-left 0, margin-top 52px, padding-bottom 64px (bottom nav)
      ── */}
      <main
        style={{
          marginLeft: isMobile ? 0 : SIDEBAR_W,
          marginTop: NAVBAR_H,
          minHeight: `calc(100vh - ${NAVBAR_H}px)`,
          width: isMobile ? '100%' : `calc(100% - ${SIDEBAR_W}px)`,
          overflowY: 'auto',
          paddingBottom: isMobile ? 64 : 0,   /* space for mobile bottom nav */
          boxSizing: 'border-box',
        }}
      >
        <div style={{ padding: '24px 20px', maxWidth: 1280, margin: '0 auto' }}>
          <Outlet />
        </div>
      </main>

      {/* ── Mobile bottom nav ── */}
      <BottomNav />
    </div>
  )
}
