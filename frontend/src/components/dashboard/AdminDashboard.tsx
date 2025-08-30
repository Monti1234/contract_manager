import React from 'react'
import { Card } from '../ui/Card'

export const AdminDashboard: React.FC = () => {
  return (
    <Card padding>
      <h2 className="text-xl font-semibold mb-4">System Administration Dashboard</h2>
      <p className="text-gray-600 dark:text-gray-400">
        System admin dashboard content will be implemented here.
      </p>
    </Card>
  )
}