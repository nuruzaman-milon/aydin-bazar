'use client'

import React, { useState } from 'react'
import { Mail, Check } from 'lucide-react'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubscribed(true)
      setEmail('')
      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000)
    }, 500)
  }

  return (
    <section className="py-12 md:py-16 bg-white border-t border-border">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Stay Connected
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Subscribe to our newsletter and be the first to know about new arrivals, special offers, and exclusive deals.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex-1 relative">
            <Mail className="absolute left-4 top-3 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-background text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-accent"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || isSubscribed}
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-all disabled:opacity-70 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
                Subscribing...
              </>
            ) : isSubscribed ? (
              <>
                <Check className="w-5 h-5" />
                Subscribed!
              </>
            ) : (
              'Subscribe'
            )}
          </button>
        </form>

        {/* Success Message */}
        {isSubscribed && (
          <p className="text-accent text-sm font-medium animate-fade-in">
            ✓ Thank you for subscribing! Check your email for a special offer.
          </p>
        )}

        {/* Privacy Notice */}
        <p className="text-sm text-muted-foreground mt-6">
          We&apos;ll never share your email. Unsubscribe anytime.
        </p>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </section>
  )
}
