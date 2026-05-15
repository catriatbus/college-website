import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useSession } from '../contexts/SessionContext'
import SessionSelectorModal from './SessionSelectorModal'
import { useState } from 'react'

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, profile, loading } = useAuth()
  const { sessionSelected, selectSession } = useSession()
  const location = useLocation()
  const [showModal, setShowModal] = useState(!sessionSelected)

  // For demo mode: allow access with demo flag in localStorage
  const isDemoMode = localStorage.getItem('demoMode') === 'true'
  const demoRole = localStorage.getItem('demoRole')

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0D14] flex items-center justify-center">
        <div className="space-y-3 w-48">
          <div className="h-2 bg-[#1E1E2A] rounded animate-pulse" />
          <div className="h-2 bg-[#1E1E2A] rounded animate-pulse w-3/4" />
          <div className="h-2 bg-[#1E1E2A] rounded animate-pulse w-1/2" />
        </div>
      </div>
    )
  }

  // Allow demo mode without real auth
  if (!user && !isDemoMode) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Role check — redirect to correct home if wrong role
  const currentRole = profile?.role || demoRole
  if (requiredRole && currentRole && currentRole !== requiredRole) {
    const redirectPath = currentRole === 'professor' ? '/professor/dashboard' : '/student/dashboard'
    return <Navigate to={redirectPath} replace />
  }

  // Session selector
  if (!sessionSelected && showModal) {
    return (
      <SessionSelectorModal
        onComplete={() => setShowModal(false)}
      />
    )
  }

  return children
}
