"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { HospitalityHighlights } from "./HospitalityHighlights";
import { RoomsSection } from "./RoomsSection";
import { AmenitiesSection } from "./AmenitiesSection";
import { GallerySection } from "./GallerySection";
import { ReviewsSection } from "./ReviewsSection";
import { LocationSection } from "./LocationSection";
import { Footer } from "./Footer";
import { SmoothScroll } from "./SmoothScroll";
import { LogoPreloader } from "./LogoPreloader";
import { WebsiteSkeleton } from "./WebsiteSkeleton";
import type { BookingDraft } from "./BookingBar";

const ReservationModal = dynamic(
  () => import("./ReservationModal").then((m) => m.ReservationModal),
  { ssr: false }
);

const RequestLookupModal = dynamic(
  () => import("./RequestLookupModal").then((m) => m.RequestLookupModal),
  { ssr: false }
);

function addDaysIso(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function HotelExperience() {
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>(() => ({
    checkIn: addDaysIso(1),
    checkOut: addDaysIso(2),
    guests: 2,
    rooms: 1,
    roomCategoryId: "standard",
  }));

  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationStep, setReservationStep] = useState<1 | 2 | 3 | 4>(1);
  const [lookupOpen, setLookupOpen] = useState(false);

  const [heroReady, setHeroReady] = useState(false);
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [skeletonMinElapsed, setSkeletonMinElapsed] = useState(false);
  const [skeletonVisible, setSkeletonVisible] = useState(true);
  const [skeletonFading, setSkeletonFading] = useState(false);
  const skeletonDismissedRef = useRef(false);

  const handleHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  const dismissSkeleton = useCallback(() => {
    if (skeletonDismissedRef.current) return;
    skeletonDismissedRef.current = true;
    setSkeletonFading(true);
    window.setTimeout(() => setSkeletonVisible(false), 300);
  }, []);

  // Brief shimmer handoff after logo preloader — dismisses as soon as hero image is ready
  useEffect(() => {
    if (preloaderVisible) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      skeletonDismissedRef.current = true;
      setSkeletonVisible(false);
      return;
    }

    const minTimer = window.setTimeout(() => setSkeletonMinElapsed(true), 220);
    const maxTimer = window.setTimeout(dismissSkeleton, 750);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [preloaderVisible, dismissSkeleton]);

  useEffect(() => {
    if (!preloaderVisible && skeletonMinElapsed && heroReady) {
      dismissSkeleton();
    }
  }, [preloaderVisible, skeletonMinElapsed, heroReady, dismissSkeleton]);

  const openReservationFlow = (step: 1 | 2 | 3 | 4 = 1, roomId?: string) => {
    if (roomId) {
      setBookingDraft((prev) => ({ ...prev, roomCategoryId: roomId }));
    }
    setReservationStep(step);
    setReservationOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-ivory text-charcoal">
      <SmoothScroll
        locked={preloaderVisible || skeletonVisible || reservationOpen || lookupOpen}
      />

      {/* Phase 1: Official Brand Logo Preloader */}
      {preloaderVisible && (
        <LogoPreloader onComplete={handlePreloaderComplete} />
      )}

      {/* Phase 2: Brief Website Skeleton Shimmer Until Hero Visual Ready */}
      {skeletonVisible && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ease-editorial ${
            skeletonFading ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <WebsiteSkeleton />
        </div>
      )}

      <Navbar
        onBookStay={() => openReservationFlow(1)}
        onOpenLookup={() => setLookupOpen(true)}
      />

      <main>
        <HeroSection
          bookingDraft={bookingDraft}
          onChangeDraft={setBookingDraft}
          onCheckAvailability={() => openReservationFlow(2)}
          onFirstHeroReady={handleHeroReady}
        />

        <AboutSection onBookStay={() => openReservationFlow(1)} />

        <HospitalityHighlights />

        <RoomsSection
          onReserveRoom={(roomId) => openReservationFlow(1, roomId)}
        />

        <AmenitiesSection />

        <GallerySection />

        <ReviewsSection />

        <LocationSection onBookStay={() => openReservationFlow(1)} />
      </main>

      <Footer
        onBookStay={() => openReservationFlow(1)}
        onOpenLookup={() => setLookupOpen(true)}
      />

      {reservationOpen && (
        <ReservationModal
          isOpen={reservationOpen}
          onClose={() => setReservationOpen(false)}
          draft={bookingDraft}
          onChangeDraft={setBookingDraft}
          initialStep={reservationStep}
        />
      )}

      {lookupOpen && (
        <RequestLookupModal
          isOpen={lookupOpen}
          onClose={() => setLookupOpen(false)}
        />
      )}
    </div>
  );
}
