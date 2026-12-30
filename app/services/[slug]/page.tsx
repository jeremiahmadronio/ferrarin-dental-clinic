import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceFaq from "@/components/ServiceFaq";
import { allServices, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found | Ferraren Dental Clinic" };
  }
  return {
    title: `${service.title} | Ferraren Dental Clinic`,
    description: service.heroDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero Banner (split emerald green + studio photo card) */}
        <section className="bg-[#f4f5f4] pt-8 pb-14 lg:pt-10 lg:pb-16">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-zinc-600 transition-colors hover:text-[#14432a]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Link>

            <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Left Green Panel */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#1d7a47] p-8 text-white sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-white/80 uppercase">
                    {service.categoryLabel} • Makati &amp; BGC
                  </p>
                  <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] sm:text-[46px]">
                    {service.title}
                  </h1>
                  <p className="mt-4 max-w-[520px] text-[15.5px] leading-[1.7] text-white/90 sm:text-[16.5px]">
                    {service.heroDescription}
                  </p>

                  <div className="mt-7">
                    <Link
                      href="/#book"
                      className="group inline-flex items-center gap-2.5 rounded-lg bg-[#14171a] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-zinc-800"
                    >
                      Book {service.title} Consultation
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/20 pt-5 text-[13.5px] text-white/85">
                  <span className="font-semibold text-white">Lead Dentist:</span>{" "}
                  {service.leadDoctor}
                </div>
              </div>

              {/* Right Cutout Photo Card */}
              <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#ebf2ee] lg:col-span-5 lg:min-h-[380px]">
                {service.image ? (
                  <div className="absolute inset-0">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={
                        service.imageFit === "cover"
                          ? "object-cover object-center"
                          : "object-contain object-bottom"
                      }
                    />
                  </div>
                ) : (
                  <div className="flex h-full min-h-[280px] items-center justify-center p-6 text-center">
                    <span className="text-[13px] font-medium text-[#1d6f42]/60">
                      Photo placeholder: {service.title}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Key Facts Strip */}
        <section className="border-y border-zinc-200 bg-white">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 divide-y divide-zinc-200 px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
            {service.stats.map((stat) => (
              <div key={stat.label} className="py-6 md:px-8 md:first:pl-0">
                <p className="text-[17px] font-bold text-[#14171a]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[13.5px] text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Treatment Options (3-Column Cards) */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-[540px]">
              <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[34px]">
                {service.optionsTitle}
              </h2>
              <p className="mt-2 text-[15.5px] text-zinc-600">
                {service.optionsSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {service.options.map((option) => {
                const isFeatured = !!option.featured;
                return (
                  <article
                    key={option.name}
                    className={`flex flex-col justify-between rounded-xl p-7 sm:p-8 ${
                      isFeatured
                        ? "bg-[#1d7a47] text-white"
                        : "border border-zinc-200 bg-[#fafbfa] text-[#14171a]"
                    }`}
                  >
                    <div>
                      <h3 className="text-[20px] font-bold tracking-[-0.01em]">
                        {option.name}
                      </h3>
                      <p
                        className={`mt-3 text-[14.5px] leading-[1.65] ${
                          isFeatured ? "text-white/90" : "text-zinc-600"
                        }`}
                      >
                        {option.description}
                      </p>
                      <p
                        className={`mt-5 text-[13.5px] font-semibold ${
                          isFeatured ? "text-white" : "text-[#14171a]"
                        }`}
                      >
                        {option.note}
                      </p>
                    </div>

                    <div className="mt-7">
                      <Link
                        href="/#book"
                        className={`group inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-[14.5px] font-semibold transition-colors ${
                          isFeatured
                            ? "bg-white text-[#14171a] hover:bg-zinc-100"
                            : "bg-[#14171a] text-white hover:bg-zinc-800"
                        }`}
                      >
                        {option.ctaLabel}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. 4-Step Treatment Process */}
        <section className="border-y border-zinc-200/70 bg-[#f7f8f7] py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-[540px]">
              <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[34px]">
                {service.journeyTitle}
              </h2>
              <p className="mt-2 text-[15.5px] text-zinc-600">
                What happens at each stage of your visit.
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {service.journey.map((step, index) => (
                <li
                  key={step.number}
                  className="flex flex-col p-7 sm:p-8"
                >
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2.5 text-[18px] font-bold tracking-[-0.01em] text-[#14171a]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-zinc-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Frequently Asked Questions */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="mx-auto max-w-[820px]">
              <div className="text-center">
                <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[34px]">
                  Frequently Asked Questions
                </h2>
                <p className="mt-2 text-[15.5px] text-zinc-600">
                  Got questions? We have answers.
                </p>
              </div>

              <div className="mt-8">
                <ServiceFaq items={service.faqs} />
              </div>
            </div>

            {/* 6. Bottom CTA Banner */}
            <div className="mt-16 rounded-2xl bg-[#1d7a47] px-8 py-12 text-center text-white sm:px-12 lg:py-14">
              <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[36px]">
                {service.ctaHeadline}
              </h2>
              <p className="mx-auto mt-3 max-w-[540px] text-[15.5px] text-white/90">
                {service.ctaSubtitle}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/#book"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#14171a] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  Book Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/#clinics"
                  className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#14171a] transition-colors hover:bg-zinc-100"
                >
                  View Clinics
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
