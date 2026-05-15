import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Sun, Moon, Lock } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { useToast } from '../contexts/ToastContext'
import { supabase } from '../lib/supabase'

export default function ResetPassword() {
  const { isDark, toggleTheme } = useTheme()
  const toast = useToast()
  const navigate = useNavigate()

  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRefs = useRef([])

  const bg = isDark ? '#0D0D14' : '#F5F7FA'
  const cardBg = isDark ? '#16161F' : '#FFFFFF'
  const cardBorder = isDark ? '#2A2A3C' : '#E5E7EB'
  const textPrimary = isDark ? '#F0F0FF' : '#111827'
  const textSecondary = isDark ? '#8A8AA8' : '#6B7280'
  const textMuted = isDark ? '#55556A' : '#9CA3AF'
  const inputBg = isDark ? '#1E1E2A' : '#FFFFFF'
  const inputBorder = isDark ? '#2A2A3C' : '#E5E7EB'

  const inputStyle = {
    width: '100%', padding: '10px 14px',
    background: inputBg, border: `1px solid ${inputBorder}`,
    borderRadius: 8, color: textPrimary, fontSize: 14,
    fontFamily: 'Inter, sans-serif', outline: 'none',
  }

  function handleCodeChange(index, value) {
    if (!/^\d*$/.test(value)) return
    const newCode = [...code]
    newCode[index] = value.slice(-1)
    setCode(newCode)
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handleCodeKeyDown(index, e) {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setLoading(true)
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword })
      if (updateError) {
        setError(updateError.message)
      } else {
        toast.success('Password reset successfully!')
        navigate('/login')
      }
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {isDark && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(600px circle at 50% 50%, rgba(59,127,235,0.07) 0%, transparent 70%)',
        }} />
      )}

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

      <div style={{
        position: 'relative', width: '100%', maxWidth: 400, margin: '0 16px',
        background: cardBg, border: `1px solid ${cardBorder}`,
        borderRadius: 16, padding: 40,
        boxShadow: isDark ? '0 24px 80px rgba(0,0,0,0.6)' : '0 8px 40px rgba(0,0,0,0.08)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: 'rgba(59,127,235,0.15)', border: '1px solid rgba(59,127,235,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
          }}>
            <Lock size={22} style={{ color: '#3B7FEB' }} />
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: textPrimary, marginBottom: 6 }}>Set New Password</h2>
          <p style={{ fontSize: 13, color: textSecondary, textAlign: 'center' }}>
            Enter the 6-digit code from your email and choose a new password.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* 6-digit code */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: textSecondary, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Verification Code
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={el => inputRefs.current[i] = el}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleCodeChange(i, e.target.value)}
                  onKeyDown={e => handleCodeKeyDown(i, e)}
                  style={{
                    flex: 1, height: 52, textAlign: 'center',
                    background: inputBg, border: `1px solid ${digit ? '#3B7FEB' : inputBorder}`,
                    borderRadius: 8, color: textPrimary, fontSize: 20, fontWeight: 700,
                    fontFamily: 'Inter, sans-serif', outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                  onBlur={e => e.target.style.borderColor = digit ? '#3B7FEB' : inputBorder}
                />
              ))}
            </div>
          </div>

          {/* New password */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              New Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Min. 8 characters"
                style={{ ...inputStyle, paddingRight: 44 }}
                onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                onBlur={e => e.target.style.borderColor = inputBorder}
                required
              />
              <button type="button" onClick={() => setShowNew(v => !v)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: textMuted }}>
                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Confirm Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                style={{ ...inputStyle, paddingRight: 44 }}
                onFocus={e => e.target.style.borderColor = '#3B7FEB'}
                onBlur={e => e.target.style.borderColor = inputBorder}
                required
              />
              <button type="button" onClick={() => setShowConfirm(v => !v)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: textMuted }}>
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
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
            {loading ? 'Resetting…' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  )
}
