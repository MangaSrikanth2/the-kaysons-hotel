"use client";

import { useEffect, useRef, useState } from "react";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  CalendarCheck2,
} from "lucide-react";
import { HOTEL_INFO } from "@/data/hotel";
import { Reveal } from "./Reveal";

interface LocationSectionProps {
  onBookStay: () => void;
}

export function LocationSection({ onBookStay }: LocationSectionProps) {
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = mapContainerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="location" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-forest">
                Location &amp; Contact
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              Find Us in Shamshabad, Hyderabad
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            Conveniently positioned in Madhura Nagar near Rajiv Gandhi
            International Airport (HYD) for rapid arrivals and departures.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Verified Contact & Proximity Details */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-sm border border-gold/30 bg-ivory p-7 shadow-card sm:p-8">
              <div className="space-y-6">
                <div>
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                    <MapPin className="h-4 w-4 text-gold-muted" />
                    Official Address
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                    {HOTEL_INFO.address.line1}
                    <br />
                    {HOTEL_INFO.address.line2}
                    <br />
                    {HOTEL_INFO.address.city}, {HOTEL_INFO.address.state} –{" "}
                    {HOTEL_INFO.address.postalCode}, {HOTEL_INFO.address.country}
                  </p>
                </div>

                <div className="border-t border-cream pt-5">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                    <Phone className="h-4 w-4 text-gold-muted" />
                    Telephone &amp; Enquiries
                  </span>
                  <a
                    href={HOTEL_INFO.contact.directoryPhoneHref}
                    className="mt-2 block font-serif text-2xl font-medium text-forest hover:text-gold-muted"
                  >
                    {HOTEL_INFO.contact.directoryPhone}
                  </a>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
                    {HOTEL_INFO.contact.phoneNote}
                  </p>
                </div>

                <div className="border-t border-cream pt-5">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                    <Mail className="h-4 w-4 text-gold-muted" />
                    Direct Email &amp; Desk Hours
                  </span>
                  <p className="mt-2 text-xs text-charcoal/75">
                    Official email address pending verification from Google
                    Business Profile. Please use our direct Reservation Request
                    form for tracked desk communication.
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-xs font-medium text-forest">
                    <Clock className="h-3.5 w-3.5 text-gold-muted" />
                    Front Desk: {HOTEL_INFO.hours.frontDesk} · Check-in{" "}
                    {HOTEL_INFO.hours.checkIn}
                  </p>
                </div>

                {/* Transit Distances */}
                <div className="border-t border-cream pt-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                    Nearby Transit Links
                  </span>
                  <ul className="mt-3 space-y-2 text-xs text-charcoal/80">
                    {HOTEL_INFO.proximity.map((p) => (
                      <li
                        key={p.label}
                        className="flex items-center justify-between gap-2"
                      >
                        <span>{p.label}</span>
                        <span className="font-semibold text-forest">
                          {p.distance}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={HOTEL_INFO.contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-forest px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-light"
                >
                  <Navigation className="h-3.5 w-3.5 text-gold" />
                  Get Directions
                </a>
                <button
                  type="button"
                  onClick={onBookStay}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-gold-light"
                >
                  <CalendarCheck2 className="h-3.5 w-3.5" />
                  Send Enquiry
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Embedded Google Maps (Deferred Until Near Viewport) */}
          <Reveal className="lg:col-span-7" delayMs={120}>
            <div
              ref={mapContainerRef}
              className="relative h-full min-h-[420px] overflow-hidden rounded-sm border border-gold/30 bg-ivory shadow-card"
            >
              {!mapLoaded && (
                <div
                  aria-hidden="true"
                  className="skeleton-shimmer absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-6 text-center"
                >
                  <MapPin className="h-7 w-7 text-forest/50" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/60">
                    Loading Interactive Map...
                  </span>
                </div>
              )}
              {shouldLoadMap && (
                <iframe
                  title="The Kaysons Hotel Shamshabad Map"
                  src={HOTEL_INFO.contact.mapEmbedUrl}
                  onLoad={() => setMapLoaded(true)}
                  className={`h-full min-h-[420px] w-full border-0 transition-opacity duration-500 ${
                    mapLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
              <a
                href={HOTEL_INFO.contact.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-sm bg-forest/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light shadow-lg backdrop-blur-sm hover:bg-forest"
              >
                Open Google Business Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

