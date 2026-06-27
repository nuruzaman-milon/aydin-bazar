"use client";

import React, { useState } from "react";
import { Carousel } from "@/components/Carousel";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PrimaryButton from "../buttons/PrimaryButton";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "/hero/kitkat.png",
      tag: "Premium Beauty & Gourmet Treats",
      title: "Luxury Cosmetics & Chocolates",
      description:
        "Discover our curated collection of premium skincare, makeup, and gourmet chocolates for the discerning taste.",
      cta: "Explore Collection",
    },
    {
      image: "/hero/simple.png",
      tag: "Skincare Essentials",
      title: "Elevate Your Beauty Routine",
      description:
        "Premium face care products designed to nourish and rejuvenate your skin with natural ingredients.",
      cta: "Shop Skincare",
    },
    // {
    //   image: '/hero-cosmetics.png',
    //   tag: 'Gourmet Collection',
    //   title: 'Indulge in Premium Treats',
    //   description: 'Handpicked selection of artisanal chocolates and snacks from around the world.',
    //   cta: 'Browse Treats',
    // },
  ];

  const slides = heroSlides.map((slide, index) => (
    <div key={index} className="relative w-full h-[500px] md:h-[600px]">
      {/* Background Image */}
      <img
        src={slide.image}
        alt={slide.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div
            className="max-w-xl animate-in fade-in slide-in-from-left duration-700"
            style={{ animationDelay: "0.2s" }}
          >
            <p className="text-accent font-semibold text-sm md:text-base mb-4 inline-block">
              {slide.tag}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {slide.title}
            </h1>
            <p className="text-lg text-gray-100 mb-8 max-w-md">
              {slide.description}
            </p>
            {/* <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all hover:gap-3 group"
            >
              {slide.cta}
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link> */}
            <PrimaryButton href="/products">{slide.cta}</PrimaryButton>
          </div>
        </div>
      </div>

      {/* Floating Cards */}
      <div className="absolute bottom-10 right-10 hidden lg:flex flex-col gap-4">
        <div
          className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg animate-float"
          style={{ animationDelay: "0s" }}
        >
          <p className="text-sm font-semibold text-primary">⭐ 4.9/5 Rating</p>
          <p className="text-xs text-muted-foreground">From 2000+ reviews</p>
        </div>
        <div
          className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg animate-float"
          style={{ animationDelay: "0.5s" }}
        >
          <p className="text-sm font-semibold text-primary">🚚 Free Shipping</p>
          <p className="text-xs text-muted-foreground">On orders over $50</p>
        </div>
      </div>
    </div>
  ));

  return (
    <section className="relative w-full">
      <Carousel autoplay interval={6000} className="w-full">
        {slides}
      </Carousel>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
