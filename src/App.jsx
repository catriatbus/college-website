import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SessionProvider } from './contexts/SessionContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import Login from './pages/Login'
import ResetPassword from './pages/ResetPassword'

// Professor pages
import ProfessorDashboard from './pages/professor/Dashboard'
import ProfessorCourses from './pages/professor/Courses'
import CourseDetail from './pages/professor/CourseDetail'
import ProfessorGrades from './pages/professor/Grades'
import ProfessorFeedback from './pages/professor/Feedback'

// Student pages
import StudentDashboard from './pages/student/Dashboard'
import StudentCourses from './pages/student/Courses'
import StudentRegistration from './pages/student/Registration'
import StudentGrades from './pages/student/Grades'
import StudentFees from './pages/student/Fees'
import StudentHostel from './pages/student/Hostel'
import StudentFeedback from './pages/student/Feedback'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <SessionProvider>
            <BrowserRouter>
              <Routes>
                {/* Public */}
                <Route path="/login" element={<Login />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Professor routes */}
                <Route
                  path="/professor"
                  element={
                    <ProtectedRoute requiredRole="professor">
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate to="dashboard" replace />} />
                  <Route path="dashboard" element={<ProfessorDashboard />} />
                  <Route path="courses" element={<ProfessorCourses />} />
                  <Route path="courses/:id" element={<CourseDetail />} />
                  <Route path="grades" element={<ProfessorGrades />} />
                  <Route path="feedback" element={<ProfessorFeedback />} />
                </Route>

                {/* Student routes */}
                <Route
                  path="/student"
                  element={
                    <ProtectedRoute requiredRole="student">
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate to="dashboard" replace />} />
                  <Route path="dashboard" element={<StudentDashboard />} />
                  <Route path="courses" element={<StudentCourses />} />
                  <Route path="registration" element={<StudentRegistration />} />
                  <Route path="grades" element={<StudentGrades />} />
                  <Route path="fees" element={<StudentFees />} />
                  <Route path="hostel" element={<StudentHostel />} />
                  <Route path="feedback" element={<StudentFeedback />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
            </BrowserRouter>
          </SessionProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
