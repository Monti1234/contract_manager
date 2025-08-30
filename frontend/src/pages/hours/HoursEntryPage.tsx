import React from 'react'
import { Card } from '../../components/ui/Card'

const HoursEntryPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Log Hours
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Enter your working hours
        </p>
      </div>
      
      <Card padding>
        <p className="text-gray-600 dark:text-gray-400">
          Hours entry form will be implemented here.
        </p>
      </Card>
    </div>
  )
}

export default HoursEntryPage