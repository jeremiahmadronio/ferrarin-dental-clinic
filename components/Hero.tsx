import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Stethoscope } from "lucide-react";

const infoItems = [
  { icon: MapPin, label: "Where we are", value: "Makati & BGC, Metro Manila" },
  { icon: Clock, label: "Clinic hours", value: "Mon – Sat, 9 AM – 6 PM" },
  { icon: Stethoscope, label: "Led by", value: "Dr. Donna Harder-Ferraren" },
  {
    icon: Phone,
    label: "Call us",
    value: "(02) 8833 8627",
    href: "tel:+63288338627",
  },
];

export default function Hero() {
  return (
    <div id="home" className="flex flex-col">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-white">
        {/* Desktop photo — right side, its bottom edge sits on the info bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-0 bottom-0 left-[42%] hidden select-none lg:block"
        >
          <Image
            src="/images/hero-team.png"
            alt=""
            fill
            priority
            sizes="58vw"
            className="object-contain object-bottom"
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pt-8 sm:px-10 lg:h-[470px] lg:justify-center lg:px-16 lg:pt-0 xl:h-[500px]">
          {/* Text column */}
          <div className="relative z-10 lg:w-[40%]">
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.08em] text-[#1d6f42] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#1d6f42]" />
              Dental Clinic in Makati &amp; BGC
            </p>

            <h1 className="mt-5 text-[38px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#14171a] sm:text-[46px] xl:text-[52px]">
              We take your <span className="text-[#1d6f42]">smile</span>
              <br className="hidden sm:block" /> to heart.
            </h1>

            <p className="mt-5 max-w-[580px] text-[16px] leading-[1.75] text-zinc-600 sm:text-[17px]">
              Painless, gentle dental care across Makati and BGC, led by Dr.
              Donna Harder-Ferraren with over 25 years of trusted expertise.
              From routine cleanings to complete smile makeovers, our team
              treats every patient like family.
            </p>

            <div className="mt-8">
              <Link
                href="#book"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#1d6f42] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#165934]"
              >
                Book an Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Mobile / tablet photo */}
          <div className="mt-10 flex justify-center lg:hidden">
            <Image
              src="/images/hero-team.png"
              alt="Dr. Donna Harder-Ferraren and the Ferraren Dental Clinic team"
              width={2650}
              height={1536}
              priority
              sizes="100vw"
              className="h-auto w-full max-w-[640px]"
            />
          </div>
        </div>
      </section>

      {/* Info bar — full width, so the photo's bottom edge always lands on it */}
      <div className="w-full bg-[#14432a] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:px-16">
          {infoItems.map(({ icon: Icon, label, value, href }, i) => {
            const content = (
              <>
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8fd1a8]"
                  strokeWidth={1.75}
                />
                <span className="min-w-0">
                  <span className="block text-[12px] font-medium tracking-[0.08em] text-white/60 uppercase">
                    {label}
                  </span>
                  <span className="mt-1 block truncate text-[15px] font-semibold">
                    {value}
                  </span>
                </span>
              </>
            );
            const base = `flex items-start gap-3.5 py-6 lg:px-8 ${
              i === 0 ? "lg:pl-0" : ""
            } ${
              i > 0 ? "border-t border-white/10 sm:border-t-0 lg:border-l" : ""
            } ${i % 2 === 1 ? "sm:border-l sm:pl-8" : ""} ${
              i >= 2 ? "sm:border-t lg:border-t-0" : ""
            } border-white/10`;

            return href ? (
              <a
                key={label}
                href={href}
                className={`${base} transition-colors hover:text-[#8fd1a8]`}
              >
                {content}
              </a>
            ) : (
              <div key={label} className={base}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
