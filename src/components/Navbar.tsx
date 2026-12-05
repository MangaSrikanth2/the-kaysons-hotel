"use client";

import { useEffect, useState } from "react";
import { Menu, X, CalendarCheck2, Search } from "lucide-react";

interface NavbarProps {
  onBookStay: () => void;
  onOpenLookup: () => void;
}

const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export function Navbar({ onBookStay, onOpenLookup }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-editorial ${
          scrolled
            ? "bg-forest/95 py-3.5 shadow-lg backdrop-blur-md border-b border-gold/20"
            : "bg-gradient-to-b from-charcoal/70 via-charcoal/30 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Hotel Official Logo + Wordmark */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="The Kaysons Hotel Home"
          >
            <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/65 shadow-md transition-transform duration-300 group-hover:scale-105">
              <img
                src="/images/kaysons-logo.png"
                alt="Kaysons Premium Boutique Hotel Logo"
                className="h-full w-full object-cover"
              />
            </span>
            <div className="leading-none">
              <span className="block font-serif text-lg font-semibold tracking-[0.18em] text-ivory sm:text-xl">
                THE KAYSONS
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
                Shamshabad • Hyderabad
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs font-medium uppercase tracking-[0.18em] text-ivory/90 transition-colors duration-300 hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={onOpenLookup}
              className="inline-flex items-center gap-1.5 rounded-sm border border-ivory/30 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/90 transition-all duration-300 hover:border-gold hover:text-gold"
            >
              <Search className="h-3.5 w-3.5" />
              Track Request
            </button>
            <button
              type="button"
              onClick={onBookStay}
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal shadow-sm transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5"
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              Book Your Stay
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-forest-deep/98 backdrop-blur-lg transition-all duration-500 ease-editorial lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col justify-between px-6 py-6">
          <div className="flex items-center justify-between border-b border-gold/20 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/65">
                <img
                  src="/images/kaysons-logo.png"
                  alt="Kaysons Premium Boutique Hotel Logo"
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <span className="block font-serif text-xl font-semibold tracking-[0.18em] text-ivory">
                  THE KAYSONS
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
                  Premium Boutique Hotel
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/30 text-ivory hover:text-gold"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5 py-8" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline justify-between border-b border-ivory/10 pb-3"
              >
                <span className="font-serif text-3xl text-ivory transition-colors group-hover:text-gold">
                  {link.label}
                </span>
                <span className="text-xs tracking-[0.2em] text-gold/70">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-gold/20 pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookStay();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal"
            >
              <CalendarCheck2 className="h-4 w-4" />
              Book Your Stay
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLookup();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-sm border border-ivory/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ivory"
            >
              <Search className="h-4 w-4" />
              Track Reservation Request
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

