'use client'

import { Heart, ShoppingCart } from 'lucide-react'
import { Badge } from '@/components/Badge'
import Link from 'next/link'

interface Product {
  id: string
  title: string
  price: number
  image: string
  rating: number
  reviews: number
  isNew?: boolean
  isTrending?: boolean
  discountPrice?: number
}

interface RelatedProductsProps {
  title: string
  products: Product[]
}

export function RelatedProducts({ title, products }: RelatedProductsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="group border border-border rounded-lg overflow-hidden hover:border-accent transition-all hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative w-full bg-muted aspect-square overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Badges */}
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {product.discountPrice && (
                  <Badge className="bg-red-500 text-white">
                    -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                  </Badge>
                )}
                {product.isNew && (
                  <Badge className="bg-blue-500 text-white">New</Badge>
                )}
              </div>

              {/* Quick Add */}
              <button
                onClick={(e) => {
                  e.preventDefault()
                  // Add to cart logic
                }}
                className="absolute bottom-2 right-2 bg-accent text-accent-foreground p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-3 space-y-2">
              <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                {product.title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xs ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400'
                          : 'text-muted'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">({product.reviews})</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground">
                  ${product.discountPrice || product.price}
                </span>
                {product.discountPrice && (
                  <span className="text-xs text-muted-foreground line-through">
                    ${product.price}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
