import React from 'react'
import { useAuthStore } from '../stores/authStore'
import { UserRole } from '@shared/types'
import { StudentDashboard } from '../components/dashboard/StudentDashboard'
import { HRDashboard } from '../components/dashboard/HRDashboard'
import { FinanceDashboard } from '../components/dashboard/FinanceDashboard'
import { DepartmentDashboard } from '../components/dashboard/DepartmentDashboard'
import { AdminDashboard } from '../components/dashboard/AdminDashboard'

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore()

  if (!user) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Loading...
        </h1>
      </div>
    )
  }

  const renderDashboard = () => {
    switch (user.role) {
      case UserRole.STUDENT:
        return <StudentDashboard />
      case UserRole.HR_MANAGER:
        return <HRDashboard />
      case UserRole.FINANCE_OFFICER:
        return <FinanceDashboard />
      case UserRole.DEPARTMENT_MANAGER:
      case UserRole.RAF:
        return <DepartmentDashboard />
      case UserRole.SYSTEM_ADMIN:
        return <AdminDashboard />
      default:
        return (
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to University Contract Manager
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Your dashboard is being set up. Please contact your administrator.
            </p>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Overview of your account and recent activity
        </p>
      </div>

      {renderDashboard()}
    </div>
  )
}

export default DashboardPage