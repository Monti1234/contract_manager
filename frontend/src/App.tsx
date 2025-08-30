import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { Layout } from './components/layout/Layout'

// Pages
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'

// Student pages
import StudentsPage from './pages/students/StudentsPage'
import StudentDetailPage from './pages/students/StudentDetailPage'
import StudentDossierPage from './pages/students/StudentDossierPage'

// Contract pages
import ContractsPage from './pages/contracts/ContractsPage'
import ContractDetailPage from './pages/contracts/ContractDetailPage'
import CreateContractPage from './pages/contracts/CreateContractPage'

// Hours pages
import HoursPage from './pages/hours/HoursPage'
import HoursEntryPage from './pages/hours/HoursEntryPage'
import HoursCertificationPage from './pages/hours/HoursCertificationPage'

// Budget pages
import BudgetsPage from './pages/budgets/BudgetsPage'
import BudgetDetailPage from './pages/budgets/BudgetDetailPage'
import ActivityPlansPage from './pages/budgets/ActivityPlansPage'

// Payment pages
import PaymentsPage from './pages/payments/PaymentsPage'
import PaymentBatchesPage from './pages/payments/PaymentBatchesPage'

// Admin pages
import UsersPage from './pages/admin/UsersPage'
import SettingsPage from './pages/admin/SettingsPage'

function App() {
  const { isAuthenticated, isLoading } = useAuthStore()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
      } />
      <Route path="/register" element={
        isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />
      } />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />

        {/* Student routes */}
        <Route path="students" element={<StudentsPage />} />
        <Route path="students/:id" element={<StudentDetailPage />} />
        <Route path="students/:id/dossier" element={<StudentDossierPage />} />

        {/* Contract routes */}
        <Route path="contracts" element={<ContractsPage />} />
        <Route path="contracts/new" element={<CreateContractPage />} />
        <Route path="contracts/:id" element={<ContractDetailPage />} />

        {/* Hours routes */}
        <Route path="hours" element={<HoursPage />} />
        <Route path="hours/entry" element={<HoursEntryPage />} />
        <Route path="hours/certification" element={<HoursCertificationPage />} />

        {/* Budget routes */}
        <Route path="budgets" element={<BudgetsPage />} />
        <Route path="budgets/:id" element={<BudgetDetailPage />} />
        <Route path="activity-plans" element={<ActivityPlansPage />} />

        {/* Payment routes */}
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="payments/batches" element={<PaymentBatchesPage />} />

        {/* Admin routes */}
        <Route path="users" element={<UsersPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App