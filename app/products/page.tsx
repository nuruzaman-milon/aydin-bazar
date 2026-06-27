'use client'

import React, { useState, useMemo } from 'react'
import { PRODUCTS } from '@/lib/constants'
import { StickyHeader } from '@/components/sections/StickyHeader'
import { SimpleSidebar } from '@/components/products/SimpleSidebar'
import { ProductToolbar } from '@/components/products/ProductToolbar'
import { ProductGrid } from '@/components/products/ProductGrid'
import { Pagination } from '@/components/products/Pagination'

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

const ITEMS_PER_PAGE = 12

export default function ProductsPage() {
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    brands: [],
    priceRange: [0, 1000],
    rating: [],
    availability: [],
    discount: [],
    colors: [],
    sizes: [],
  })

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let products = [...PRODUCTS]

    // Search filter
    if (searchQuery) {
      products = products.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Price filter
    products = products.filter(
      p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    )

    // Category filter
    if (filters.categories.length > 0) {
      products = products.filter(p => filters.categories.includes(p.category))
    }

    // Rating filter
    if (filters.rating.length > 0) {
      products = products.filter(p => filters.rating.some(r => p.rating >= r))
    }

    // Sorting
    switch (sortBy) {
      case 'price-low-high':
        products.sort((a, b) => a.price - b.price)
        break
      case 'price-high-low':
        products.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        products.sort((a, b) => b.rating - a.rating)
        break
      case 'reviews':
        products.sort((a, b) => b.reviews - a.reviews)
        break
      case 'trending':
        products.sort((a, b) => b.reviews - a.reviews)
        break
      case 'newest':
      default:
        products.sort((a, b) => {
          const aId = typeof a.id === 'string' ? parseInt(a.id) : a.id
          const bId = typeof b.id === 'string' ? parseInt(b.id) : b.id
          return bId - aId
        })
        break
    }

    return products
  }, [filters, sortBy, searchQuery])

  // Paginate products
  const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedProducts = filteredAndSortedProducts.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  return (
    <main className="w-full">
      <StickyHeader />

      {/* Page Header */}
      <section className="bg-background border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Our Products</h1>
          <p className="text-muted-foreground">
            Browse our complete collection of premium products
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <SimpleSidebar
              sortBy={sortBy}
              onSortChange={setSortBy}
              priceRange={filters.priceRange}
              onPriceChange={(range) => handleFilterChange({ ...filters, priceRange: range })}
              categoryFilter={filters.categories}
              onCategoryChange={(categories) => handleFilterChange({ ...filters, categories })}
              isOpen={isMobileFilterOpen}
              onClose={() => setIsMobileFilterOpen(false)}
            />
          </div>

          {/* Products */}
          <div className="md:col-span-3 space-y-6">
            {/* Toolbar */}
            <ProductToolbar
              productCount={filteredAndSortedProducts.length}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortBy={sortBy}
              onSortChange={setSortBy}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onFilterToggle={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              isMobileFilterOpen={isMobileFilterOpen}
            />

            {/* Product Grid */}
            <ProductGrid
              products={paginatedProducts}
              viewMode={viewMode}
              isLoading={false}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalItems={filteredAndSortedProducts.length}
                itemsPerPage={ITEMS_PER_PAGE}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
