'use client'

import React, { useState, useEffect } from 'react'
import { Menu, X, Search, Heart, ShoppingCart, User } from 'lucide-react'

export function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = ['New Arrivals', 'Best Sellers', 'Sale', 'Collections', 'About']

  return (
    <>
      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-sm border-b border-border shadow-sm'
            : 'bg-background'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-2xl font-bold text-accent">
                Aydeen Bazar
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="/products"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                All Products
              </a>
              <a
                href="/products?filter=new"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                New Arrivals
              </a>
              <a
                href="/products?filter=trending"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                Best Sellers
              </a>
              <a
                href="/products?filter=sale"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                Sale
              </a>
              <a
                href="/dashboard/wishlist"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                Favorites
              </a>
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex items-center flex-1 max-w-xs mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-2 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:border-accent text-sm"
                />
                <Search className="absolute right-3 top-2.5 w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <a href="/dashboard/wishlist" className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:block">
                <Heart className="w-5 h-5 text-foreground" />
              </a>
              <a href="/cart" className="p-2 hover:bg-muted rounded-lg transition-colors relative block">
                <ShoppingCart className="w-5 h-5 text-foreground" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-accent-foreground text-xs flex items-center justify-center rounded-full font-bold">
                  2
                </span>
              </a>
              <a href="/dashboard" className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:block">
                <User className="w-5 h-5 text-foreground" />
              </a>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search - visible on mobile */}
          <div className="lg:hidden pb-4 px-0">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 bg-muted text-foreground rounded-lg border border-border focus:outline-none focus:border-accent text-sm"
              />
              <Search className="absolute right-3 top-2.5 w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 md:hidden z-40 bg-background border-b border-border">
          <nav className="flex flex-col">
            <a
              href="/products"
              className="px-6 py-3 text-foreground hover:bg-muted transition-colors border-b border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              All Products
            </a>
            <a
              href="/products?filter=new"
              className="px-6 py-3 text-foreground hover:bg-muted transition-colors border-b border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              New Arrivals
            </a>
            <a
              href="/products?filter=trending"
              className="px-6 py-3 text-foreground hover:bg-muted transition-colors border-b border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              Best Sellers
            </a>
            <a
              href="/products?filter=sale"
              className="px-6 py-3 text-foreground hover:bg-muted transition-colors border-b border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sale
            </a>
            <a
              href="/dashboard/wishlist"
              className="px-6 py-3 text-foreground hover:bg-muted transition-colors border-b border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              Favorites
            </a>
            <a
              href="/dashboard"
              className="px-6 py-3 text-foreground hover:bg-muted transition-colors border-b border-border"
              onClick={() => setMobileMenuOpen(false)}
            >
              My Account
            </a>
          </nav>
        </div>
      )}

      {/* Header Spacing */}
      <div className="h-16 md:h-20" />
    </>
  )
}
