'use client'

import React, { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'

interface Filters {
  categories: string[]
  brands: string[]
  priceRange: [number, number]
  rating: number[]
  availability: string[]
  discount: string[]
  colors: string[]
  sizes: string[]
}

interface FilterSidebarProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
  onClose?: () => void
  isOpen?: boolean
}

const categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Beauty', 'Books']
const brands = ['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'LG']
const colors = ['Black', 'White', 'Blue', 'Red', 'Green', 'Gray']
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const ratings = [5, 4, 3, 2, 1]
const discounts = ['10% or more', '20% or more', '30% or more', '50% or more']

export function FilterSidebar({ filters, onFiltersChange, onClose, isOpen = true }: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    brand: true,
    price: true,
    rating: false,
    availability: false,
    discount: false,
    color: false,
    size: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleCategoryChange = (category: string) => {
    const updated = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category]
    onFiltersChange({ ...filters, categories: updated })
  }

  const handleBrandChange = (brand: string) => {
    const updated = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand]
    onFiltersChange({ ...filters, brands: updated })
  }

  const handleColorChange = (color: string) => {
    const updated = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color]
    onFiltersChange({ ...filters, colors: updated })
  }

  const handleSizeChange = (size: string) => {
    const updated = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size]
    onFiltersChange({ ...filters, sizes: updated })
  }

  const handleRatingChange = (rating: number) => {
    const updated = filters.rating.includes(rating)
      ? filters.rating.filter(r => r !== rating)
      : [...filters.rating, rating]
    onFiltersChange({ ...filters, rating: updated })
  }

  const handleAvailabilityChange = (status: string) => {
    const updated = filters.availability.includes(status)
      ? filters.availability.filter(a => a !== status)
      : [...filters.availability, status]
    onFiltersChange({ ...filters, availability: updated })
  }

  const handleDiscountChange = (discount: string) => {
    const updated = filters.discount.includes(discount)
      ? filters.discount.filter(d => d !== discount)
      : [...filters.discount, discount]
    onFiltersChange({ ...filters, discount: updated })
  }

  const handlePriceChange = (value: number, index: 0 | 1) => {
    const newRange: [number, number] = [...filters.priceRange]
    newRange[index] = value
    onFiltersChange({ ...filters, priceRange: newRange })
  }

  const handleReset = () => {
    onFiltersChange({
      categories: [],
      brands: [],
      priceRange: [0, 1000],
      rating: [],
      availability: [],
      discount: [],
      colors: [],
      sizes: [],
    })
  }

  const sidebarContent = (
    <div className="space-y-6">
      {/* Header with close button */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">Filters</h3>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Category</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.category && (
          <div className="space-y-2">
            {categories.map(cat => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-sm text-foreground group-hover:text-accent transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brands */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('brand')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Brand</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.brand ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.brand && (
          <div className="space-y-2">
            {brands.map(brand => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-sm text-foreground group-hover:text-accent transition-colors">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Price Range</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Min: ${filters.priceRange[0]}</label>
              <input
                type="range"
                min="0"
                max="1000"
                value={filters.priceRange[0]}
                onChange={e => handlePriceChange(Number(e.target.value), 0)}
                className="w-full h-2 bg-muted rounded-lg accent-accent"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Max: ${filters.priceRange[1]}</label>
              <input
                type="range"
                min="0"
                max="1000"
                value={filters.priceRange[1]}
                onChange={e => handlePriceChange(Number(e.target.value), 1)}
                className="w-full h-2 bg-muted rounded-lg accent-accent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('rating')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Rating</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.rating && (
          <div className="space-y-2">
            {ratings.map(rating => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.rating.includes(rating)}
                  onChange={() => handleRatingChange(rating)}
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-sm text-foreground group-hover:text-accent transition-colors">
                  {rating}★ & up
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Availability */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('availability')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Availability</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.availability ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.availability && (
          <div className="space-y-2">
            {['In Stock', 'Out of Stock', 'Pre-order'].map(status => (
              <label key={status} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.availability.includes(status)}
                  onChange={() => handleAvailabilityChange(status)}
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-sm text-foreground group-hover:text-accent transition-colors">{status}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Discount */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('discount')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Discount</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.discount ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.discount && (
          <div className="space-y-2">
            {discounts.map(discount => (
              <label key={discount} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.discount.includes(discount)}
                  onChange={() => handleDiscountChange(discount)}
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-sm text-foreground group-hover:text-accent transition-colors">{discount}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Colors */}
      <div className="border-b border-border pb-4">
        <button
          onClick={() => toggleSection('color')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Color</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.color ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.color && (
          <div className="flex flex-wrap gap-3">
            {colors.map(color => {
              const colorMap: Record<string, string> = {
                'Black': 'bg-black',
                'White': 'bg-white border border-border',
                'Blue': 'bg-blue-500',
                'Red': 'bg-red-500',
                'Green': 'bg-accent',
                'Gray': 'bg-gray-500',
              }
              return (
                <button
                  key={color}
                  onClick={() => handleColorChange(color)}
                  className={`w-8 h-8 rounded-full ${colorMap[color]} transition-all ${
                    filters.colors.includes(color) ? 'ring-2 ring-offset-2 ring-accent' : ''
                  }`}
                  title={color}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Sizes */}
      <div className="pb-4">
        <button
          onClick={() => toggleSection('size')}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4 className="font-semibold text-foreground">Size</h4>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expandedSections.size ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.size && (
          <div className="grid grid-cols-3 gap-2">
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => handleSizeChange(size)}
                className={`py-2 px-3 rounded border transition-all text-sm font-medium ${
                  filters.sizes.includes(size)
                    ? 'bg-accent text-accent-foreground border-accent'
                    : 'border-border text-foreground hover:border-accent'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="w-full py-3 px-4 rounded-lg border border-border text-foreground hover:bg-muted transition-colors font-medium"
      >
        Reset Filters
      </button>
    </div>
  )

  // Mobile drawer
  if (!isOpen) return null

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <div className="bg-background rounded-lg border border-border p-6 h-fit sticky top-20">
          {sidebarContent}
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className="md:hidden fixed inset-0 z-40">
        <div
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={onClose}
        />
        <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-background border-r border-border shadow-lg overflow-y-auto p-6">
          {sidebarContent}
        </div>
      </div>
    </>
  )
}
