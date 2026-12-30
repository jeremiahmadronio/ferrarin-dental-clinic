import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutVideoShowcase from "@/components/AboutVideoShowcase";

const highlights = [
  {
    label: "25+ Years Experience",
    detail: "Led by Dr. Donna Harder-Ferraren",
  },
  {
    label: "Modern Technology",
    detail: "Digital X-ray & 3D CBCT diagnostics",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-zinc-200/70 bg-[#f7f8f7] py-20 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left: Framed Collage & Video Trigger */}
        <div className="lg:col-span-6">
          <AboutVideoShowcase />
        </div>

        {/* Right: Editorial Copy & Hairline Highlights */}
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
            About Our Clinic
          </p>

          <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
            We value the quality of our Dental Works
          </h2>

          <p className="mt-5 max-w-[540px] text-[16px] leading-[1.75] text-zinc-600">
            Whether you live in Makati, BGC, or neighboring towns, you can trust
            our experienced dental team to ensure your comfort and provide
            excellent care. Led by Dr. Donna Harder-Ferraren with over 25 years
            of painless dental expertise, we are dedicated to helping you
            restore and maintain your perfect smile.
          </p>

          {/* Hairline 2-column highlight strip */}
          <div className="mt-8 grid max-w-[540px] grid-cols-1 gap-6 border-y border-zinc-200 py-5 sm:grid-cols-2 sm:gap-8">
            {highlights.map(({ label, detail }) => (
              <div key={label}>
                <p className="text-[15px] font-bold text-[#14171a]">{label}</p>
                <p className="mt-1 text-[14px] text-zinc-600">{detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#14432a] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
