'use client'

import React, { useState } from 'react'
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react'
import { Badge } from '@/components/Badge'
import Image from 'next/image'

interface Product {
  id: string
  title: string
  price: number
  discountPrice?: number
  image: string
  rating: number
  reviews: number
  category: string
  isNew?: boolean
  isTrending?: boolean
  isFlashSale?: boolean
}

interface ProductGridProps {
  products: Product[]
  viewMode: 'grid' | 'list'
  isLoading?: boolean
}

export function ProductGrid({ products, viewMode, isLoading }: ProductGridProps) {
  const [hoveredImage, setHoveredImage] = useState<Record<number, number>>({})
  const [wishlist, setWishlist] = useState<Set<number>>(new Set())
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const toggleWishlist = (id: number, e: React.MouseEvent) => {
    e.preventDefault()
    setWishlist(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  if (isLoading) {
    return (
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {[...Array(9)].map((_, i) => (
          <div key={i} className={viewMode === 'grid' ? '' : 'flex gap-4'}>
            <div className="bg-muted rounded-lg h-64 md:h-80 animate-pulse" />
            {viewMode === 'list' && (
              <div className="flex-1 space-y-2">
                <div className="bg-muted rounded h-4 w-3/4 animate-pulse" />
                <div className="bg-muted rounded h-4 w-1/2 animate-pulse" />
                <div className="bg-muted rounded h-4 w-1/3 animate-pulse" />
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-2xl font-bold text-foreground mb-2">No products found</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Try adjusting your filters or search query to find what you&apos;re looking for.
        </p>
      </div>
    )
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-background border border-border rounded-lg p-4 hover:shadow-lg transition-all flex gap-4 group"
          >
            {/* Image */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
            />
              {product.discountPrice && (
                <Badge className="absolute top-3 right-3 bg-red-500 text-white">
                  -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                </Badge>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-bold text-foreground group-hover:text-accent transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
              </div>
                  <button
                    onClick={e => toggleWishlist(product.id as unknown as number, e)}
                    className="flex-shrink-0 p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${wishlist.has(product.id as unknown as number) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`}
                    />
              </button>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
              Premium quality product with excellent durability
            </p>
          </div>

              {/* Price and Actions */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-foreground">
                    ${product.discountPrice || product.price}
                  </span>
                  {product.discountPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.price}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-accent">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    <span className="hidden sm:inline">Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Grid View
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <div
          key={product.id}
          className="group bg-background border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
        >
          {/* Image Container */}
          <div
            className="relative w-full h-64 md:h-72 bg-muted overflow-hidden"
            onMouseEnter={() => setHoveredImage({ ...hoveredImage, [product.id]: 1 })}
            onMouseLeave={() => setHoveredImage({ ...hoveredImage, [product.id]: 0 })}
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
              <div className="flex flex-col gap-2">
                {product.discountPrice && (
                  <Badge className="bg-red-500 text-white">
                    -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                  </Badge>
                )}
                {product.isTrending && (
                  <Badge className="bg-accent text-accent-foreground">Trending</Badge>
                )}
                {product.isNew && (
                  <Badge className="bg-blue-500 text-white">New</Badge>
                )}
              </div>
              {product.isFlashSale && (
                <Badge className="bg-yellow-500 text-white">Flash Sale</Badge>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="p-2.5 bg-white/90 hover:bg-white rounded-lg transition-colors text-black">
                <Eye className="w-5 h-5" />
              </button>
              <button
                onClick={e => toggleWishlist(product.id, e)}
                className="p-2.5 bg-white/90 hover:bg-white rounded-lg transition-colors text-black"
              >
                <Heart className={`w-5 h-5 ${wishlist.has(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
              <button className="flex-1 mx-4 px-4 py-2.5 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-semibold flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Add
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-accent transition-colors">
              {product.title}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-foreground">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg font-bold text-foreground">
                ${product.discountPrice || product.price}
              </span>
              {product.discountPrice && (
                <span className="text-sm text-muted-foreground line-through">${product.price}</span>
              )}
            </div>

            {/* Mobile Add to Cart */}
            <button className="w-full md:hidden px-3 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium text-sm flex items-center justify-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
