'use client'

import { useState } from 'react'
import { ChevronDown, Truck, RotateCcw, Shield } from 'lucide-react'

interface ProductDetailsProps {
  description: string
  specifications: Record<string, string>
  reviews: Array<{ id: string; author: string; rating: number; text: string }>
  faq: Array<{ id: string; question: string; answer: string }>
}

export function ProductDetails({
  description,
  specifications,
  reviews,
  faq,
}: ProductDetailsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews' | 'faq'>('description')
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specs', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <div className="space-y-8">
      {/* Shipping, Returns, Warranty Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-border rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Truck className="w-5 h-5 text-accent" />
            Free Shipping
          </div>
          <p className="text-sm text-muted-foreground">
            On orders over $50. Standard delivery in 3-5 business days.
          </p>
        </div>
        <div className="border border-border rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <RotateCcw className="w-5 h-5 text-accent" />
            Easy Returns
          </div>
          <p className="text-sm text-muted-foreground">
            30-day return policy. Free returns on all orders within the continental US.
          </p>
        </div>
        <div className="border border-border rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Shield className="w-5 h-5 text-accent" />
            1-Year Warranty
          </div>
          <p className="text-sm text-muted-foreground">
            Comprehensive coverage against manufacturing defects.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 font-semibold whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'text-accent border-accent'
                  : 'text-muted-foreground border-transparent hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'description' && (
          <div className="prose prose-sm max-w-none text-foreground space-y-4">
            <p>{description}</p>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="space-y-3">
            {Object.entries(specifications).map(([key, value]) => (
              <div key={key} className="flex gap-4 border-b border-border pb-3 last:border-0">
                <div className="w-32 font-semibold text-foreground">{key}</div>
                <div className="flex-1 text-muted-foreground">{value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="border border-border rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground">{review.author}</h4>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={i < review.rating ? 'text-yellow-400' : 'text-muted'}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.text}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="space-y-2">
            {faq.map((item) => (
              <div
                key={item.id}
                className="border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedFaq(expandedFaq === item.id ? null : item.id)
                  }
                  className="w-full px-4 py-3 font-semibold text-foreground flex items-center justify-between hover:bg-muted transition-colors"
                >
                  {item.question}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedFaq === item.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedFaq === item.id && (
                  <div className="px-4 py-3 bg-muted text-muted-foreground text-sm border-t border-border">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
