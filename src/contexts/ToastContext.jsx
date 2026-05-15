import { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const ToastContext = createContext({})

let toastId = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type, exiting: false }])
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t))
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 300)
    }, duration)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t))
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 300)
  }, [])

  const toast = {
    success: (msg, dur) => addToast(msg, 'success', dur),
    error:   (msg, dur) => addToast(msg, 'error', dur),
    info:    (msg, dur) => addToast(msg, 'info', dur),
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, onRemove }) {
  if (toasts.length === 0) return null
  return (
    <div
      style={{
        position: 'fixed',
        top: 16,
        right: 16,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        maxWidth: 360,
        width: '100%',
        pointerEvents: 'none',
      }}
    >
      {toasts.map(t => (
        <Toast key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  )
}

const TOAST_STYLES = {
  success: {
    bg: 'rgba(34,197,94,0.12)',
    border: '#22C55E',
    icon: CheckCircle,
    iconColor: '#22C55E',
  },
  error: {
    bg: 'rgba(239,68,68,0.12)',
    border: '#EF4444',
    icon: XCircle,
    iconColor: '#EF4444',
  },
  info: {
    bg: 'rgba(59,127,235,0.12)',
    border: '#3B7FEB',
    icon: Info,
    iconColor: '#3B7FEB',
  },
}

function Toast({ toast, onRemove }) {
  const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info
  const Icon = style.icon

  return (
    <div
      className={toast.exiting ? 'toast-exit' : 'toast-enter'}
      style={{
        pointerEvents: 'all',
        background: style.bg,
        borderLeft: `3px solid ${style.border}`,
        border: `1px solid ${style.border}40`,
        borderRadius: 10,
        padding: '12px 14px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        backdropFilter: 'blur(8px)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      }}
    >
      <Icon size={16} style={{ color: style.iconColor, flexShrink: 0, marginTop: 1 }} />
      <p style={{ fontSize: 13, color: '#F0F0FF', flex: 1, lineHeight: 1.5 }}>
        {toast.message}
      </p>
      <button
        onClick={() => onRemove(toast.id)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#8A8AA8',
          padding: 0,
          flexShrink: 0,
          lineHeight: 1,
        }}
      >
        <X size={14} />
      </button>
    </div>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
