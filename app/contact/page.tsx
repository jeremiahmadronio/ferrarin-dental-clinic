import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  description:
    "Visit Ferraren Dental Clinic in Makati or BGC. Select a clinic, check directions, and book your dental appointment online.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Clean Editorial Header */}
        <section className="border-b border-zinc-200/70 bg-white py-14 lg:py-16">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[600px]">
                <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                  <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
                  Contact Us
                </p>
                <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#14171a] sm:text-[46px]">
                  Visit our Makati or BGC Clinic
                </h1>
              </div>

              <p className="max-w-[460px] text-[15.5px] leading-[1.7] text-zinc-600">
                Select your preferred clinic below to check directions or book
                an appointment. Visits are by appointment only so your time and
                safety are respected.
              </p>
            </div>

            {/* Quick Contact Details Row */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  Makati Clinic
                </p>
                <p className="mt-1.5 text-[15px] font-bold text-[#14171a]">
                  (02) 8833 8627 • 0977 292 2003
                </p>
                <p className="mt-1 text-[13.5px] text-zinc-500">
                  Cedar Executive Bldg., A. Arnaiz Ave.
                </p>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  BGC Clinic
                </p>
                <p className="mt-1.5 text-[15px] font-bold text-[#14171a]">
                  (02) 7720 9555 • 0915 640 5302
                </p>
                <p className="mt-1 text-[13.5px] text-zinc-500">
                  Avida Cityflex Soho Rm. 311, 7th Ave. Lane T
                </p>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  Clinic Hours
                </p>
                <p className="mt-1.5 text-[15px] font-bold text-[#14171a]">
                  Mon – Sat, 9:00 AM – 6:00 PM
                </p>
                <p className="mt-1 text-[13.5px] text-zinc-500">
                  By appointment only
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Clinic Selector + Booking Form + Live Google Map */}
        <BookingSection showHeader={false} />
      </main>

      <Footer />
    </div>
  );
}
