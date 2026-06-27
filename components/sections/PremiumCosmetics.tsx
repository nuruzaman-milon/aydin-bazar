"use client";

import { PRODUCTS } from "@/lib/constants";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";

export function PremiumCosmetics() {
  const cosmeticProducts = PRODUCTS.filter((p) =>
    ["Face Care", "Makeup"].includes(p.category),
  ).slice(0, 4);

  return (
    <section className="py-10 md:py-12 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-semibold mb-3">
              Beauty
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Premium Cosmetics
            </h2>
            <p className="text-muted-foreground text-lg">
              Luxurious skincare and makeup products for your beauty routine
            </p>
          </div>
          <a
            href="/products?category=cosmetics"
            className="hidden md:flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all group"
          >
            Shop All
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cosmeticProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <a
            href="/products?category=cosmetics"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all group"
          >
            Shop All Cosmetics
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
