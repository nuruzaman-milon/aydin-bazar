'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { StickyHeader } from '@/components/sections/StickyHeader'
import { CheckoutForm } from '@/components/checkout/CheckoutForm'
import { CheckoutSummary } from '@/components/checkout/CheckoutSummary'
import { useCart } from '@/lib/cart-context'
import { Footer } from '@/components/sections/Footer'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  if (items.length === 0) {
    return (
      <>
        <StickyHeader />
        <main className="bg-background min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground">Your Cart is Empty</h1>
              <p className="text-muted-foreground">Add items to your cart before checking out</p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const handleCheckoutComplete = async (data: any) => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      clearCart()
      // Redirect to success page with order ID
      router.push(`/order-success?orderId=ORD-${Date.now()}`)
    }, 2000)
  }

  return (
    <>
      <StickyHeader />
      <main className="bg-background min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <div className="border border-border rounded-lg p-6">
                <CheckoutForm onCheckoutComplete={handleCheckoutComplete} />
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <CheckoutSummary />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
