"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export function PromotionalBanner() {
  return (
    <section className="py-10 md:py-12 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8">
          {/* Content */}
          <div className="text-center">
            <p className="text-accent font-semibold text-sm mb-4 inline-block">
              Flash Sale
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Up to 50% Off on Selected Items
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Discover incredible savings on premium cosmetics and gourmet
              chocolates. Limited time offer – don't miss out!
            </p>
            <a
              href="/products?filter=sale"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:gap-3 group"
            >
              View Sale Items
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
