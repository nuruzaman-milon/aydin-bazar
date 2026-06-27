'use client'

import React from 'react'
import { Mail, Phone, MapPin, Send, Heart, Star } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { label: 'All Products', href: '/products' },
      { label: 'New Arrivals', href: '/products?filter=new' },
      { label: 'Best Sellers', href: '/products?filter=trending' },
      { label: 'Sale', href: '/products?filter=sale' },
    ],
    company: [
      { label: 'About Us', href: '/' },
      { label: 'Our Story', href: '/' },
      { label: 'Careers', href: '/' },
      { label: 'Contact', href: '/' },
    ],
    support: [
      { label: 'My Orders', href: '/dashboard/orders' },
      { label: 'Wishlist', href: '/dashboard/wishlist' },
      { label: 'Shipping Info', href: '/' },
      { label: 'Returns', href: '/' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/' },
      { label: 'Terms of Service', href: '/' },
      { label: 'Cookie Policy', href: '/' },
      { label: 'Settings', href: '/dashboard/settings' },
    ],
  }

  const socialLinks = [
    { icon: Send, href: '#', label: 'Twitter' },
    { icon: Heart, href: '#', label: 'Instagram' },
    { icon: Star, href: '#', label: 'Pinterest' },
    { icon: Mail, href: '#', label: 'Email' },
  ]

  return (
    <footer className="bg-white text-foreground border-t border-border">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-6 mb-12 pb-12 border-b border-border">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <a href="/" className="text-2xl font-bold mb-4 inline-block text-accent hover:opacity-80 transition-opacity">
              Aydeen Bazar
            </a>
            <p className="text-sm text-muted-foreground mb-6">
              Premium cosmetics and gourmet treats delivered to your door. Discover luxury and indulgence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-accent"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-foreground">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mb-12 pb-12 border-b border-border">
          <div className="flex items-start gap-4">
            <Phone className="w-5 h-5 mt-1 flex-shrink-0 text-accent" />
            <div>
              <p className="text-sm font-semibold mb-1">Phone</p>
              <p className="text-sm text-muted-foreground">1 (800) 123-4567</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Mail className="w-5 h-5 mt-1 flex-shrink-0 text-accent" />
            <div>
              <p className="text-sm font-semibold mb-1">Email</p>
              <p className="text-sm text-muted-foreground">support@aydeenbazar.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-accent" />
            <div>
              <p className="text-sm font-semibold mb-1">Address</p>
              <p className="text-sm text-muted-foreground">123 Bazar St, Dhaka 10001</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Aydeen Bazar. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
