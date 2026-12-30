import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const doctors = [
  {
    name: "Dr. Donna H. Ferraren",
    role: "Head Dentist",
    credential: "Co-founder of MDC",
    bio: "Leading Ferraren Dental Clinic with over 25 years of painless dental expertise, focused on gentle care and long-term oral health.",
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

export default function Team() {
  return (
    <section
      id="team"
      className="border-b border-zinc-200/70 bg-[#f7f8f7] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Our Lead Dentists
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#14171a] sm:text-[40px]">
              Meet the doctors behind your smile
            </h2>
          </div>

          <p className="max-w-[440px] text-[15.5px] leading-[1.7] text-zinc-600">
            Guided by licensed practitioners committed to gentle, attentive care
            across our Makati and BGC clinics.
          </p>
        </div>

        {/* 2-Column Compact Doctor Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {doctors.map((doctor) => (
            <article
              key={doctor.name}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-[#1d6f42]/40 sm:flex-row"
            >
              {/* Square-proportioned Portrait Frame */}
              <div className="relative aspect-square w-full shrink-0 overflow-hidden border-b border-zinc-200/80 bg-[#ebf2ee] sm:aspect-auto sm:w-[220px] sm:border-r sm:border-b-0 xl:w-[240px]">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Doctor Details */}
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
                    href="#book"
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
  );
}
