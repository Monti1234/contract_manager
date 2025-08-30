import React from 'react'
import { clsx } from 'clsx'

interface ProgressBarProps {
  progress: number // 0-100
  variant?: 'primary' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  variant = 'primary',
  size = 'md',
  showLabel = false,
  className
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress))

  const containerClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  }

  const variantClasses = {
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600'
  }

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-700 dark:text-gray-300">Progress</span>
          <span className="text-gray-700 dark:text-gray-300">{clampedProgress.toFixed(0)}%</span>
        </div>
      )}
      <div className={clsx(
        'w-full bg-gray-200 rounded-full dark:bg-gray-700',
        containerClasses[size]
      )}>
        <div
          className={clsx(
            'rounded-full transition-all duration-300',
            containerClasses[size],
            variantClasses[variant]
          )}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  )
}