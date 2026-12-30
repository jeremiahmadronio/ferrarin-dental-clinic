import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { patientReviews } from "@/data/reviews";

export const metadata: Metadata = {
  description:
    "Read verified patient testimonials and Google reviews for Ferraren Dental Clinic in Makati and BGC.",
};

export default function ReviewsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Header & Rating Overview */}
        <section className="border-b border-zinc-200/70 bg-white py-14 lg:py-16">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[600px]">
                <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                  <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
                  Patient Reviews
                </p>
                <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#14171a] sm:text-[46px]">
                  Notable Client Reviews
                </h1>
              </div>

              <p className="max-w-[460px] text-[15.5px] leading-[1.7] text-zinc-600">
                Real feedback from families, professionals, and international
                patients treated at our Makati and BGC clinics.
              </p>
            </div>

            {/* Rating Summary Bar */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  Google Rating
                </p>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="text-[28px] leading-none font-extrabold text-[#14171a]">
                    4.9
                  </span>
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="mt-1 text-[13.5px] text-zinc-500">
                  Based on 500+ verified Google reviews
                </p>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  Experience
                </p>
                <p className="mt-2 text-[22px] font-bold text-[#14171a]">
                  25+ Years of Care
                </p>
                <p className="mt-1 text-[13.5px] text-zinc-500">
                  Led by Dr. Donna Harder-Ferraren
                </p>
              </div>

              <div className="flex items-center sm:justify-end">
                <Link
                  href="/contact#book"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#14432a] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
                >
                  Book an Appointment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Full Reviews Grid */}
        <section className="bg-[#f7f8f7] py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {patientReviews.map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-7"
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
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-zinc-100 pt-4">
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
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 rounded-2xl bg-[#14432a] px-8 py-12 text-center text-white sm:px-12">
              <h2 className="text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[34px]">
                Experience painless, gentle dental care
              </h2>
              <p className="mx-auto mt-3 max-w-[520px] text-[15.5px] text-white/80">
                Schedule your consultation at our Makati or BGC clinic today.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact#book"
                  className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#14171a] transition-colors hover:bg-zinc-100"
                >
                  Book Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:border-white"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
