"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { patientReviews } from "@/data/reviews";

const PAGE_SIZE = 3;
const TOTAL_PAGES = Math.ceil(patientReviews.length / PAGE_SIZE);
const MAX_PREVIEW_CHARS = 220;

export default function Reviews() {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const startIndex = Math.min(
    page * PAGE_SIZE,
    patientReviews.length - PAGE_SIZE
  );
  const visibleReviews = patientReviews.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? TOTAL_PAGES - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev === TOTAL_PAGES - 1 ? 0 : prev + 1));
  };

  const toggleExpand = (name: string) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <section
      id="reviews"
      className="border-b border-zinc-200/70 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Section Header + Rating Summary & View All Link */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Patient Reviews
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
              Notable Client Reviews
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-[28px] leading-none font-extrabold tracking-[-0.02em] text-[#14171a]">
                4.9
              </span>
              <div className="flex flex-col">
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="mt-1 text-[12.5px] font-medium text-zinc-500">
                  500+ Google Reviews
                </span>
              </div>
            </div>

            <Link
              href="/reviews"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#14432a] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
            >
              Read All Reviews
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Review Cards with Left / Right Navigation Buttons on the Sides */}
        <div className="mt-12 flex items-center gap-4 lg:gap-5">
          {/* Desktop Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous reviews"
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-zinc-300 bg-white text-[#14171a] transition-colors hover:border-[#14432a] hover:bg-[#14432a] hover:text-white lg:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* 3-Column Review Cards */}
          <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-3">
            {visibleReviews.map((review) => {
              const isLong = review.text.length > MAX_PREVIEW_CHARS;
              const isExpanded = !!expanded[review.name];
              const displayText =
                isLong && !isExpanded
                  ? `${review.text.slice(0, MAX_PREVIEW_CHARS).trimEnd()}...`
                  : review.text;

              return (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#fafbfa] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex gap-0.5 text-amber-500"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-[12px] font-medium text-zinc-400">
                        Google Review
                      </span>
                    </div>

                    <p className="mt-5 text-[14.5px] leading-[1.7] text-zinc-700">
                      &ldquo;{displayText}&rdquo;
                    </p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(review.name)}
                        className="mt-2.5 cursor-pointer text-[13px] font-semibold text-[#1d6f42] transition-colors hover:text-[#14432a]"
                      >
                        {isExpanded ? "Show less" : "Read full review"}
                      </button>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-zinc-200/80 pt-4">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14432a] text-[13px] font-semibold text-white"
                    >
                      {review.initial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14.5px] font-bold text-[#14171a]">
                        {review.name}
                      </p>
                      <p className="text-[12.5px] text-zinc-500">
                        Verified Patient
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next reviews"
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-zinc-300 bg-white text-[#14171a] transition-colors hover:border-[#14432a] hover:bg-[#14432a] hover:text-white lg:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Page Indicators & Mobile Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous reviews"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-300 bg-white text-[#14171a] transition-colors hover:border-[#14432a] hover:bg-[#14432a] hover:text-white lg:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Review pages"
          >
            {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={page === idx}
                aria-label={`Page ${idx + 1} of ${TOTAL_PAGES}`}
                onClick={() => setPage(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  page === idx
                    ? "w-7 bg-[#14432a]"
                    : "w-2 bg-zinc-300 hover:bg-zinc-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next reviews"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-300 bg-white text-[#14171a] transition-colors hover:border-[#14432a] hover:bg-[#14432a] hover:text-white lg:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
