import React from 'react'
import { 
  UsersIcon, 
  DocumentTextIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

export const HRDashboard: React.FC = () => {
  // Mock data - replace with actual API calls
  const dashboardData = {
    pendingDossiers: 12,
    pendingContracts: 8,
    blockedStudents: 3,
    activeStudents: 156,
    pendingValidations: [
      { studentName: 'Alice Johnson', type: 'ID Card', submittedAt: '2024-01-15' },
      { studentName: 'Bob Smith', type: 'Bank Details', submittedAt: '2024-01-14' },
      { studentName: 'Carol White', type: 'Tax Form', submittedAt: '2024-01-13' }
    ],
    recentContracts: [
      { studentName: 'David Brown', contractNumber: 'CTR-2024-001', status: 'pending_approval' },
      { studentName: 'Emma Davis', contractNumber: 'CTR-2024-002', status: 'active' },
      { studentName: 'Frank Wilson', contractNumber: 'CTR-2024-003', status: 'draft' }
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
                <ExclamationTriangleIcon className="h-8 w-8 text-warning-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Pending Dossiers
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.pendingDossiers}
                </p>
              </div>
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
                  Pending Contracts
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.pendingContracts}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UsersIcon className="h-8 w-8 text-error-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Blocked Students
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.blockedStudents}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-8 w-8 text-success-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Active Students
                </p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {dashboardData.activeStudents}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Validations */}
        <Card>
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Pending Document Validations
            </h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {dashboardData.pendingValidations.map((validation, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {validation.studentName}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {validation.type} • {validation.submittedAt}
                    </p>
                  </div>
                  <Badge variant="warning">Pending</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Recent Contracts */}
        <Card>
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Recent Contracts
            </h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {dashboardData.recentContracts.map((contract, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {contract.contractNumber}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {contract.studentName}
                    </p>
                  </div>
                  <Badge variant={
                    contract.status === 'active' ? 'success' :
                    contract.status === 'pending_approval' ? 'warning' : 'gray'
                  }>
                    {contract.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}