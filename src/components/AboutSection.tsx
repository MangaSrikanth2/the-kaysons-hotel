"use client";

import { ArrowUpRight, Clock, MapPin, ShieldCheck, Utensils } from "lucide-react";
import { HOTEL_INFO } from "@/data/hotel";
import { Reveal } from "./Reveal";
import { SkeletonImage } from "./SkeletonImage";

interface AboutSectionProps {
  onBookStay: () => void;
}

export function AboutSection({ onBookStay }: AboutSectionProps) {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      {/* Subtle Architectural Diagonal Hairline Pattern */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #183C32 0, #183C32 1px, transparent 1px, transparent 48px)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Framed Editorial Image (9arcprojects asymmetric frame signature) */}
        <Reveal className="lg:col-span-6" variant="scale">
          <div className="relative mx-auto max-w-lg">
            {/* Offset Champagne Gold Frame */}
            <div className="absolute -bottom-5 -right-5 left-6 top-6 rounded-sm border border-gold/55" />

            <div className="relative overflow-hidden rounded-sm bg-cream shadow-editorial">
              <SkeletonImage
                src="/images/about-lobby.jpg"
                alt="Boutique lounge interior at The Kaysons Hotel in Shamshabad"
                wrapperClassName="relative aspect-[3/4] w-full"
                className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-105"
              />
            </div>

            {/* Floating Top-Right Stat Card (9arcprojects inspiration) */}
            <div className="absolute -right-2 top-6 rounded-sm border border-cream bg-ivory/95 px-5 py-4 shadow-card backdrop-blur-md sm:-right-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-gold">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-serif text-2xl font-semibold leading-none text-forest">
                    10–15 min
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal/70">
                    To HYD Airport (RGIA)
                  </p>
                </div>
              </div>
            </div>

            {/* Angled Bottom-Left Ribbon Accent */}
            <div className="absolute -bottom-3 -left-2 bg-forest px-6 py-4 text-ivory shadow-lg sm:-left-5">
              <p className="font-serif text-3xl font-semibold leading-none text-gold">
                24/7
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-ivory/85">
                Front Desk & Hospitality
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right: Editorial Narrative */}
        <Reveal className="lg:col-span-6" delayMs={120}>
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-forest">
              Welcome to The Kaysons
            </span>
          </div>

          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.12] text-charcoal sm:text-5xl">
            Quiet Boutique Calm, Moments from Takeoff
          </h2>

          <p className="mt-6 text-base leading-relaxed text-charcoal/80">
            Nestled in Madhura Nagar, Shamshabad,{" "}
            <strong className="font-semibold text-forest">
              {HOTEL_INFO.name}
            </strong>{" "}
            (also known as <em>{HOTEL_INFO.alternateName}</em>) was crafted for
            travelers who value unhurried comfort close to Rajiv Gandhi
            International Airport.
          </p>

          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            Our hospitality philosophy centers on crisp cleanliness, calm modern
            interiors, and genuine warmth from a round-the-clock front desk.
            Whether arriving on a late-night flight, preparing for an early
            departure, or visiting South Hyderabad on business, every detail is
            arranged for restorative rest.
          </p>

          {/* Verified Property Pillars Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-y border-cream py-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-muted" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  Check-In & Check-Out
                </p>
                <p className="mt-1 text-sm text-charcoal/75">
                  In: {HOTEL_INFO.hours.checkIn} · Out: {HOTEL_INFO.hours.checkOut}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-gold-muted" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  In-House Dining
                </p>
                <p className="mt-1 text-sm text-charcoal/75">
                  On-site restaurant, breakfast & room service
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-muted" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  Safe & Connected
                </p>
                <p className="mt-1 text-sm text-charcoal/75">
                  24-hr CCTV, power backup, lift & free Wi-Fi
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-muted" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  Transit Convenience
                </p>
                <p className="mt-1 text-sm text-charcoal/75">
                  3–5 km to HYD Airport · Free on-site parking
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookStay}
              className="inline-flex items-center gap-2 rounded-sm bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:bg-forest-light hover:-translate-y-0.5"
            >
              Request Your Stay
              <ArrowUpRight className="h-4 w-4 text-gold" />
            </button>
            <a
              href="#amenities"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-forest underline decoration-gold underline-offset-8 transition-colors hover:text-gold-muted"
            >
              Explore Facilities
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

