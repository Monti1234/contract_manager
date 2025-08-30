import React from 'react'
import { 
  DocumentTextIcon, 
  ClockIcon, 
  CurrencyDollarIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { ProgressBar } from '../ui/ProgressBar'

export const StudentDashboard: React.FC = () => {
  // Mock data - replace with actual API calls
  const dashboardData = {
    dossierCompletion: 75,
    activeContracts: 2,
    pendingContracts: 1,
    monthlyHours: 45,
    maxMonthlyHours: 67,
    pendingPayment: 750.50,
    totalEarnings: 2250.75,
    recentHours: [
      { date: '2024-01-15', hours: 4, activity: 'Tutorial Session', status: 'completed' },
      { date: '2024-01-14', hours: 3, activity: 'Research Work', status: 'pending' },
      { date: '2024-01-13', hours: 2.5, activity: 'Lab Assistant', status: 'completed' }
    ],
    notifications: [
      { type: 'warning', message: 'Document validation required for ID card' },
      { type: 'info', message: 'New contract created - pending approval' },
      { type: 'success', message: 'Hours for December have been certified' }
    ]
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-8 w-8 text-success-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Dossier Progress
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.dossierCompletion}%
                </p>
              </div>
            </div>
            <div className="mt-4">
              <ProgressBar progress={dashboardData.dossierCompletion} variant="success" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DocumentTextIcon className="h-8 w-8 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Active Contracts
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.activeContracts}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ClockIcon className="h-8 w-8 text-warning-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Monthly Hours
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.monthlyHours}/{dashboardData.maxMonthlyHours}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <ProgressBar 
                progress={(dashboardData.monthlyHours / dashboardData.maxMonthlyHours) * 100} 
                variant="warning" 
              />
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CurrencyDollarIcon className="h-8 w-8 text-success-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Pending Payment
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  €{dashboardData.pendingPayment.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Hours */}
        <Card>
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Recent Hours
            </h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {dashboardData.recentHours.map((entry, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {entry.activity}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {entry.date}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {entry.hours}h
                    </span>
                    <Badge variant={entry.status === 'completed' ? 'success' : 'warning'}>
                      {entry.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Notifications
            </h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {dashboardData.notifications.map((notification, index) => (
                <div key={index} className="flex">
                  <div className="flex-shrink-0">
                    {notification.type === 'warning' && (
                      <ExclamationTriangleIcon className="h-5 w-5 text-warning-500" />
                    )}
                    {notification.type === 'info' && (
                      <DocumentTextIcon className="h-5 w-5 text-primary-500" />
                    )}
                    {notification.type === 'success' && (
                      <CheckCircleIcon className="h-5 w-5 text-success-500" />
                    )}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-gray-900 dark:text-white">
                      {notification.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}