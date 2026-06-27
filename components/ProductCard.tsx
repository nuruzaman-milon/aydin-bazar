"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "./Badge";
import { ShoppingCart, Zap, Heart } from "lucide-react";
import type { Product } from "@/lib/constants";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const router = useRouter();

  const discountPercent = product.discountPrice
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100,
      )
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Handle add to cart logic
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/product/${product.id}`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted((prev) => !prev);
  };

  const handleImageClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    router.push(`/product/${product.id}`);
  };

  return (
    <div className="group flex flex-col gap-3">
      {/* Image Container */}
      <div
        className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleImageClick}
      >
        <img
          src={product.image}
          alt={product.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />

        {/* Subtle dark overlay on hover */}
        <div
          className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isFlashSale && (
            <Badge variant="sale">Sale {discountPercent}%</Badge>
          )}
          {product.isNew && <Badge variant="new">New</Badge>}
          {product.isTrending && <Badge variant="trending">Trending</Badge>}
        </div>

        {/* Bottom action bar — slides up on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 flex items-center justify-center gap-2 px-3 py-3 transition-all duration-300 ${
            isHovered
              ? "translate-y-0 opacity-100"
              : "translate-y-full opacity-0"
          }`}
        >
          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            title="Wishlist"
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-200 hover:scale-110 cursor-pointer
              ${
                isWishlisted
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:bg-red-50 hover:text-red-500"
              }`}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            title="Add to Cart"
            className="flex-1 flex items-center justify-center gap-2 bg-white text-gray-800 h-10 rounded-full shadow-md font-semibold text-sm hover:bg-accent hover:text-accent-foreground transition-all duration-200 hover:scale-105 px-4 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>

          {/* Buy Now */}
          <button
            onClick={handleBuyNow}
            title="Buy Now"
            className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-md hover:bg-accent/90 transition-all duration-200 hover:scale-110 cursor-pointer"
          >
            <Zap className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <Link href={`/product/${product.id}`} className="hover:no-underline">
          <h3 className="text-sm font-semibold line-clamp-2 group-hover:text-accent transition-colors cursor-pointer">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-xs ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400"
                    : "text-muted-foreground"
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          {product.discountPrice ? (
            <>
              <span className="text-lg font-bold text-foreground">
                ৳{product.discountPrice}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                ৳{product.price}
              </span>
            </>
          ) : (
            <span className="text-lg font-bold text-foreground">
              ৳{product.price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
