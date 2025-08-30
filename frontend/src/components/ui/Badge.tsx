import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'success' | 'warning' | 'error' | 'info' | 'gray'
  size?: 'sm' | 'md'
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'gray', 
  size = 'sm',
  className 
}) => {
  const baseClasses = 'inline-flex items-center rounded-full font-medium'
  
  const variantClasses = {
    success: 'bg-success-100 text-success-800 dark:bg-success-800 dark:text-success-100',
    warning: 'bg-warning-100 text-warning-800 dark:bg-warning-800 dark:text-warning-100',
    error: 'bg-error-100 text-error-800 dark:bg-error-800 dark:text-error-100',
    info: 'bg-primary-100 text-primary-800 dark:bg-primary-800 dark:text-primary-100',
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-2.5 py-1.5 text-sm'
  }

  return (
    <span className={clsx(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      className
    )}>
      {children}
    </span>
  )
}