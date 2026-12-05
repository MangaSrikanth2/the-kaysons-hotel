"use client";

import { useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Check,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import { HOTEL_INFO, ROOM_CATEGORIES, type RoomCategory } from "@/data/hotel";
import { Reveal } from "./Reveal";
import { SkeletonImage } from "./SkeletonImage";

interface RoomsSectionProps {
  onReserveRoom: (roomId: string) => void;
}

export function RoomsSection({ onReserveRoom }: RoomsSectionProps) {
  const [activeRoom, setActiveRoom] = useState<RoomCategory | null>(null);

  return (
    <section id="rooms" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-cream pb-10 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-forest">
                Accommodations
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              Rooms &amp; Boutique Categories
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            Clean, air-conditioned rooms thoughtfully tailored for airport
            transit, solo stays, couples, and business travelers near Shamshabad.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {ROOM_CATEGORIES.map((room, idx) => (
            <Reveal key={room.id} delayMs={idx * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-cream bg-white shadow-card transition-all duration-500 ease-editorial hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-editorial">
                {/* Room Photo with Zoom */}
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <SkeletonImage
                    src={room.image}
                    alt={`${room.name} at The Kaysons Hotel`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-ivory">
                    <span className="rounded-sm bg-forest/90 px-2.5 py-1 backdrop-blur-sm">
                      {room.size}
                    </span>
                    <span className="rounded-sm bg-charcoal/75 px-2.5 py-1 backdrop-blur-sm">
                      {room.occupancy}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-3xl font-medium text-forest">
                      {room.name}
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-charcoal/55">
                    {room.bedConfig}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                    {room.description}
                  </p>

                  {/* Amenities Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {room.amenities.slice(0, 4).map((item) => (
                      <span
                        key={item}
                        className="rounded-sm border border-cream bg-ivory px-2.5 py-1 text-[11px] text-charcoal/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="mt-auto pt-7">
                    <div className="mb-4 border-t border-cream pt-3 text-[11px] text-charcoal/60">
                      {room.rateNote}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveRoom(room)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-forest/30 px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-cream/60"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onReserveRoom(room.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-forest px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-light"
                      >
                        Reserve Now
                        <ArrowRight className="h-3.5 w-3.5 text-gold" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Room Details Modal */}
      {activeRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-detail-title"
        >
          <div
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-gold/35 bg-ivory text-charcoal shadow-2xl"
          >
            <div className="relative h-64 sm:h-80">
              <SkeletonImage
                src={activeRoom.image}
                alt={activeRoom.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/30" />
              <button
                type="button"
                onClick={() => setActiveRoom(null)}
                aria-label="Close room details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-sm bg-charcoal/70 text-ivory hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-ivory">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  {activeRoom.tagline}
                </p>
                <h3
                  id="room-detail-title"
                  className="mt-1 font-serif text-3xl font-medium sm:text-4xl"
                >
                  {activeRoom.name}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-3 rounded-sm border border-cream bg-cream/40 p-4 text-center">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                    Size
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-forest sm:text-sm">
                    {activeRoom.size}
                  </span>
                </div>
                <div>
                  <span className="flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                    <BedDouble className="h-3 w-3 text-gold-muted" />
                    Bedding
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-forest sm:text-sm">
                    {activeRoom.bedConfig}
                  </span>
                </div>
                <div>
                  <span className="flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                    <Users className="h-3 w-3 text-gold-muted" />
                    Occupancy
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-forest sm:text-sm">
                    {activeRoom.occupancy}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-charcoal/80">
                {activeRoom.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                  Verified Room Amenities
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeRoom.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-sm text-charcoal/85"
                    >
                      <Check className="h-4 w-4 shrink-0 text-gold-muted" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-sm border border-cream bg-cream/45 px-4 py-3 text-xs text-charcoal/75">
                <strong>Check-In Policy:</strong> {HOTEL_INFO.hours.checkIn} ·{" "}
                Check-Out: {HOTEL_INFO.hours.checkOut}. Valid government photo ID
                required at arrival.
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-cream pt-4">
                <button
                  type="button"
                  onClick={() => setActiveRoom(null)}
                  className="rounded-sm border border-cream px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/75 hover:bg-cream"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeRoom.id;
                    setActiveRoom(null);
                    onReserveRoom(id);
                  }}
                  className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-gold-light"
                >
                  Reserve This Category
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

