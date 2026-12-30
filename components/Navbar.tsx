"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = pathname.startsWith("/about")
    ? "About Us"
    : pathname.startsWith("/services")
      ? "Services"
      : pathname.startsWith("/reviews")
        ? "Reviews"
        : pathname.startsWith("/contact")
          ? "Contact Us"
          : activeHash;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setActiveHash("Home")}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <svg
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 shrink-0 text-[#1d6f42]"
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
            <span className="text-[19px] font-bold tracking-[0.04em] text-[#17231c]">
              FERRAREN
            </span>
            <span className="mt-0.5 text-[14px] font-medium tracking-[0.01em] text-[#2f3d35]">
              Dental Clinic
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden h-full items-center gap-8 md:flex"
        >
          {navLinks.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveHash(item.label)}
                className={`relative flex h-full items-center text-[15px] font-medium transition-colors ${
                  isActive
                    ? "text-[#141a17]"
                    : "text-zinc-600 hover:text-[#1d6f42]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2.5px] rounded-t-full bg-[#1d6f42]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="tel:+639772922003"
            className="text-[15px] font-medium text-zinc-600 transition-colors hover:text-[#1d6f42]"
          >
            0977 292 2003
          </a>
          <Link
            href="/contact#book"
            className="rounded-lg bg-[#1d6f42] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#165934]"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveHash(item.label);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#1d6f42]/10 text-[#1d6f42]"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-4">
            <a
              href="tel:+639772922003"
              className="px-3 text-[15px] font-medium text-zinc-600"
            >
              0977 292 2003
            </a>
            <Link
              href="/contact#book"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-[#1d6f42] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#165934]"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
