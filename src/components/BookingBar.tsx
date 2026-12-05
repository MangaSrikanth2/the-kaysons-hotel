"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, Minus, Plus, Users, BedDouble, ArrowRight } from "lucide-react";
import { calculateNights, getTodayIso } from "@/lib/validation";
import { InteractiveCalendar } from "./InteractiveCalendar";

export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  roomCategoryId: string;
}

interface BookingBarProps {
  draft: BookingDraft;
  onChange: (next: BookingDraft) => void;
  onCheckAvailability: () => void;
}

export function formatDisplayDate(iso: string): string {
  if (!iso) return "Select date";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function BookingBar({
  draft,
  onChange,
  onCheckAvailability,
}: BookingBarProps) {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const minDateIso = getTodayIso();
  const nights = calculateNights(draft.checkIn, draft.checkOut);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div ref={barRef} className="relative">
      {/* Floating Calendar Popover */}
      {calendarOpen && (
        <div className="absolute bottom-full left-0 z-40 mb-3 w-full max-w-sm">
          <InteractiveCalendar
            checkIn={draft.checkIn}
            checkOut={draft.checkOut}
            minDateIso={minDateIso}
            onSelectRange={(checkIn, checkOut) =>
              onChange({ ...draft, checkIn, checkOut })
            }
          />
        </div>
      )}

      <div className="rounded-sm border border-gold/35 bg-ivory/95 p-3 shadow-editorial backdrop-blur-md sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-0 lg:divide-x lg:divide-cream">
          {/* Check-in */}
          <button
            type="button"
            onClick={() => setCalendarOpen((v) => !v)}
            className="flex items-center justify-between rounded-sm px-3 py-2 text-left transition-colors hover:bg-cream/60 lg:col-span-3 lg:rounded-none"
          >
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                Check-In
              </span>
              <span className="mt-1 block font-serif text-lg font-semibold text-charcoal">
                {formatDisplayDate(draft.checkIn)}
              </span>
            </div>
            <CalendarDays className="h-4 w-4 text-gold-muted" />
          </button>

          {/* Check-out */}
          <button
            type="button"
            onClick={() => setCalendarOpen((v) => !v)}
            className="flex items-center justify-between rounded-sm px-3 py-2 text-left transition-colors hover:bg-cream/60 lg:col-span-3 lg:rounded-none"
          >
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                Check-Out {nights > 0 ? `(${nights}N)` : ""}
              </span>
              <span className="mt-1 block font-serif text-lg font-semibold text-charcoal">
                {formatDisplayDate(draft.checkOut)}
              </span>
            </div>
            <CalendarDays className="h-4 w-4 text-gold-muted" />
          </button>

          {/* Guests Stepper */}
          <div className="flex items-center justify-between px-3 py-2 lg:col-span-2">
            <div>
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                <Users className="h-3 w-3 text-gold-muted" />
                Guests
              </span>
              <span className="mt-1 block font-serif text-lg font-semibold text-charcoal">
                {draft.guests} {draft.guests === 1 ? "Guest" : "Guests"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Decrease guests"
                onClick={() =>
                  onChange({ ...draft, guests: Math.max(1, draft.guests - 1) })
                }
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-cream text-forest transition-colors hover:border-gold hover:bg-cream"
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="Increase guests"
                onClick={() =>
                  onChange({ ...draft, guests: Math.min(12, draft.guests + 1) })
                }
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-cream text-forest transition-colors hover:border-gold hover:bg-cream"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Rooms Stepper */}
          <div className="flex items-center justify-between px-3 py-2 lg:col-span-2">
            <div>
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                <BedDouble className="h-3 w-3 text-gold-muted" />
                Rooms
              </span>
              <span className="mt-1 block font-serif text-lg font-semibold text-charcoal">
                {draft.rooms} {draft.rooms === 1 ? "Room" : "Rooms"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Decrease rooms"
                onClick={() =>
                  onChange({ ...draft, rooms: Math.max(1, draft.rooms - 1) })
                }
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-cream text-forest transition-colors hover:border-gold hover:bg-cream"
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="Increase rooms"
                onClick={() =>
                  onChange({ ...draft, rooms: Math.min(6, draft.rooms + 1) })
                }
                className="flex h-7 w-7 items-center justify-center rounded-sm border border-cream text-forest transition-colors hover:border-gold hover:bg-cream"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* CTA */}
          <div className="sm:col-span-2 lg:col-span-2 lg:pl-3">
            <button
              type="button"
              onClick={() => {
                setCalendarOpen(false);
                onCheckAvailability();
              }}
              className="group flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:bg-forest-light"
            >
              <span>Check Availability</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

