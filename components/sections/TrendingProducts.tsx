"use client";

import React from "react";
import { PRODUCTS } from "@/lib/constants";
import { ProductCard } from "../ProductCard";

export function TrendingProducts() {
  const trendingProducts =
    PRODUCTS.filter((p) => p.isTrending).length > 0
      ? PRODUCTS.filter((p) => p.isTrending)
      : PRODUCTS.slice(0, 4);

  return (
    <section className="py-10 md:py-12 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trending Now
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover what&apos;s popular this week
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
            Explore Trending
          </button>
        </div>
      </div>
    </section>
  );
}
