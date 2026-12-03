"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/portfolio" },
  { label: "Process", href: "/how-it-works" },
  { label: "Why Beelio", href: "/why-beelio-global" },
  { label: "Pricing", href: "/pricing" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#080e1a]/90 text-white backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4"
      >
        <Link
          href="/"
          aria-label="Beelio home"
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="text-electric"
          >
            <polygon
              points="16,2 30,9 30,23 16,30 2,23 2,9"
              fill="currentColor"
              opacity="0.85"
            />
          </svg>
          <span className="text-lg font-bold tracking-tight text-white">Beelio</span>
        </Link>

        <div className="hidden items-center gap-7 text-sm lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`transition-colors ${
                isActive(link.href)
                  ? "text-electric"
                  : "text-white/65 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden items-center rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-[#07111c] transition-colors hover:bg-white lg:inline-flex"
        >
          Start a project
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/75 transition-colors hover:border-electric/40 hover:text-electric lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.08] bg-[#080e1a] px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`border-b border-white/[0.06] py-3.5 text-sm transition-colors ${
                  isActive(link.href)
                    ? "text-electric"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex justify-center rounded-full bg-electric px-5 py-3 text-sm font-semibold text-[#07111c] transition-colors hover:bg-white"
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
