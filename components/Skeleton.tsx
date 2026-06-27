'use client'

import React from 'react'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`bg-muted animate-pulse rounded-lg ${className}`}
      style={{
        animation: 'shimmer 2s infinite',
        backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
        backgroundSize: '200% 100%',
      }}
    />
  )
}

export function SkeletonProductCard() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="w-full aspect-square rounded-lg" />
      <Skeleton className="w-3/4 h-4 rounded" />
      <Skeleton className="w-1/2 h-4 rounded" />
      <div className="flex gap-2 justify-between items-center mt-2">
        <Skeleton className="w-1/3 h-4 rounded" />
        <Skeleton className="w-1/4 h-4 rounded" />
      </div>
    </div>
  )
}

export function SkeletonTextBlock() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="w-full h-4 rounded" />
      <Skeleton className="w-5/6 h-4 rounded" />
      <Skeleton className="w-4/5 h-4 rounded" />
    </div>
  )
}
