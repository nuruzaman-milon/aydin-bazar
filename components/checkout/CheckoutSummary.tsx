'use client'

import { useCart } from '@/lib/cart-context'

export function CheckoutSummary() {
  const { items, getTotal } = useCart()

  const subtotal = getTotal()
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = (subtotal + shipping) * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="border border-border rounded-lg p-6 space-y-4 h-fit sticky top-20">
      <h3 className="text-lg font-bold text-foreground">Order Summary</h3>

      {/* Items */}
      <div className="max-h-60 overflow-y-auto space-y-2 border-b border-border pb-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <div>
              <p className="text-foreground line-clamp-1">{item.title}</p>
              <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
            </div>
            <p className="font-semibold text-foreground">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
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
    </div>
  )
}
