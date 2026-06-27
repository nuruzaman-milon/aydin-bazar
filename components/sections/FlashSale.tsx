"use client";

import React, { useState, useEffect } from "react";
import { PRODUCTS } from "@/lib/constants";
import { ProductCard } from "../ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProducts = PRODUCTS.filter((p) => p.isFlashSale).slice(0, 4);

  return (
    <section className="py-10 md:py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Timer */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Flash Sale
            </h2>
            <p className="text-lg text-muted-foreground">
              Limited time offers on premium products
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-4 bg-background rounded-lg p-4 border border-border">
            <span className="text-sm text-muted-foreground font-medium">
              Ends in:
            </span>
            <div className="flex gap-2">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-primary">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">Hours</span>
              </div>
              <span className="text-2xl font-bold text-muted-foreground">
                :
              </span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-primary">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">Minutes</span>
              </div>
              <span className="text-2xl font-bold text-muted-foreground">
                :
              </span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-bold text-primary">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">Seconds</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {flashProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-8">
          {/* <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            View All Flash Sales
          </button> */}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:gap-3 group"
          >
            View All Flash Sales
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
