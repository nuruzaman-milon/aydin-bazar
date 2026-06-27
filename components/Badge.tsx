import React from 'react'

interface BadgeProps {
  variant?: 'new' | 'trending' | 'sale'
  className?: string
  children: React.ReactNode
}

export function Badge({ variant = 'new', className = '', children }: BadgeProps) {
  const baseStyles = 'inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-semibold'

  const variantStyles = {
    new: 'bg-primary text-primary-foreground',
    trending: 'bg-accent text-accent-foreground',
    sale: 'bg-red-500 text-white',
  }

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  )
}
