"use client";

import { useEffect, useRef } from "react";
import { Clock, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    title: "Airport Transit Precision",
    description:
      "Approximately 3–5 km from Rajiv Gandhi International Airport, paired with 24-hour front-desk reception and on-request airport transfers.",
    icon: MapPin,
  },
  {
    title: "Modern Boutique Comfort",
    description:
      "Well-kept Standard, Executive, and Deluxe air-conditioned rooms with crisp linens, smart TVs, tea/coffee kettles, and complimentary Wi-Fi.",
    icon: Sparkles,
  },
  {
    title: "Attentive Around-the-Clock Care",
    description:
      "Polite hospitality team, daily housekeeping, complimentary valet & self-parking, elevator access, and 24-hour power backup.",
    icon: ShieldCheck,
  },
];

const VERIFIED_FACTS = [
  { value: "3–5 km", label: "From RGIA Airport (HYD)" },
  { value: "24 Hours", label: "Front Desk Reception" },
  { value: "4.0 / 5", label: "MakeMyTrip Rating (400+)" },
  { value: "3 Tiers", label: "Boutique Room Categories" },
];

export function HospitalityHighlights() {
  const bannerRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const section = bannerRef.current;
      const img = bgRef.current;
      if (!section || !img) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 60;
      img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Full-Width GPU-Composited Parallax Banner (replaces bg-fixed) */}
      <section
        ref={bannerRef}
        className="relative h-[46vh] min-h-[340px] w-full overflow-hidden bg-forest-deep"
      >
        <img
          ref={bgRef}
          src="/images/parallax-corridor.jpg"
          alt="Serene hotel gallery corridor at The Kaysons Hotel"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-forest-deep/60" />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">
              <span className="h-[1px] w-8 bg-gold" />
              Hospitality Philosophy
              <span className="h-[1px] w-8 bg-gold" />
            </span>
            <p className="mt-4 font-serif text-3xl font-normal italic leading-snug text-ivory sm:text-5xl">
              &ldquo;Restorative quietness before your flight, warm welcome the
              moment you land.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Overlapping Icon-Badge Pillar Cards */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-forest/50" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                The Kaysons Standard
              </span>
              <span className="h-[1px] w-8 bg-forest/50" />
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              Crafted for Effortless Stays
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={index * 80}>
                  <div className="group relative h-full rounded-sm border border-gold/25 bg-ivory px-7 pb-8 pt-12 text-center shadow-card transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-editorial">
                    <div className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-cream bg-forest text-gold shadow-md transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-forest">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Forest Photographic Counters Band */}
      <section className="relative overflow-hidden bg-forest py-16 text-ivory sm:py-20">
        <img
          src="/images/hero-hotel.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {VERIFIED_FACTS.map((fact, idx) => (
              <Reveal
                key={fact.label}
                delayMs={idx * 70}
                className="flex flex-col items-center border-gold/20 text-center lg:border-r lg:last:border-r-0"
              >
                <Clock className="mb-3 h-5 w-5 text-gold opacity-80" />
                <p className="font-serif text-3xl font-semibold text-gold-light sm:text-4xl">
                  {fact.value}
                </p>
                <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-ivory/80">
                  {fact.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
