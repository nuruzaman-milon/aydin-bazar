'use client'

import { useState } from 'react'
import { StickyHeader } from '@/components/sections/StickyHeader'
import { ProductGallery } from '@/components/product-detail/ProductGallery'
import { ProductInfo } from '@/components/product-detail/ProductInfo'
import { ProductDetails } from '@/components/product-detail/ProductDetails'
import { RelatedProducts } from '@/components/product-detail/RelatedProducts'
import { PRODUCTS } from '@/lib/constants'
import { Footer } from '@/components/sections/Footer'

// Mock data for product details
const productDetailsData = {
  description: `This premium product is crafted with the finest materials and attention to detail. 
    Each item undergoes rigorous quality control to ensure the highest standards. 
    Perfect for daily use or special occasions, this product combines style and functionality.
    Our expert craftsmen have perfected this design through years of experience.`,
  specifications: {
    'Material': '100% Premium Leather',
    'Color': 'Multiple Options',
    'Weight': '250g',
    'Dimensions': '25cm x 18cm x 8cm',
    'Warranty': '1 Year',
    'Origin': 'Handcrafted',
  },
  reviews: [
    {
      id: '1',
      author: 'Sarah Johnson',
      rating: 5,
      text: 'Excellent quality and fast shipping. Highly recommend!',
    },
    {
      id: '2',
      author: 'Michael Chen',
      rating: 4,
      text: 'Great product, matches the description perfectly. Very happy with my purchase.',
    },
    {
      id: '3',
      author: 'Emma Davis',
      rating: 5,
      text: 'Premium quality, worth every penny. Customer service was also very helpful.',
    },
  ],
  faq: [
    {
      id: '1',
      question: 'What is the warranty period?',
      answer: 'All our products come with a 1-year comprehensive warranty covering manufacturing defects.',
    },
    {
      id: '2',
      question: 'Is free shipping available?',
      answer: 'Yes! We offer free shipping on orders over $50 to most countries.',
    },
    {
      id: '3',
      question: 'Can I return this product?',
      answer: 'Absolutely. We have a 30-day return policy with free returns for all items.',
    },
    {
      id: '4',
      question: 'How long does delivery take?',
      answer: 'Standard delivery takes 3-5 business days. Express shipping is available for 1-2 day delivery.',
    },
  ],
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find((p) => p.id === params.id) || PRODUCTS[0]
  const [cartItems, setCartItems] = useState<Array<{ id: string; quantity: number; color: string; size: string }>>([])

  const handleAddToCart = (quantity: number, color: string, size: string) => {
    setCartItems([...cartItems, { id: product.id, quantity, color, size }])
  }

  // Get related products (same category)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  // Mock recently viewed products
  const recentlyViewed = PRODUCTS.slice(0, 4)

  return (
    <>
      <StickyHeader />
      <main className="bg-background">
        {/* Product Detail Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          {/* Main Product View */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Gallery */}
            <ProductGallery
              images={Array(4).fill(product.image)}
              productName={product.title}
            />

            {/* Product Info */}
            <ProductInfo
              id={product.id}
              title={product.title}
              price={product.discountPrice || product.price}
              originalPrice={product.price}
              rating={product.rating}
              reviews={product.reviews}
              colors={['Black', 'White', 'Gray']}
              sizes={['XS', 'S', 'M', 'L', 'XL', 'XXL']}
              onAddToCart={handleAddToCart}
            />
          </div>

          {/* Product Details Tabs */}
          <ProductDetails
            description={productDetailsData.description}
            specifications={productDetailsData.specifications}
            reviews={productDetailsData.reviews}
            faq={productDetailsData.faq}
          />

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <RelatedProducts
              title="Related Products"
              products={relatedProducts.map((p) => ({
                id: p.id,
                title: p.title,
                price: p.price,
                image: p.image,
                rating: p.rating,
                reviews: p.reviews,
                isNew: p.isNew,
                isTrending: p.isTrending,
                discountPrice: p.discountPrice,
              }))}
            />
          )}

          {/* Recently Viewed */}
          <RelatedProducts
            title="Recently Viewed"
            products={recentlyViewed.map((p) => ({
              id: p.id,
              title: p.title,
              price: p.price,
              image: p.image,
              rating: p.rating,
              reviews: p.reviews,
              isNew: p.isNew,
              isTrending: p.isTrending,
              discountPrice: p.discountPrice,
            }))}
          />

          {/* Frequently Bought Together Section */}
          <div className="border border-border rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Frequently Bought Together</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {PRODUCTS.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 mt-1" />
                  <div className="flex-1">
                    <img src={item.image} alt={item.title} className="w-full h-32 object-cover rounded mb-2" />
                    <p className="font-semibold text-foreground text-sm line-clamp-2">{item.title}</p>
                    <p className="text-accent font-bold mt-1">${item.price}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full bg-accent text-accent-foreground py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors">
              Add All to Cart
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
