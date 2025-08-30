import React from 'react'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

export const FinanceDashboard: React.FC = () => {
  return (
    <Card padding>
      <h2 className="text-xl font-semibold mb-4">Finance Dashboard</h2>
      <p className="text-gray-600 dark:text-gray-400">
        Finance dashboard content will be implemented here.
      </p>
    </Card>
  )
}