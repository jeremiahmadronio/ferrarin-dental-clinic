import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { allServices } from "@/data/services";

export default function ServicesCatalog() {
  return (
    <section className="bg-[#f7f8f7] py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Clean Editorial Header (No category filter tabs) */}
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[580px]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Ferraren Dental Clinic
            </p>
            <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#14171a] sm:text-[46px]">
              Our Dental Services
            </h1>
          </div>

          <p className="max-w-[460px] text-[15.5px] leading-[1.7] text-zinc-600">
            Every treatment plan and fee is personalized upon dental assessment
            at our Makati or BGC clinic.
          </p>
        </div>

        {/* Clean 3-Column Service Cards matching the site design */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allServices.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-[#1d6f42]/45"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-zinc-200/80 bg-[#ebf2ee]">
                {service.image ? (
                  <div className="absolute inset-0">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`${
                        service.imageFit === "cover"
                          ? "object-cover object-center"
                          : "object-contain object-bottom"
                      } transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center px-6 text-center">
                    <span className="text-[12.5px] font-medium tracking-wide text-[#1d6f42]/60">
                      Photo placeholder: {service.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11.5px] font-semibold tracking-[0.1em] text-[#1d6f42] uppercase">
                  {service.categoryLabel}
                </p>

                <h2 className="mt-2 text-[20px] font-bold tracking-[-0.01em] text-[#14171a]">
                  {service.title}
                </h2>

                <p className="mt-2 flex-1 text-[14.5px] leading-[1.65] text-zinc-600">
                  {service.summary}
                </p>

                {/* Clean 2-Button Action Row */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-[#14171a] transition-colors hover:border-[#14432a] hover:text-[#14432a]"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/#book"
                    className="group/btn inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14432a] px-3.5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
                  >
                    Book Now
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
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
