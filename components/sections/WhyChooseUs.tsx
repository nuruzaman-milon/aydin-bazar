import React from 'react'
import { Zap, Heart, Truck, Shield } from 'lucide-react'

export function WhyChooseUs() {
  const features = [
    {
      icon: Heart,
      title: 'Premium Quality',
      description: 'Handpicked luxury cosmetics and gourmet treats from trusted brands worldwide.',
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $50. Quick delivery to your doorstep.',
    },
    {
      icon: Shield,
      title: '100% Authentic',
      description: 'All products are guaranteed authentic. Money-back guarantee if unsatisfied.',
    },
    {
      icon: Zap,
      title: '24/7 Support',
      description: 'Dedicated customer service team available round the clock to help you.',
    },
  ]

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm mb-4">Why Shop With Us</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Unparalleled Shopping Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to bringing you the finest selection of cosmetics and treats with exceptional service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
