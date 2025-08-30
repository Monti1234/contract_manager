import React from 'react'
import { Card } from '../../components/ui/Card'

const StudentsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Students
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Manage student profiles, dossiers, and information
        </p>
      </div>
      
      <Card padding>
        <p className="text-gray-600 dark:text-gray-400">
          Student management interface will be implemented here.
        </p>
      </Card>
    </div>
  )
}

export default StudentsPage