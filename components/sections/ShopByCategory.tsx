import React from 'react'
import Link from 'next/link'

export function ShopByCategory() {
  const categories = [
    {
      name: 'Face Care',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
      products: '24 Products',
      href: '/products?category=Face%20Care',
    },
    {
      name: 'Makeup',
      image: 'https://images.unsplash.com/photo-1596462502278-af242a68bb26?w=400&h=400&fit=crop',
      products: '18 Products',
      href: '/products?category=Makeup',
    },
    {
      name: 'Chocolates',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop',
      products: '32 Products',
      href: '/products?category=Chocolates',
    },
    {
      name: 'Snacks & Treats',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=400&fit=crop',
      products: '28 Products',
      href: '/products?category=Snacks%20%26%20Treats',
    },
  ]

  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm mb-4">Shop Collections</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Browse by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse range of premium cosmetics and gourmet treats across multiple categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link key={index} href={category.href} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.name}</h3>
                    <p className="text-sm text-gray-200">{category.products}</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-accent font-semibold group-hover:text-accent/80 transition-colors">
                Explore →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
