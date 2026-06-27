'use client'

import React from 'react'
import { Search, Grid3X3, List, SlidersHorizontal } from 'lucide-react'

interface ProductToolbarProps {
  productCount: number
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
  sortBy: string
  onSortChange: (sort: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  onFilterToggle?: () => void
  isMobileFilterOpen?: boolean
}

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'trending', label: 'Trending' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
]

export function ProductToolbar({
  productCount,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onFilterToggle,
  isMobileFilterOpen,
}: ProductToolbarProps) {
  return (
    <div className="bg-background border border-border rounded-lg p-4 sticky top-20 z-30 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
        />
      </div>

      {/* Toolbar Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Left: Product Count */}
        <div className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{productCount}</span> products
        </div>

        {/* Right: Sort and View Options */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={e => onSortChange(e.target.value)}
            className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent transition-all flex-1 sm:flex-none"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* View Toggle */}
          <div className="flex gap-1 border border-border rounded-lg p-1 bg-background">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded transition-all ${
                viewMode === 'grid'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Grid View"
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded transition-all ${
                viewMode === 'list'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="List View"
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Filter Toggle */}
          {onFilterToggle && (
            <button
              onClick={onFilterToggle}
              className={`md:hidden p-2 rounded-lg border transition-all ${
                isMobileFilterOpen
                  ? 'bg-accent text-accent-foreground border-accent'
                  : 'border-border text-foreground hover:border-accent'
              }`}
              title="Toggle Filters"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
