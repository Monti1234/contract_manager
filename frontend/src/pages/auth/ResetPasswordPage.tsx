import React from 'react'
import { Card } from '../../components/ui/Card'

const ResetPasswordPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card padding>
        <h1 className="text-2xl font-bold mb-4">Reset Password</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Password reset confirmation page will be implemented here.
        </p>
      </Card>
    </div>
  )
}

export default ResetPasswordPage