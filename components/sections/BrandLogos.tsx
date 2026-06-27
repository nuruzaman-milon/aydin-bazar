'use client'

import React, { useState } from 'react'
import { BRAND_LOGOS } from '@/lib/constants'

export function BrandLogos() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Trusted Brands
          </h2>
          <p className="text-muted-foreground">
            We partner with the world&apos;s leading brands
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-6">
          {BRAND_LOGOS.map((brand) => (
            <div
              key={brand.id}
              className="flex items-center justify-center p-6 rounded-lg border border-border hover:border-accent transition-all cursor-pointer group"
              onMouseEnter={() => setHoveredId(brand.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className={`h-12 md:h-14 object-contain transition-all duration-300 ${
                  hoveredId === brand.id
                    ? 'filter-none brightness-100 scale-110'
                    : 'filter grayscale opacity-60'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
