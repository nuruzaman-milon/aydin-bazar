"use client";

import { useState, useEffect } from "react";
import { TESTIMONIALS } from "@/lib/constants";
import { ChevronLeft, ChevronRight } from "lucide-react";

const VISIBLE = { mobile: 1, tablet: 2, desktop: 3 };

export function CustomerTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(VISIBLE.desktop);

  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(VISIBLE.mobile);
      else if (w < 1024) setVisibleCount(VISIBLE.tablet);
      else setVisibleCount(VISIBLE.desktop);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const total = TESTIMONIALS.length;
  const maxIndex = Math.max(0, total - visibleCount);
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < maxIndex;

  const goToPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const goToNext = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

  const itemWidthPct = 100 / visibleCount;

  return (
    <section className="py-10 md:py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real reviews from happy customers
          </p>
        </div>

        {/* Carousel */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Prev */}
          <button
            onClick={goToPrev}
            disabled={!canPrev}
            aria-label="Previous"
            className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all
              ${
                canPrev
                  ? "bg-accent/10 text-accent hover:bg-accent/20"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Track */}
          <div className="flex-1 overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${currentIndex * itemWidthPct}%)`,
              }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.id}
                  style={{ width: `${itemWidthPct}%`, flexShrink: 0 }}
                  className="px-2"
                >
                  <div className="bg-white rounded-2xl border border-border p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                    {/* Quote Icon */}
                    <div className="text-4xl text-accent mb-3 leading-none">
                      "
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${
                            i < testimonial.rating
                              ? "text-accent"
                              : "text-border"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-foreground text-sm leading-relaxed mb-5 flex-grow">
                      {testimonial.quote}
                    </p>

                    {/* Divider */}
                    <div className="border-b border-border mb-4" />

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-accent"
                      />
                      <div>
                        <p className="font-semibold text-foreground text-sm">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.title}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next */}
          <button
            onClick={goToNext}
            disabled={!canNext}
            aria-label="Next"
            className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all
              ${
                canNext
                  ? "bg-accent/10 text-accent hover:bg-accent/20"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        {total > visibleCount && (
          <div className="flex justify-center gap-1.5 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === currentIndex
                    ? "bg-accent w-5"
                    : "bg-gray-300 hover:bg-gray-400 w-1.5"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
