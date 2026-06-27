'use client'

import { useSearchParams } from 'next/navigation'
import { CheckCircle, Download, Mail, Printer, Home } from 'lucide-react'
import Link from 'next/link'
import { StickyHeader } from '@/components/sections/StickyHeader'
import { Footer } from '@/components/sections/Footer'
import { useCart } from '@/lib/cart-context'

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId') || 'ORD-123456'
  const { items, getTotal } = useCart()

  // Mock order data
  const orderData = {
    orderId,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    status: 'Order Confirmed',
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    items: items.length > 0 ? items : [
      { id: '1', title: 'Premium Laptop', quantity: 1, price: 999, image: '', color: 'Gray', size: 'N/A' },
      { id: '2', title: 'Wireless Headphones', quantity: 1, price: 149, image: '', color: 'Black', size: 'One Size' },
    ],
    subtotal: items.length > 0 ? getTotal() : 1148,
    shipping: 0,
    tax: items.length > 0 ? (getTotal() * 0.08) : (1148 * 0.08),
    total: items.length > 0 ? (getTotal() + (getTotal() * 0.08)) : 1239.84,
    shippingAddress: {
      name: 'John Doe',
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
    },
    trackingNumber: 'TRK-' + Math.random().toString(36).substring(2, 11).toUpperCase(),
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadInvoice = () => {
    // In a real app, this would generate and download a PDF
    alert('Invoice would be downloaded as PDF')
  }

  return (
    <>
      <StickyHeader />
      <main className="bg-background min-h-screen py-8">
        <div className="max-w-2xl mx-auto px-4 space-y-8">
          {/* Success Message */}
          <div className="border border-green-500 bg-green-500/5 rounded-lg p-6 text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Order Confirmed!</h1>
            <p className="text-muted-foreground">
              Thank you for your purchase. We&apos;ve sent a confirmation email to your registered email address.
            </p>
          </div>

          {/* Order Details */}
          <div className="border border-border rounded-lg p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Order ID</p>
                <p className="font-bold text-foreground text-lg">{orderData.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Order Date</p>
                <p className="font-bold text-foreground">{orderData.date}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="font-bold text-foreground">{orderData.estimatedDelivery}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tracking Number</p>
                <p className="font-bold text-foreground text-sm">{orderData.trackingNumber}</p>
              </div>
            </div>
          </div>

          {/* Invoice */}
          <div className="border border-border rounded-lg p-8 bg-white text-black space-y-6">
            {/* Header */}
            <div className="border-b border-gray-300 pb-4 print:border-black">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold">INVOICE</h2>
                  <p className="text-sm text-gray-600">Order #{orderData.orderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">Date: {orderData.date}</p>
                  <p className="text-sm text-gray-600">Time: {orderData.time}</p>
                </div>
              </div>
            </div>

            {/* Billing and Shipping Info */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold mb-2">Bill To:</h3>
                <div className="text-sm space-y-1">
                  <p>{orderData.shippingAddress.name}</p>
                  <p>{orderData.shippingAddress.address}</p>
                  <p>{orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}</p>
                  <p>{orderData.shippingAddress.country}</p>
                </div>
              </div>
              <div>
                <h3 className="font-bold mb-2">Ship To:</h3>
                <div className="text-sm space-y-1">
                  <p>{orderData.shippingAddress.name}</p>
                  <p>{orderData.shippingAddress.address}</p>
                  <p>{orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}</p>
                  <p>{orderData.shippingAddress.country}</p>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-2 px-2 font-semibold">Product</th>
                    <th className="text-center py-2 px-2 font-semibold">Qty</th>
                    <th className="text-right py-2 px-2 font-semibold">Price</th>
                    <th className="text-right py-2 px-2 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orderData.items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-200">
                      <td className="py-3 px-2 text-sm">
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="text-xs text-gray-600">{item.color} • {item.size}</p>
                        </div>
                      </td>
                      <td className="text-center py-3 px-2 text-sm">{item.quantity}</td>
                      <td className="text-right py-3 px-2 text-sm">${item.price.toFixed(2)}</td>
                      <td className="text-right py-3 px-2 text-sm font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${orderData.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping:</span>
                  <span>{orderData.shipping === 0 ? 'FREE' : `$${orderData.shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm border-t border-gray-300 pt-2">
                  <span>Tax:</span>
                  <span>${orderData.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t-2 border-gray-300 pt-2">
                  <span>Total:</span>
                  <span>${orderData.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-300 pt-4 text-center text-xs text-gray-600">
              <p>Thank you for your business!</p>
              <p>Tracking Number: {orderData.trackingNumber}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              onClick={handleDownloadInvoice}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Invoice
            </button>
            <a
              href={`mailto:order@example.com?subject=Order%20${orderData.orderId}`}
              className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Receipt
            </a>
            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Order Status */}
          <div className="border border-border rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-foreground">Order Status</h3>
            <div className="space-y-3">
              {[
                { status: 'Order Confirmed', completed: true },
                { status: 'Processing', completed: true },
                { status: 'Shipped', completed: false },
                { status: 'Delivered', completed: false },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      item.completed
                        ? 'bg-green-500 text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {item.completed ? '✓' : index + 1}
                  </div>
                  <span className={item.completed ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
