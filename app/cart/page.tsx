'use client'

import { useState } from 'react'
import { Trash2, Plus, Minus, Gift, Tag } from 'lucide-react'
import Link from 'next/link'
import { StickyHeader } from '@/components/sections/StickyHeader'
import { useCart } from '@/lib/cart-context'
import { Footer } from '@/components/sections/Footer'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCart()
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null)
  const [giftCard, setGiftCard] = useState('')
  const [appliedGiftCard, setAppliedGiftCard] = useState<{ code: string; balance: number } | null>(null)

  const subtotal = getTotal()
  const shipping = subtotal > 50 ? 0 : 9.99
  const couponDiscount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const tax = (subtotal - couponDiscount + shipping) * 0.08
  const total = subtotal - couponDiscount + shipping + tax

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE20') {
      setAppliedCoupon({ code: 'SAVE20', discount: 20 })
      setCouponCode('')
    }
  }

  const handleApplyGiftCard = () => {
    if (giftCard.length === 16) {
      setAppliedGiftCard({ code: giftCard, balance: 50 })
      setGiftCard('')
    }
  }

  if (items.length === 0) {
    return (
      <>
        <StickyHeader />
        <main className="bg-background min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground">Your Cart is Empty</h1>
              <p className="text-muted-foreground">Explore our products and add items to your cart</p>
              <Link
                href="/products"
                className="inline-block mt-6 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent/90"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <StickyHeader />
      <main className="bg-background min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="border border-border rounded-lg overflow-hidden">
                {/* Header */}
                <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-muted font-semibold text-foreground">
                  <div className="col-span-5">Product</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-3 text-right">Total</div>
                </div>

                {/* Items */}
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-4 px-4 py-4 border-t border-border items-center hover:bg-muted/50 transition-colors"
                  >
                    {/* Product */}
                    <div className="col-span-5 flex gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded bg-muted"
                      />
                      <div>
                        <h4 className="font-semibold text-foreground line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {item.color} • {item.size}
                        </p>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-2 flex justify-center">
                      <div className="flex items-center border border-border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-muted"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-muted"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-2 text-right font-semibold text-foreground">
                      ${item.price.toFixed(2)}
                    </div>

                    {/* Total */}
                    <div className="col-span-3 flex justify-between items-center">
                      <span className="font-bold text-accent">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 hover:bg-red-500/10 text-red-500 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 space-y-4">
              {/* Coupon */}
              <div className="border border-border rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Promo Code
                </h3>
                {!appliedCoupon ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Enter code (SAVE20)"
                      className="flex-1 px-3 py-2 border border-border rounded-lg text-sm bg-background"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors text-sm"
                    >
                      Apply
                    </button>
                  </div>
                ) : (
                  <div className="bg-green-500/10 border border-green-500 p-2 rounded text-sm text-green-700 font-semibold">
                    ✓ {appliedCoupon.code} applied ({appliedCoupon.discount}% off)
                  </div>
                )}
              </div>

              {/* Gift Card */}
              <div className="border border-border rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Gift Card
                </h3>
                {!appliedGiftCard ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={giftCard}
                      onChange={(e) => setGiftCard(e.target.value)}
                      placeholder="16-digit code"
                      maxLength={16}
                      className="flex-1 px-3 py-2 border border-border rounded-lg text-sm bg-background"
                    />
                    <button
                      onClick={handleApplyGiftCard}
                      className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors text-sm"
                    >
                      Apply
                    </button>
                  </div>
                ) : (
                  <div className="bg-blue-500/10 border border-blue-500 p-2 rounded text-sm text-blue-700 font-semibold">
                    ✓ Gift Card: ${appliedGiftCard.balance.toFixed(2)}
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="border border-border rounded-lg p-4 space-y-3 sticky top-20">
                <h3 className="font-bold text-lg text-foreground">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Discount ({appliedCoupon.discount}%)</span>
                      <span>-${couponDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground border-t border-border pt-2">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-foreground border-t border-border pt-2">
                    <span>Total</span>
                    <span className="text-accent">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full block text-center bg-accent text-accent-foreground py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/products"
                  className="w-full block text-center border-2 border-accent text-accent py-2 rounded-lg font-semibold hover:bg-accent/5 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
