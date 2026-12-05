"use client";

import { ArrowUpRight, ExternalLink, MapPin, Phone } from "lucide-react";
import { HOTEL_INFO } from "@/data/hotel";

interface FooterProps {
  onBookStay: () => void;
  onOpenLookup: () => void;
}

export function Footer({ onBookStay, onOpenLookup }: FooterProps) {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/65 shadow-md">
                <img
                  src="/images/kaysons-logo.png"
                  alt="Kaysons Premium Boutique Hotel Logo"
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.16em] text-ivory">
                  THE KAYSONS
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                  {HOTEL_INFO.alternateName}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              Calm, contemporary boutique accommodations in Madhura Nagar,
              Shamshabad—crafted for effortless transit and restful stays
              minutes from Hyderabad International Airport.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookStay}
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-gold-light"
              >
                Book Your Stay
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenLookup}
                className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory/85 hover:border-gold hover:text-gold"
              >
                Track Request
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>
                <a href="#rooms" className="transition-colors hover:text-gold">
                  Rooms &amp; Accommodations
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-gold">
                  About The Kaysons
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="transition-colors hover:text-gold"
                >
                  Facilities &amp; Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-gold">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-gold">
                  Guest Ratings
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="transition-colors hover:text-gold"
                >
                  Location &amp; Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Address &amp; Guest Desk
            </h3>
            <div className="mt-5 space-y-4 text-sm text-ivory/75">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p>{HOTEL_INFO.address.full}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <a
                    href={HOTEL_INFO.contact.directoryPhoneHref}
                    className="font-medium text-ivory hover:text-gold"
                  >
                    {HOTEL_INFO.contact.directoryPhone}
                  </a>
                  <p className="text-xs text-ivory/55">
                    Booking Directory Helpline · 24-Hour Front Desk
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-ivory/10 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/60">
                Official Profiles &amp; Maps
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-ivory/80">
                <a
                  href={HOTEL_INFO.contact.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-gold"
                >
                  Google Business Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={HOTEL_INFO.contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-gold"
                >
                  Google Maps Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar (9arcprojects minimal strip) */}
      <div className="border-t border-ivory/10 bg-black/25 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 text-center text-xs text-ivory/55 sm:flex-row sm:px-8">
          <p>
            &copy; {new Date().getFullYear()} {HOTEL_INFO.name}. All rights
            reserved.
          </p>
          <p>
            Madhura Nagar, Shamshabad, Hyderabad · Direct Reservation Requests
            Handled by Hotel Management
          </p>
        </div>
      </div>
    </footer>
  );
}

