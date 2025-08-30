import React from 'react'
import { Card } from '../../components/ui/Card'

const UsersPage: React.FC = () => {
  return (
    <Card padding>
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <p className="text-gray-600 dark:text-gray-400">
        User management interface will be implemented here.
      </p>
    </Card>
  )
}

export default UsersPage