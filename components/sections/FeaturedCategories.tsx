"use client";
import React, { useState, useEffect, useRef } from "react";
import { CATEGORIES } from "@/lib/constants";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const VISIBLE_ITEMS = {
  mobile: 2,
  tablet: 4,
  desktop: 6,
};

export function FeaturedCategories() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(VISIBLE_ITEMS.desktop);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateVisibleCount() {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(VISIBLE_ITEMS.mobile);
      else if (w < 1024) setVisibleCount(VISIBLE_ITEMS.tablet);
      else setVisibleCount(VISIBLE_ITEMS.desktop);
    }
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const total = CATEGORIES.length;
  const maxIndex = Math.max(0, total - visibleCount);
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < maxIndex;

  const goToPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const goToNext = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

  const itemWidthPct = 100 / visibleCount;

  return (
    <section className="py-8 md:py-12" style={{ backgroundColor: "#FAF8F4" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
            Featured Categories
          </h2>
          <p className="text-base text-gray-500">Shop by category</p>
        </div>

        {/* Carousel — all devices */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Left Arrow */}
          <button
            onClick={goToPrev}
            disabled={!canPrev}
            className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all
              ${
                canPrev
                  ? "bg-[#F2E8DC] text-[#C47A3A] hover:bg-[#E8D0B8]"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Sliding window */}
          <div className="flex-1 overflow-hidden" ref={containerRef}>
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${currentIndex * itemWidthPct}%)`,
              }}
            >
              {CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  style={{ width: `${itemWidthPct}%`, flexShrink: 0 }}
                  className="px-3"
                >
                  <div
                    onClick={() =>
                      setActiveId(activeId === category.id ? null : category.id)
                    }
                    className={`
                      group flex flex-col items-center justify-center gap-2
                      bg-white rounded-2xl cursor-pointer
                      transition-all duration-200 p-3 sm:p-4
                      border-2
                      ${
                        activeId === category.id
                          ? "border-[#E8954A] shadow-sm"
                          : "border-transparent hover:border-[#E8954A]/40 hover:shadow-sm"
                      }
                    `}
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-lg">
                      <Image
                        src={category.image}
                        alt={category.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105 rounded-lg"
                      />
                    </div>
                    <span
                      className={`text-xs sm:text-sm font-medium text-center transition-colors duration-200 ${
                        activeId === category.id
                          ? "text-[#E8954A]"
                          : "text-gray-700 group-hover:text-[#E8954A]"
                      }`}
                    >
                      {category.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={goToNext}
            disabled={!canNext}
            className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all
              ${
                canNext
                  ? "bg-[#F2E8DC] text-[#C47A3A] hover:bg-[#E8D0B8]"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            aria-label="Next"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Dot indicators — only shown when carousel is needed */}
        {total > visibleCount && (
          <div className="flex justify-center gap-1.5 mt-4">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === currentIndex
                    ? "bg-[#E8954A] w-5"
                    : "bg-gray-300 hover:bg-gray-400 w-1.5"
                }`}
                aria-label={`Go to position ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
