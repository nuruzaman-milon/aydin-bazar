'use client'

import React, { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'

interface DropdownContextType {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const DropdownContext = React.createContext<DropdownContextType | undefined>(undefined)

export function useDropdown() {
  const context = React.useContext(DropdownContext)
  if (!context) {
    throw new Error('useDropdown must be used within Dropdown')
  }
  return context
}

interface DropdownProps {
  children: React.ReactNode
}

export function Dropdown({ children }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen }}>
      <div ref={ref} className="relative">
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

interface DropdownTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function DropdownTrigger({ children, className, ...props }: DropdownTriggerProps) {
  const { isOpen, setIsOpen } = useDropdown()
  
  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className={cn('flex items-center gap-2', className)}
      {...props}
    >
      {children}
      <ChevronDown className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
    </button>
  )
}

interface DropdownContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function DropdownContent({ children, className, ...props }: DropdownContentProps) {
  const { isOpen } = useDropdown()

  if (!isOpen) return null

  return (
    <div
      className={cn(
        'absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 min-w-48',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface DropdownItemProps extends React.HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function DropdownItem({ children, className, ...props }: DropdownItemProps) {
  const { setIsOpen } = useDropdown()

  return (
    <button
      onClick={() => {
        setIsOpen(false)
        props.onClick?.(null as any)
      }}
      className={cn(
        'w-full text-left px-4 py-2 hover:bg-muted transition-colors text-sm first:rounded-t-lg last:rounded-b-lg',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
