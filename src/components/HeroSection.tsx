"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Compass } from "lucide-react";
import { HERO_SLIDES } from "@/data/hotel";
import { BookingBar, type BookingDraft } from "./BookingBar";
import { SkeletonImage } from "./SkeletonImage";

interface HeroSectionProps {
  bookingDraft: BookingDraft;
  onChangeDraft: (draft: BookingDraft) => void;
  onCheckAvailability: () => void;
  onFirstHeroReady?: () => void;
}

export function HeroSection({
  bookingDraft,
  onChangeDraft,
  onCheckAvailability,
  onFirstHeroReady,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mountSecondarySlides, setMountSecondarySlides] = useState(false);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hydrateSlidesTimer = window.setTimeout(() => {
      setMountSecondarySlides(true);
    }, 1000);
    const timer = window.setInterval(() => {
      setMountSecondarySlides(true);
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => {
      window.clearTimeout(hydrateSlidesTimer);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateParallax = () => {
      if (parallaxRef.current) {
        const clamped = Math.min(window.scrollY, 700);
        parallaxRef.current.style.transform = `translate3d(0, ${
          clamped * 0.22
        }px, 0)`;
      }
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-forest-deep pb-8 pt-24 sm:pb-10"
    >
      {/* Background Slides with GPU Parallax & Skeleton Loading */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {HERO_SLIDES.map((slide, idx) => {
          if (idx > 0 && !mountSecondarySlides && idx !== activeSlide) {
            return null;
          }
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-editorial ${
                idx === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <SkeletonImage
                src={slide.image}
                alt={slide.headline}
                variant="dark"
                priority={idx === 0}
                onReady={idx === 0 ? onFirstHeroReady : undefined}
                className={`h-full w-full object-cover ${
                  idx === activeSlide ? "animate-ken-burns" : ""
                }`}
              />
            </div>
          );
        })}
        {/* Layered Editorial Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-forest-deep/45 to-forest-deep/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/75 via-transparent to-charcoal/40" />
      </div>

      {/* Vertical Slide Number Rail */}
      <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-8">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`Show hero view ${idx + 1}`}
            className={`group flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-medium transition-all duration-300 ${
              idx === activeSlide
                ? "scale-110 border-gold bg-gold text-charcoal shadow-md"
                : "border-ivory/35 bg-charcoal/35 text-ivory/80 hover:border-gold hover:text-gold"
            }`}
          >
            {idx + 1}
          </button>
        ))}
        <span className="mt-2 h-14 w-[1px] bg-gradient-to-b from-gold/70 to-transparent" />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              {current.eyebrow}
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            {current.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {current.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onCheckAvailability}
              className="group inline-flex items-center gap-3 rounded-sm bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              Book Your Stay
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href="#rooms"
              className="inline-flex items-center gap-2.5 rounded-sm border border-ivory/45 bg-charcoal/25 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-forest/60 hover:text-gold-light"
            >
              <Compass className="h-4 w-4" />
              Explore
            </a>
          </div>
        </div>
      </div>

      {/* Booking Bar + Subtle Scroll Indicator */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <BookingBar
          draft={bookingDraft}
          onChange={onChangeDraft}
          onCheckAvailability={onCheckAvailability}
        />

        <div className="mt-5 hidden items-center justify-between text-[11px] uppercase tracking-[0.24em] text-ivory/65 sm:flex">
          <span>3–5 km from RGIA Hyderabad (HYD) • 24-Hour Front Desk</span>
          <a
            href="#about"
            className="inline-flex items-center gap-3 transition-colors hover:text-gold"
          >
            <span>Scroll to explore</span>
            <span className="relative flex h-6 w-4 justify-center rounded-full border border-ivory/40">
              <span className="animate-scroll-line mt-1 h-2 w-[2px] rounded-full bg-gold" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
