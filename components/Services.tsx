import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredServices = [
  {
    title: "Braces",
    category: "Orthodontics",
    description:
      "Metal brackets, self-ligating braces, and clear aligners tailored for a balanced, healthy bite.",
    image: "/images/service-braces.png",
    alt: "Dentist holding clear aligners and a dental model for Braces",
  },
  {
    title: "Implant",
    category: "Restorative",
    description:
      "Precision titanium implants placed securely to restore missing teeth naturally and permanently.",
    image: "/images/service-implants.png",
    alt: "Dentist holding a dental implant model for Implant",
  },
  {
    title: "Zoom Teeth Whitening",
    category: "Cosmetic",
    description:
      "Safe, in-clinic whitening treatment designed for a noticeably brighter smile in one session.",
    image: "/images/service-whitening.png",
    alt: "Smiling patient after Zoom Teeth Whitening",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="border-b border-zinc-200/70 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Section Header with right-aligned See More CTA */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Our Featured Services
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
              Comprehensive care for every smile
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#14432a] px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1d6f42] sm:self-auto"
          >
            See More Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* 3 Featured Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-[#1d6f42]/40"
            >
              {/* Themed Studio Backdrop for Transparent Cutout Photo */}
              <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-zinc-200/80 bg-[#ebf2ee]">
                <div className="absolute inset-0">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain object-bottom transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11.5px] font-semibold tracking-[0.1em] text-[#1d6f42] uppercase">
                  {service.category}
                </p>

                <h3 className="mt-2 text-[20px] font-bold tracking-[-0.01em] text-[#14171a]">
                  {service.title}
                </h3>

                <p className="mt-2 flex-1 text-[14.5px] leading-[1.65] text-zinc-600">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="text-[13.5px] font-medium text-zinc-500">
                    Pricing upon assessment
                  </span>
                  <Link
                    href="#book"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1d6f42] transition-colors hover:text-[#14432a]"
                  >
                    Inquire
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
