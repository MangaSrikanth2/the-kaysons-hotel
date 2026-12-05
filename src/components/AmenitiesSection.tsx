"use client";

import {
  Building2,
  Car,
  Clock,
  ConciergeBell,
  Plane,
  ShieldCheck,
  Utensils,
  Wifi,
} from "lucide-react";
import { VERIFIED_AMENITIES, type AmenityItem } from "@/data/hotel";
import { Reveal } from "./Reveal";
import { SkeletonImage } from "./SkeletonImage";

const ICON_MAP: Record<AmenityItem["iconName"], typeof Utensils> = {
  Utensils,
  Wifi,
  Car,
  Clock,
  Plane,
  ConciergeBell,
  ShieldCheck,
  Building2,
};

export function AmenitiesSection() {
  const featuredDining = VERIFIED_AMENITIES[0];
  const featuredParking = VERIFIED_AMENITIES[4];

  return (
    <section id="amenities" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-forest">
              Facilities &amp; Services
            </span>
            <span className="h-[1px] w-8 bg-gold" />
          </div>
          <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
            Verified Amenities &amp; Guest Experiences
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/75">
            Every amenity listed below reflects verified services offered at The
            Kaysons Hotel—focused on restful rooms, dining convenience, and
            frictionless airport transit.
          </p>
        </Reveal>

        {/* Featured Split Photography Highlights */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {[featuredDining, featuredParking].map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 120}>
              <div className="group overflow-hidden rounded-sm border border-gold/25 bg-ivory shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SkeletonImage
                    src={item.image || "/images/dining-restaurant.jpg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-sm bg-forest/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* All 6 Verified Facilities Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_AMENITIES.map((amenity, idx) => {
            const Icon = ICON_MAP[amenity.iconName];
            return (
              <Reveal key={amenity.id} delayMs={idx * 70}>
                <div className="group flex h-full flex-col rounded-sm border border-gold/20 bg-ivory p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-forest text-gold transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage">
                      {amenity.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-charcoal">
                    {amenity.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {amenity.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

