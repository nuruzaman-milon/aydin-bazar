'use client'

import React, { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'

interface SimpleSidebarProps {
  sortBy: string
  onSortChange: (sortBy: string) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  categoryFilter: string[]
  onCategoryChange: (categories: string[]) => void
  isOpen?: boolean
  onClose?: () => void
}

const categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Beauty', 'Books']
const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rating' },
  { value: 'reviews', label: 'Most Reviewed' },
  { value: 'trending', label: 'Trending' },
]

export function SimpleSidebar({
  sortBy,
  onSortChange,
  priceRange,
  onPriceChange,
  categoryFilter,
  onCategoryChange,
  isOpen = true,
  onClose,
}: SimpleSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    sort: true,
    price: true,
    category: true,
  })

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleCategoryChange = (category: string) => {
    const updated = categoryFilter.includes(category)
      ? categoryFilter.filter(c => c !== category)
      : [...categoryFilter, category]
    onCategoryChange(updated)
  }

  const handlePriceChange = (value: number, index: 0 | 1) => {
    const newRange: [number, number] = [...priceRange]
    newRange[index] = value
    if (newRange[0] <= newRange[1]) {
      onPriceChange(newRange)
    }
  }

  return (
    <aside
      className={`bg-background rounded-lg border border-border p-6 h-fit sticky top-24 ${
        isOpen ? 'block' : 'hidden'
      } md:block`}
    >
      {/* Close Button Mobile */}
      <div className="flex items-center justify-between mb-6 md:hidden">
        <h2 className="text-lg font-bold text-foreground">Filters</h2>
        <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Sort Section */}
      <div className="mb-8">
        <button
          onClick={() => toggleSection('sort')}
          className="w-full flex items-center justify-between py-3 font-semibold text-foreground hover:text-accent transition-colors"
        >
          <span>Sort By</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.sort ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedSections.sort && (
          <div className="space-y-3 mt-4 pl-4 border-l-2 border-muted">
            {sortOptions.map(option => (
              <label key={option.value} className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={sortBy === option.value}
                  onChange={() => onSortChange(option.value)}
                  className="w-4 h-4 accent-accent"
                />
                <span className="ml-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-muted my-6" />

      {/* Price Range Section */}
      <div className="mb-8">
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between py-3 font-semibold text-foreground hover:text-accent transition-colors"
        >
          <span>Price Range</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedSections.price && (
          <div className="mt-4 space-y-4 pl-4 border-l-2 border-muted">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                Min Price: ${priceRange[0]}
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[0]}
                onChange={e => handlePriceChange(parseInt(e.target.value), 0)}
                className="w-full accent-accent"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                Max Price: ${priceRange[1]}
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[1]}
                onChange={e => handlePriceChange(parseInt(e.target.value), 1)}
                className="w-full accent-accent"
              />
            </div>
            <div className="pt-2 text-sm font-semibold text-foreground">
              ${priceRange[0]} - ${priceRange[1]}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-muted my-6" />

      {/* Category Section */}
      <div>
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between py-3 font-semibold text-foreground hover:text-accent transition-colors"
        >
          <span>Category</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedSections.category && (
          <div className="space-y-3 mt-4 pl-4 border-l-2 border-muted">
            {categories.map(category => (
              <label key={category} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={categoryFilter.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                  className="w-4 h-4 accent-accent rounded"
                />
                <span className="ml-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {category}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
