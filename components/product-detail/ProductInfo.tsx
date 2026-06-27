'use client'

import { useState } from 'react'
import { Heart, Share2, ShoppingCart, Check } from 'lucide-react'

interface ProductInfoProps {
  id: string
  title: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  colors: string[]
  sizes: string[]
  onAddToCart: (quantity: number, color: string, size: string) => void
}

export function ProductInfo({
  id,
  title,
  price,
  originalPrice,
  rating,
  reviews,
  colors,
  sizes,
  onAddToCart,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(colors[0])
  const [selectedSize, setSelectedSize] = useState(sizes[0])
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  const handleAddToCart = () => {
    onAddToCart(quantity, selectedColor, selectedSize)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  const colorMap: Record<string, string> = {
    'Black': '#000000',
    'White': '#FFFFFF',
    'Red': '#EF4444',
    'Blue': '#3B82F6',
    'Green': '#10B981',
    'Gray': '#6B7280',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`text-lg ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-muted'}`}
                  >
                    ★
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {rating} ({reviews} reviews)
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Heart
              className={`w-6 h-6 ${
                isWishlisted ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-foreground">${price}</span>
          {originalPrice && (
            <>
              <span className="text-lg text-muted-foreground line-through">${originalPrice}</span>
              <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                -{discount}%
              </span>
            </>
          )}
        </div>
        <p className="text-sm text-green-600 font-semibold">In Stock (12 available)</p>
      </div>

      {/* Color Selector */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Color: <span className="text-accent">{selectedColor}</span>
        </label>
        <div className="flex gap-3">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`relative w-10 h-10 rounded-full border-2 transition-all ${
                selectedColor === color ? 'border-accent scale-110' : 'border-border'
              }`}
              style={{ backgroundColor: colorMap[color] || '#E5E7EB' }}
              title={color}
            >
              {selectedColor === color && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Check className="w-5 h-5 text-white drop-shadow" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">
          Size: <span className="text-accent">{selectedSize}</span>
        </label>
        <div className="flex gap-2 flex-wrap">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 border-2 rounded-lg font-semibold transition-all ${
                selectedSize === size
                  ? 'bg-accent text-accent-foreground border-accent'
                  : 'border-border text-foreground hover:border-accent'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-3">Quantity</label>
        <div className="flex items-center border border-border rounded-lg w-fit">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 hover:bg-muted transition-colors"
          >
            −
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-12 text-center border-x border-border bg-transparent font-semibold"
          />
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-2 hover:bg-muted transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={handleAddToCart}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            justAdded
              ? 'bg-green-500 text-white'
              : 'bg-accent text-accent-foreground hover:bg-accent/90'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-5 h-5" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </>
          )}
        </button>
        <button className="flex-1 px-6 py-3 rounded-lg font-semibold border-2 border-primary text-primary hover:bg-primary/5 transition-colors">
          Buy Now
        </button>
      </div>

      {/* Share */}
      <div className="pt-2 border-t border-border">
        <button className="flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80 transition-colors">
          <Share2 className="w-4 h-4" />
          Share Product
        </button>
      </div>
    </div>
  )
}
