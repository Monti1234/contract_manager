import React from 'react'
import { Card } from '../../components/ui/Card'

const CreateContractPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Create Contract
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Create a new student contract
        </p>
      </div>
      
      <Card padding>
        <p className="text-gray-600 dark:text-gray-400">
          Contract creation form will be implemented here.
        </p>
      </Card>
    </div>
  )
}

export default CreateContractPage