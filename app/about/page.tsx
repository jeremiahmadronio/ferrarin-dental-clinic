import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  description:
    "Learn about Ferraren Dental Clinic (Makati Dental Clinics), our story, mission, vision, values, and over 25 years of painless dental care in Makati and BGC.",
};

const coreValues = [
  {
    title: "Compassion",
    description:
      "Patient, gentle hands and clear explanations so anxious patients, children, and seniors always feel comfortable.",
  },
  {
    title: "Integrity",
    description:
      "Honest dental advice recommending only the treatments you truly need, with transparent care plans.",
  },
  {
    title: "Clinical Excellence",
    description:
      "Over 25 years of experience paired with continuous education and in-house 3D CBCT diagnostics.",
  },
  {
    title: "Safety First",
    description:
      "Appointment-only visits with thorough room disinfection and medical-grade sterilization between patients.",
  },
];

const doctors = [
  {
    name: "Dr. Donna H. Ferraren",
    role: "Head Dentist",
    credential: "Co-founder of MDC • Dentist & Registered Nurse",
    bio: "Leading Ferraren Dental Clinic with over 25 years of painless expertise. Active member of the Philippine Dental Association (PDA) and the International Association for Orthodontics (Philippine Chapter).",
    shortName: "Dr. Ferraren",
    image: "/images/doctor-donna.png",
  },
  {
    name: "Dr. Charles B. Harder",
    role: "Lead Dentist",
    credential: "Makati & BGC Clinics",
    bio: "Dedicated to precision restorative, orthodontic, and cosmetic treatments with a calm, patient-first approach at every visit.",
    shortName: "Dr. Harder",
    image: "/images/doctor-charles.png",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* 1. Deep-Green Editorial About Header + Founder Note */}
        <section className="bg-[#14432a] py-16 text-white lg:py-24">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-16">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-[#8fd1a8] uppercase">
                About Ferraren Dental Clinic
              </p>

              <h1 className="mt-4 text-[36px] leading-[1.08] font-extrabold tracking-[-0.025em] text-white sm:text-[48px]">
                Gentle dentistry built on 25+ years of trust.
              </h1>

              <p className="mt-5 max-w-[580px] text-[16px] leading-[1.75] text-white/80">
                Part of the Makati Dental Clinics (MDC) network, Ferraren Dental
                Clinic combines attentive, painless care with modern in-house
                diagnostics for families, professionals, and international
                patients in Makati and BGC.
              </p>
            </div>

            {/* Founder Note Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-7 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-white/25 bg-[#ebf2ee]">
                    <Image
                      src="/images/doctor-donna.png"
                      alt="Dr. Donna Harder-Ferraren"
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-bold text-white">
                      Dr. Donna Harder-Ferraren
                    </p>
                    <p className="text-[13px] text-[#8fd1a8]">
                      Head Dentist &amp; Co-founder of MDC
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-[1.7] text-white/85">
                  &ldquo;We take your smile to heart. Every patient deserves
                  honest advice, gentle hands, and unhurried care that makes
                  every dental visit feel comfortable.&rdquo;
                </p>

                <div className="mt-5 border-t border-white/15 pt-4 text-[12.5px] text-white/65">
                  Licensed Dentist &amp; Registered Nurse • PDA &amp; IAO Member
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Our Story (White, clean text + facts — no side photo) */}
        <section className="border-b border-zinc-200/70 bg-white py-16 lg:py-24">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
                Our Story
              </p>
              <h2 className="mt-3 text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[36px]">
                Quality dental works built on patience and trust
              </h2>

              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.75] text-zinc-600">
                <p>
                  Ferraren Dental Clinic is led by Dr. Donna Harder-Ferraren, a
                  licensed dentist and registered nurse with over 25 years of
                  clinical experience in general, cosmetic, restorative, and
                  orthodontic dentistry.
                </p>
                <p>
                  Whether you are visiting for a routine cleaning, braces,
                  Invisalign, dental implants, or TMJ therapy, our team focuses
                  on honest guidance, transparent treatment options, and gentle
                  hands. We welcome both children and adults across our Makati
                  and Bonifacio Global City branches.
                </p>
                <p>
                  As an active member of the Philippine Dental Association (PDA)
                  and the International Association for Orthodontics (Philippine
                  Chapter), Dr. Ferraren and her associate dentists continually
                  pair proven clinical fundamentals with modern diagnostics like
                  in-house 3D CBCT imaging.
                </p>
              </div>
            </div>

            {/* Clinic Facts Box */}
            <div className="lg:col-span-5 lg:pt-8">
              <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-[#fafbfa]">
                <div className="p-6">
                  <p className="text-[26px] font-extrabold tracking-[-0.02em] text-[#14171a]">
                    25+ Years
                  </p>
                  <p className="mt-1 text-[14px] text-zinc-600">
                    Clinical experience in painless general, cosmetic, and
                    orthodontic dentistry
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-[26px] font-extrabold tracking-[-0.02em] text-[#14171a]">
                    4.9 / 5.0 Rating
                  </p>
                  <p className="mt-1 text-[14px] text-zinc-600">
                    500+ verified Google reviews from patients in Makati and BGC
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-[26px] font-extrabold tracking-[-0.02em] text-[#14171a]">
                    PDA &amp; IAO Member
                  </p>
                  <p className="mt-1 text-[14px] text-zinc-600">
                    Philippine Dental Association &amp; International
                    Association for Orthodontics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Mission, Vision & Core Values (Soft Gray) */}
        <section className="border-b border-zinc-200/70 bg-[#f7f8f7] py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-[560px]">
              <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
                Our Purpose
              </p>
              <h2 className="mt-3 text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[36px]">
                Mission, Vision &amp; Values
              </h2>
            </div>

            {/* Mission & Vision */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-white p-8">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  Our Mission
                </p>
                <h3 className="mt-2.5 text-[21px] font-bold tracking-[-0.01em] text-[#14171a]">
                  Painless, honest care for every smile
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-zinc-600">
                  To provide gentle, painless, and affordable dental treatments
                  guided by modern diagnostics and genuine compassion, helping
                  every child, adult, and family achieve lifelong oral health.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-8">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#1d6f42] uppercase">
                  Our Vision
                </p>
                <h3 className="mt-2.5 text-[21px] font-bold tracking-[-0.01em] text-[#14171a]">
                  Metro Manila&apos;s trusted lifelong dental partner
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-zinc-600">
                  To be the dental clinic of choice across Makati, BGC, and
                  neighboring communities, recognized for clinical excellence,
                  strict safety standards, and a team that takes every smile to
                  heart.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-6 grid grid-cols-1 divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {coreValues.map((value) => (
                <div key={value.title} className="p-7">
                  <h3 className="text-[17px] font-bold tracking-[-0.01em] text-[#14171a]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-zinc-600">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Meet Our Lead Dentists (White) */}
        <section className="border-b border-zinc-200/70 bg-white py-16 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[540px]">
                <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
                  <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
                  Our Lead Dentists
                </p>
                <h2 className="mt-3 text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[36px]">
                  Meet the doctors behind your smile
                </h2>
              </div>

              <p className="max-w-[440px] text-[15px] leading-[1.7] text-zinc-600">
                Licensed practitioners committed to gentle, attentive care
                across our Makati and BGC clinics.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {doctors.map((doctor) => (
                <article
                  key={doctor.name}
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-[#1d6f42]/40 sm:flex-row"
                >
                  <div className="relative aspect-square w-full shrink-0 overflow-hidden border-b border-zinc-200/80 bg-[#ebf2ee] sm:aspect-auto sm:w-[220px] sm:border-r sm:border-b-0 xl:w-[240px]">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11.5px] font-semibold tracking-[0.1em] text-[#1d6f42] uppercase">
                        {doctor.role}
                      </p>
                      <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.01em] text-[#14171a]">
                        {doctor.name}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] font-medium text-zinc-500">
                        {doctor.credential}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.6] text-zinc-600">
                        {doctor.bio}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-zinc-100 pt-3.5">
                      <Link
                        href="/contact#book"
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1d6f42] transition-colors hover:text-[#14432a]"
                      >
                        Book with {doctor.shortName}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Clean Action Strip above Footer (Soft Gray) */}
        <section className="bg-[#f7f8f7] py-14 lg:py-16">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-16">
            <div>
              <h2 className="text-[24px] font-bold tracking-[-0.015em] text-[#14171a] sm:text-[28px]">
                Ready to visit our Makati or BGC clinic?
              </h2>
              <p className="mt-1.5 text-[15px] text-zinc-600">
                Schedule an appointment online or explore our dental treatments.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact#book"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#14432a] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1d6f42]"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#14171a] transition-colors hover:border-[#14432a] hover:text-[#14432a]"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
