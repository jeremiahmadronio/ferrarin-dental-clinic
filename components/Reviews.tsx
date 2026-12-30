"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Review {
  name: string;
  initial: string;
  text: string;
}

const reviews: Review[] = [
  {
    name: "Sol N.",
    initial: "S",
    text: "My wife and I are new clients at this Dental Office. We can truly say 'Hands Down' this is by far the best wholesome Dental Office we've been to compared to the Dental Office we routinely receive treatments abroad. I wish we can give more than 5 stars. Everyone is so professional and very welcoming. We're quite impressed with the cleanliness, ultra-modern equipment being utilized as well as the modern day advanced Dental procedures done at this clinic. Dr. Donna Ferraren is very professional, good humored and made my wife so welcomed and comfortable even during the initial visit. Dr. Jerico Harder performed my procedure and gave me helpful advice for better self-Dental care. My procedure was painless and without any pressure. Kudos to Ms. Gemma and all of the friendly support staff as well. We are now loyal to this Dental Clinic. Thank you. - Leila and Solomon",
  },
  {
    name: "Yeng Serrano",
    initial: "Y",
    text: "I have had the good fortune of having Dr. Donna as my dentist. She has taken care of my teeth even putting my sister through braces, and my Mother with her dentures. She has done root canals, crowns, filling cavities and broken teeth. We trust her work and her advice completely. WE HIGHLY RECOMMEND.",
  },
  {
    name: "Normina Pandia",
    initial: "N",
    text: "I had a great dental experience here. The dentist is so accommodating and caring and so are their staffs. God bless po sa inyo.",
  },
  {
    name: "William Lee (Asurai)",
    initial: "W",
    text: "Excellent experience from this clinic. Staffs were so kind and they follow the safety protocol which makes patient feel safe. Very friendly for foreigners without overcharging them.",
  },
  {
    name: "Bianca Cecilia Oranga",
    initial: "B",
    text: "I've had my root canal, 4-wisdom teeth surgery, and braces done by Doc Donna and other reliable, competent dentists in the clinic. Errors from my past doctors like failed and impacted fillings have made me anxious of going to the dentist. But in all of the sessions I've had with them, I was comfortable knowing I was in the hands of not one but a whole team of professionals. They would always talk me through the procedures and make sure I was comfortable. Also they're really nice and caring, perfect for people anxious of dental clinics.",
  },
  {
    name: "Angellica Nones",
    initial: "A",
    text: "I have always been afraid of dentist visits and what more that I had to remove four of my wisdom teeth! From the beginning of the process palang, they made me feel so comfortable. When it came to the procedure, I was really talked through everything that I had so much confidence in them and I came in and out of the procedure without any worries and pain! Even post surgery was such a breeze the way they guide you through recovery. This was the best wisdom teeth removal experience I could have ever asked for and I highly recommend to get it done here ASAP. I can't wait to visit again.",
  },
  {
    name: "Lory Beral",
    initial: "L",
    text: "In this clinic I experienced outstanding service from staff and especially with Dr. Ferraren who is very hands on in my case with my left TMJ dysfunction. Now I feel better. And the staffs are very accommodating and friendly. Thanks.",
  },
  {
    name: "Myla U",
    initial: "M",
    text: "Thank you so much Dr. Tas for taking care of me and addressing my dental problem. I have been to different dentists but could not get my problem fixed. Super recommend Dr. Tas and her assistant. She is very gentle throughout the procedure.",
  },
  {
    name: "ghie sam",
    initial: "G",
    text: "Thank you to one of the best dentist Doc. Tas for addressing my tooth problem. Highly recommended even the staff and assistant they are professional, and friendly.",
  },
  {
    name: "Reina Relavo",
    initial: "R",
    text: "Most efficient dental clinic I've ever visited, what a gentle hand and sweet doc you are Doc Tas. Needle really makes me sweaty and scared but then you made me feel relieved and relaxed while having my gum contour. Will def recommend you and the clinic to my friends and family. Till my next visit.",
  },
  {
    name: "James Palmer",
    initial: "J",
    text: "I had my tooth pulled out and got my denture made here for an affordable price. Dr. Tas who was the dentist on duty was caring and considerate. She took her time to explain each step and gave me options to choose from for my case. The extraction wasn't painful given that my tooth had a huge hole on the side. THUMBS UP.",
  },
];

const PAGE_SIZE = 3;
const TOTAL_PAGES = Math.ceil(reviews.length / PAGE_SIZE);
const MAX_PREVIEW_CHARS = 220;

export default function Reviews() {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Keep 3 full cards visible even on the last page
  const startIndex = Math.min(page * PAGE_SIZE, reviews.length - PAGE_SIZE);
  const visibleReviews = reviews.slice(startIndex, startIndex + PAGE_SIZE);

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
        {/* Section Header + Rating Summary */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Patient Reviews
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
              Notable Client Reviews
            </h2>
          </div>

          {/* Rating Summary */}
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

          <div className="flex items-center gap-2" role="tablist" aria-label="Review pages">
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
