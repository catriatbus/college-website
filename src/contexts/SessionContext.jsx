import { createContext, useContext, useState, useEffect } from 'react'

const SessionContext = createContext({})

export function SessionProvider({ children }) {
  const [academicYear, setAcademicYear] = useState(
    localStorage.getItem('academicYear') || ''
  )
  const [session, setSession] = useState(
    localStorage.getItem('session') || ''
  )
  const [sessionSelected, setSessionSelected] = useState(
    localStorage.getItem('sessionSelected') === 'true'
  )

  useEffect(() => {
    localStorage.setItem('academicYear', academicYear)
    localStorage.setItem('session', session)
    localStorage.setItem('sessionSelected', sessionSelected)
  }, [academicYear, session, sessionSelected])

  function selectSession(year, sess) {
    setAcademicYear(year)
    setSession(sess)
    setSessionSelected(true)
  }

  function clearSession() {
    setAcademicYear('')
    setSession('')
    setSessionSelected(false)
  }

  const value = {
    academicYear,
    session,
    sessionSelected,
    selectSession,
    clearSession,
  }

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  return useContext(SessionContext)
}
