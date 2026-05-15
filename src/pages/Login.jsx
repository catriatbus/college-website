import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Sun, Moon, ArrowLeft, Mail } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { useSession } from '../contexts/SessionContext'
import { useToast } from '../contexts/ToastContext'
import { supabase } from '../lib/supabase'
import SessionSelectorModal from '../components/SessionSelectorModal'

export default function Login() {
  const { signIn } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const { clearSession } = useSession()
  const toast = useToast()
  const navigate = useNavigate()

  // Views: 'login' | 'forgot' | 'sent'
  const [view, setView] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [forgotEmail, setForgotEmail] = useState('')
  const [showSessionModal, setShowSessionModal] = useState(false)
  const [pendingRole, setPendingRole] = useState(null)

  /* ── Demo login ── */
  async function handleDemoLogin(role) {
    localStorage.setItem('demoMode', 'true')
    localStorage.setItem('demoRole', role)
    clearSession()
    setPendingRole(role)
    setShowSessionModal(true)
  }

  /* ── Sign in ── */
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { error: signInError } = await signIn(email, password)
      if (signInError) {
        if (email === 'student@vnit.ac.in' || email === 'professor@vnit.ac.in') {
          localStorage.setItem('demoMode', 'true')
          localStorage.setItem('demoRole', email.includes('professor') ? 'professor' : 'student')
          clearSession()
          setPendingRole(email.includes('professor') ? 'professor' : 'student')
          setShowSessionModal(true)
        } else {
          setError(signInError.message || 'Invalid credentials. Please try again.')
        }
      } else {
        clearSession()
        setShowSessionModal(true)
      }
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  /* ── Forgot password ── */
  async function handleForgotPassword(e) {
    e.preventDefault()
    if (!forgotEmail.trim()) {
      setError('Please enter your email address.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(forgotEmail.trim(), {
        redirectTo: window.location.origin + '/reset-password',
      })
      if (resetError) {
        // For demo: show success anyway
        setView('sent')
      } else {
        setView('sent')
      }
    } catch {
      setView('sent') // Always show sent for demo
    } finally {
      setLoading(false)
    }
  }

  function handleSessionComplete() {
    setShowSessionModal(false)
    const role = pendingRole || (email.includes('professor') ? 'professor' : 'student')
    navigate(role === 'professor' ? '/professor/dashboard' : '/student/dashboard')
  }

  /* ── Shared styles ── */
  const bg = isDark ? '#0D0D14' : '#F5F7FA'
  const cardBg = isDark ? '#16161F' : '#FFFFFF'
  const cardBorder = isDark ? '#2A2A3C' : '#E5E7EB'
  const textPrimary = isDark ? '#F0F0FF' : '#111827'
  const textSecondary = isDark ? '#8A8AA8' : '#6B7280'
  const textMuted = isDark ? '#55556A' : '#9CA3AF'
  const inputBg = isDark ? '#1E1E2A' : '#FFFFFF'
  const inputBorder = isDark ? '#2A2A3C' : '#E5E7EB'
  const elevatedBg = isDark ? '#1E1E2A' : '#F0F4FF'

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    background: inputBg,
    border: `1px solid ${inputBorder}`,
    borderRadius: 8,
    color: textPrimary,
    fontSize: 14,
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 150ms ease',
  }

  return (
    <div style={{ minHeight: '100vh', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {/* Blue radial glow */}
      {isDark && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(600px circle at 50% 50%, rgba(59,127,235,0.07) 0%, transparent 70%)',
        }} />
      )}

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        style={{
          position: 'absolute', top: 16, right: 16,
          padding: 8, borderRadius: 8, border: 'none', cursor: 'pointer',
          background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
          color: textSecondary,
        }}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Card */}
      <div style={{
        position: 'relative', width: '100%', maxWidth: 400, margin: '0 16px',
        background: cardBg, border: `1px solid ${cardBorder}`,
        borderRadius: 16, padding: 40,
        boxShadow: isDark ? '0 24px 80px rgba(0,0,0,0.6)' : '0 8px 40px rgba(0,0,0,0.08)',
      }}>

        {/* ── LOGIN VIEW ── */}
        {view === 'login' && (
          <>
            {/* Logo */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%', background: '#3B7FEB',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
              }}>
                <span style={{ color: 'white', fontSize: 20, fontWeight: 700 }}>V</span>
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: textPrimary, marginBottom: 4 }}>VNIT ERP</h1>
              <p style={{ fontSize: 20, fontWeight: 700, color: textPrimary, marginBottom: 4 }}>Academic Portal</p>
              <p style={{ fontSize: 14, color: textSecondary }}>Student / Faculty Access</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Student ID or Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@vnit.ac.in"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                  onBlur={e => e.target.style.borderColor = inputBorder}
                  required
                />
              </div>

              <div style={{ marginBottom: 8 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    style={{ ...inputStyle, paddingRight: 44 }}
                    onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                    onBlur={e => e.target.style.borderColor = inputBorder}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    style={{
                      position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer', color: textMuted, padding: 0,
                    }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Forgot password link */}
              <div style={{ textAlign: 'right', marginBottom: 16 }}>
                <button
                  type="button"
                  onClick={() => { setView('forgot'); setError(''); setForgotEmail(email) }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: '#3B7FEB', fontFamily: 'Inter, sans-serif' }}
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <div style={{
                  marginBottom: 16, padding: '10px 14px',
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                  borderRadius: 8, fontSize: 13, color: '#EF4444',
                }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', height: 44, background: loading ? '#2A5BB5' : '#3B7FEB',
                  color: 'white', border: 'none', borderRadius: 8,
                  fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif',
                  cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.8 : 1,
                  transition: 'background 150ms ease',
                }}
                onMouseEnter={e => { if (!loading) e.target.style.background = '#4D8FFF' }}
                onMouseLeave={e => { if (!loading) e.target.style.background = '#3B7FEB' }}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            {/* Forgot password hint */}
            <p style={{ textAlign: 'center', fontSize: 12, color: textMuted, marginTop: 12 }}>
              Forgot password? We'll send a code to your registered email.
            </p>

            {/* Demo shortcuts */}
            <div style={{ marginTop: 24, paddingTop: 24, borderTop: `1px solid ${cardBorder}` }}>
              <p style={{ fontSize: 12, textAlign: 'center', color: textMuted, marginBottom: 12 }}>Demo Access</p>
              <div style={{ display: 'flex', gap: 8 }}>
                {['student', 'professor'].map(role => (
                  <button
                    key={role}
                    onClick={() => handleDemoLogin(role)}
                    style={{
                      flex: 1, padding: '8px 0', borderRadius: 8,
                      border: `1px solid ${cardBorder}`, background: elevatedBg,
                      color: textSecondary, fontSize: 12, fontWeight: 500,
                      fontFamily: 'Inter, sans-serif', cursor: 'pointer',
                      transition: 'background 150ms ease',
                    }}
                    onMouseEnter={e => e.target.style.background = isDark ? '#2A2A3C' : '#E5E7EB'}
                    onMouseLeave={e => e.target.style.background = elevatedBg}
                  >
                    {role === 'student' ? 'Student Demo' : 'Professor Demo'}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── FORGOT PASSWORD VIEW ── */}
        {view === 'forgot' && (
          <>
            <button
              onClick={() => { setView('login'); setError('') }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'none', border: 'none', cursor: 'pointer',
                color: textSecondary, fontSize: 13, fontFamily: 'Inter, sans-serif',
                marginBottom: 24, padding: 0,
              }}
            >
              <ArrowLeft size={15} /> Back to Sign In
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'rgba(59,127,235,0.15)', border: '1px solid rgba(59,127,235,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
              }}>
                <Mail size={22} style={{ color: '#3B7FEB' }} />
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: textPrimary, marginBottom: 6 }}>Reset Password</h2>
              <p style={{ fontSize: 13, color: textSecondary, textAlign: 'center', lineHeight: 1.5 }}>
                Enter your registered email and we'll send you a reset link.
              </p>
            </div>

            <form onSubmit={handleForgotPassword}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  placeholder="you@vnit.ac.in"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                  onBlur={e => e.target.style.borderColor = inputBorder}
                  required
                />
              </div>

              {error && (
                <div style={{
                  marginBottom: 16, padding: '10px 14px',
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                  borderRadius: 8, fontSize: 13, color: '#EF4444',
                }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', height: 44, background: '#3B7FEB',
                  color: 'white', border: 'none', borderRadius: 8,
                  fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif',
                  cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.8 : 1,
                }}
              >
                {loading ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>
          </>
        )}

        {/* ── EMAIL SENT VIEW ── */}
        {view === 'sent' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}>
              <Mail size={24} style={{ color: '#22C55E' }} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: textPrimary, marginBottom: 8 }}>Check Your Email</h2>
            <p style={{ fontSize: 13, color: textSecondary, lineHeight: 1.6, marginBottom: 8 }}>
              A reset link has been sent to your registered email address.
            </p>
            <p style={{ fontSize: 12, color: textMuted, marginBottom: 28 }}>
              Check your inbox and spam folder.
            </p>
            <button
              onClick={() => { setView('login'); setError('') }}
              style={{
                width: '100%', height: 44, background: '#3B7FEB',
                color: 'white', border: 'none', borderRadius: 8,
                fontSize: 14, fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
              }}
            >
              Back to Sign In
            </button>
          </div>
        )}
      </div>

      {showSessionModal && (
        <SessionSelectorModal onComplete={handleSessionComplete} />
      )}
    </div>
  )
}
