"use client";

import { PRODUCTS } from "@/lib/constants";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";

export function TopSellingProducts() {
  const topProducts = PRODUCTS.slice(0, 4);

  return (
    <section className="py-10 md:py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Top Selling Products
            </h2>
            <p className="text-muted-foreground text-lg">
              Most loved and bestselling items from our collection
            </p>
          </div>
          <a
            href="/products"
            className="hidden md:flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all group"
          >
            View All
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <a
            href="/products"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all group"
          >
            View All Products
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
