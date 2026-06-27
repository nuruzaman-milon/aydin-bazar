'use client'

import { useState } from 'react'
import { ChevronRight, MapPin, Truck, CreditCard, CheckCircle } from 'lucide-react'

interface CheckoutFormProps {
  onCheckoutComplete: (data: any) => void
}

export function CheckoutForm({ onCheckoutComplete }: CheckoutFormProps) {
  const [step, setStep] = useState<'shipping' | 'delivery' | 'payment' | 'review'>('shipping')
  const [formData, setFormData] = useState({
    // Shipping
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',

    // Billing
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
    sameAsShipping: true,

    // Delivery
    deliveryMethod: 'standard',

    // Payment
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',

    // Promo
    promoCode: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleNext = () => {
    if (step === 'shipping') setStep('delivery')
    else if (step === 'delivery') setStep('payment')
    else if (step === 'payment') setStep('review')
  }

  const handleBack = () => {
    if (step === 'delivery') setStep('shipping')
    else if (step === 'payment') setStep('delivery')
    else if (step === 'review') setStep('payment')
  }

  const handleSubmit = () => {
    onCheckoutComplete(formData)
  }

  const steps = [
    { id: 'shipping', label: 'Shipping', icon: MapPin },
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'review', label: 'Review', icon: CheckCircle },
  ]

  return (
    <div className="space-y-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, index) => {
          const Icon = s.icon
          const isActive = s.id === step
          const isCompleted = ['shipping', 'delivery', 'payment', 'review'].indexOf(s.id) < ['shipping', 'delivery', 'payment', 'review'].indexOf(step)

          return (
            <div key={s.id} className="flex-1 flex items-center">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : index + 1}
                </div>
                <span className="text-xs font-semibold mt-2 text-center text-muted-foreground">{s.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 transition-colors ${
                    isCompleted ? 'bg-green-500' : 'bg-border'
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Shipping Address */}
      {step === 'shipping' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">Shipping Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground md:col-span-2"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground md:col-span-2"
            />
            <input
              type="text"
              name="address"
              placeholder="Street Address"
              value={formData.address}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground md:col-span-2"
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <input
              type="text"
              name="zipCode"
              placeholder="ZIP Code"
              value={formData.zipCode}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <select
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            >
              <option value="">Select Country</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
            </select>
          </div>

          <h3 className="text-lg font-bold text-foreground mt-6">Billing Address</h3>
          <label className="flex items-center gap-2 text-foreground font-semibold">
            <input
              type="checkbox"
              name="sameAsShipping"
              checked={formData.sameAsShipping}
              onChange={handleInputChange}
              className="w-4 h-4 rounded"
            />
            Same as shipping address
          </label>

          {!formData.sameAsShipping && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <input
                type="text"
                name="billingAddress"
                placeholder="Street Address"
                value={formData.billingAddress}
                onChange={handleInputChange}
                className="px-4 py-2 border border-border rounded-lg bg-background text-foreground md:col-span-2"
              />
              <input
                type="text"
                name="billingCity"
                placeholder="City"
                value={formData.billingCity}
                onChange={handleInputChange}
                className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
              />
              <input
                type="text"
                name="billingState"
                placeholder="State"
                value={formData.billingState}
                onChange={handleInputChange}
                className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
              />
              <input
                type="text"
                name="billingZipCode"
                placeholder="ZIP Code"
                value={formData.billingZipCode}
                onChange={handleInputChange}
                className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
              />
            </div>
          )}
        </div>
      )}

      {/* Delivery Method */}
      {step === 'delivery' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">Delivery Options</h3>
          <div className="space-y-2">
            {[
              { id: 'standard', label: 'Standard Delivery', time: '3-5 business days', price: '$9.99' },
              { id: 'express', label: 'Express Delivery', time: '1-2 business days', price: '$24.99' },
              { id: 'overnight', label: 'Overnight Delivery', time: 'Next business day', price: '$49.99' },
            ].map((option) => (
              <label
                key={option.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.deliveryMethod === option.id
                    ? 'border-accent bg-accent/5'
                    : 'border-border hover:border-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value={option.id}
                  checked={formData.deliveryMethod === option.id}
                  onChange={handleInputChange}
                  className="w-4 h-4"
                />
                <span className="ml-3 font-semibold text-foreground">
                  {option.label} <span className="text-muted-foreground">({option.time})</span> - {option.price}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Payment */}
      {step === 'payment' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">Payment Information</h3>
          <input
            type="text"
            name="cardName"
            placeholder="Name on Card"
            value={formData.cardName}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground"
          />
          <input
            type="text"
            name="cardNumber"
            placeholder="Card Number"
            value={formData.cardNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground font-mono"
            maxLength={19}
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="expiryDate"
              placeholder="MM/YY"
              value={formData.expiryDate}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <input
              type="text"
              name="cvv"
              placeholder="CVV"
              value={formData.cvv}
              onChange={handleInputChange}
              className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
              maxLength={3}
            />
          </div>

          <h3 className="text-lg font-bold text-foreground mt-6">Promo Code</h3>
          <div className="flex gap-2">
            <input
              type="text"
              name="promoCode"
              placeholder="Enter promo code"
              value={formData.promoCode}
              onChange={handleInputChange}
              className="flex-1 px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            />
            <button className="px-4 py-2 bg-muted text-foreground rounded-lg font-semibold hover:bg-muted/80 transition-colors">
              Apply
            </button>
          </div>
        </div>
      )}

      {/* Review */}
      {step === 'review' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">Review Your Order</h3>
          <div className="border border-border rounded-lg p-4 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Shipping Address</p>
              <p className="font-semibold text-foreground">
                {formData.firstName} {formData.lastName}
              </p>
              <p className="text-sm text-muted-foreground">
                {formData.address}, {formData.city}, {formData.state} {formData.zipCode}
              </p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-sm text-muted-foreground">Delivery Method</p>
              <p className="font-semibold text-foreground">
                {formData.deliveryMethod === 'express'
                  ? 'Express (1-2 days)'
                  : formData.deliveryMethod === 'overnight'
                    ? 'Overnight'
                    : 'Standard (3-5 days)'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 pt-6">
        {step !== 'shipping' && (
          <button
            onClick={handleBack}
            className="flex-1 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
          >
            Back
          </button>
        )}
        {step !== 'review' ? (
          <button
            onClick={handleNext}
            className="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            Complete Order
          </button>
        )}
      </div>
    </div>
  )
}
