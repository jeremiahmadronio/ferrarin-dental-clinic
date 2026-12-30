import Link from "next/link";
import { ArrowRight } from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Licensed Practitioners",
    description:
      "Experienced dentists trained in advanced procedures, including crowns, dental implants, and oral surgery.",
  },
  {
    number: "02",
    title: "Cosmetic Dentistry",
    description:
      "Natural-looking restorations and crowns designed to protect, strengthen, and enhance every tooth.",
  },
  {
    number: "03",
    title: "Dental Implants",
    description:
      "Precision titanium implants placed securely in the jaw to look, feel, and function like real teeth.",
  },
  {
    number: "04",
    title: "High-End Diagnostics",
    description:
      "Equipped with digital X-ray and 3D CBCT imaging for accurate, one-stop treatment planning.",
  },
  {
    number: "05",
    title: "Strict Safety Protocols",
    description:
      "Regular clinic disinfection between patients with clinical staff in full medical-grade PPEs.",
  },
  {
    number: "06",
    title: "By Appointment Only",
    description:
      "Dedicated, unhurried time slots so your schedule and safety are respected as much as your smile.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="border-b border-zinc-200/70 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Why Choose Us
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
              Why Ferraren Dental Clinic?
            </h2>
          </div>

          <p className="max-w-[460px] text-[15.5px] leading-[1.7] text-zinc-600">
            Every visit is built around gentle care, modern diagnostics, and
            strict clinical hygiene so you always know you are in safe hands.
          </p>
        </div>

        {/* 1 Anchor Card + 3x2 Numbered Hairline Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:items-stretch">
          {/* Anchor Pillar: 25+ Years */}
          <div className="flex flex-col justify-between rounded-xl bg-[#14432a] p-8 text-white sm:p-10 lg:col-span-4">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#8fd1a8] uppercase">
                Trusted Care
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-[64px] leading-none font-extrabold tracking-[-0.04em] sm:text-[72px]">
                  25+
                </span>
                <span className="text-[20px] font-semibold text-white/90">
                  Years
                </span>
              </div>
              <h3 className="mt-4 text-[20px] font-bold tracking-[-0.01em] text-white">
                Painless Expertise &amp; Trusted Service
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/75">
                Over two decades of gentle, patient-first dentistry led by Dr.
                Donna Harder-Ferraren across Makati and BGC.
              </p>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <Link
                href="#book"
                className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-white transition-colors hover:text-[#8fd1a8]"
              >
                Schedule a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* 6 Pillars in a clean 3x2 numbered hairline grid */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
            {reasons.map(({ number, title, description }) => (
              <div
                key={title}
                className="flex flex-col bg-white p-7 transition-colors hover:bg-[#f7f8f7] sm:p-8"
              >
                <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#1d6f42]">
                  {number}
                </span>
                <h3 className="mt-4 text-[17px] font-bold tracking-[-0.01em] text-[#14171a]">
                  {title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-zinc-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
