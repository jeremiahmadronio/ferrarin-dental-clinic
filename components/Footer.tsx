import Link from "next/link";
import { ArrowUp } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Clinics", href: "/#clinics" },
];

export default function Footer() {
  return (
    <footer className="bg-[#14432a] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          {/* Brand & Socials */}
          <div className="lg:col-span-4">
            <Link href="#home" className="inline-flex items-center gap-2.5">
              <svg
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-9 w-9 shrink-0 text-white"
                aria-hidden="true"
              >
                <path
                  d="M14.5 7.5C9.5 7.5 6.5 11.2 6.5 16.5C6.5 23.5 10.5 34.5 14.5 37.5C16.2 38.8 18 37.8 19 35.2C20 32.5 21.2 26.5 21.2 19.5C21.2 12.2 19 7.5 14.5 7.5Z"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 7.5C17.5 7.5 20.5 9.8 22 11.5C23.5 9.8 26.5 7.5 29.8 7.5C34.2 7.5 37.5 10.5 37.5 15.2"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M25.5 17.5V35.5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M25.5 17.5H36.5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M25.5 25.5H34"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-[18px] font-bold tracking-[0.04em] text-white">
                  FERRAREN
                </span>
                <span className="mt-0.5 text-[13.5px] font-medium text-white/75">
                  Dental Clinic
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-[300px] text-[15px] leading-[1.65] text-white/75">
              We Take Your Smile to Heart. Painless, gentle dental care across
              Makati and BGC for over 25 years.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtu.be/yuGLKU4AkeY"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31.3 31.3 0 0 0 .6 12c0 1.6.1 3.1.4 4.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1c.3-1.4.4-2.9.4-4.5 0-1.6-.1-3.1-.4-4.5ZM9.7 15V9l5.2 3-5.2 3Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#8fd1a8] uppercase">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-[14.5px] text-white/80">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Makati Clinic */}
          <div className="lg:col-span-3">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#8fd1a8] uppercase">
              Makati Clinic
            </p>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-white/80">
              2nd Floor, Cedar Executive Building, A. Arnaiz Avenue, Makati City
            </p>
            <div className="mt-3 flex flex-col gap-1 text-[14px] text-white/75">
              <a href="tel:+63288338627" className="hover:text-white">
                (02) 8833 8627
              </a>
              <a href="tel:+639772922003" className="hover:text-white">
                0977 292 2003
              </a>
            </div>
          </div>

          {/* BGC Clinic */}
          <div className="lg:col-span-3">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#8fd1a8] uppercase">
              BGC Clinic
            </p>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-white/80">
              Avida Cityflex Soho Room 311, 7th Ave Lane T, Bonifacio Global
              City
            </p>
            <div className="mt-3 flex flex-col gap-1 text-[14px] text-white/75">
              <a href="tel:+63277209555" className="hover:text-white">
                (02) 7720 9555
              </a>
              <a href="tel:+639156405302" className="hover:text-white">
                0915 640 5302
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-[13.5px] text-white/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Ferraren Dental Clinic. All rights
            reserved.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3.5 py-2 text-[13px] font-medium text-white/85 transition-colors hover:border-white hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
