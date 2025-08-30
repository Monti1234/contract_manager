import React from 'react'
import { Card } from '../../components/ui/Card'

const SettingsPage: React.FC = () => {
  return (
    <Card padding>
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <p className="text-gray-600 dark:text-gray-400">
        System settings interface will be implemented here.
      </p>
    </Card>
  )
}

export default SettingsPage