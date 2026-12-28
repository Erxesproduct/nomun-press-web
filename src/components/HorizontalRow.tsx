"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalRowProps {
  children: React.ReactNode;
  variant?: "light" | "dark";
  ariaLabel?: string;
}

export function HorizontalRow({
  children,
  variant = "light",
  ariaLabel = "Carousel",
}: HorizontalRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByDirection = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.82, 300);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btnBase =
    variant === "dark"
      ? "bg-ink/92 text-paper border-paper/25 hover:bg-vermilion hover:border-vermilion shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      : "bg-paper/95 text-ink border-rule hover:bg-ink hover:text-paper hover:border-ink shadow-[0_8px_24px_rgba(16,17,20,0.12)]";

  return (
    <div className="relative group/row" role="region" aria-label={ariaLabel}>
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scrollByDirection(-1)}
        disabled={!canPrev}
        aria-label="Scroll left"
        className={`absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border backdrop-blur-sm transition-all duration-200 cursor-pointer ${btnBase} ${
          canPrev ? "opacity-100" : "opacity-30 pointer-events-none"
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Single Horizontal Row Track */}
      <div
        ref={scrollRef}
        className="flex flex-nowrap gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-2"
      >
        {children}
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByDirection(1)}
        disabled={!canNext}
        aria-label="Scroll right"
        className={`absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border backdrop-blur-sm transition-all duration-200 cursor-pointer ${btnBase} ${
          canNext ? "opacity-100" : "opacity-30 pointer-events-none"
        }`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
