"use client";

import { useCallback, useState } from "react";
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
import { ReservationModal } from "./ReservationModal";
import { RequestLookupModal } from "./RequestLookupModal";
import { SmoothScroll } from "./SmoothScroll";
import { LogoPreloader } from "./LogoPreloader";
import type { BookingDraft } from "./BookingBar";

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

  const handleHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  const openReservationFlow = (step: 1 | 2 | 3 | 4 = 1, roomId?: string) => {
    if (roomId) {
      setBookingDraft((prev) => ({ ...prev, roomCategoryId: roomId }));
    }
    setReservationStep(step);
    setReservationOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-ivory text-charcoal">
      <SmoothScroll locked={preloaderVisible || reservationOpen || lookupOpen} />

      {/* Official Brand Logo Preloader Before Entering Website */}
      {preloaderVisible && (
        <LogoPreloader
          heroReady={heroReady}
          onComplete={handlePreloaderComplete}
        />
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

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        draft={bookingDraft}
        onChangeDraft={setBookingDraft}
        initialStep={reservationStep}
      />

      <RequestLookupModal
        isOpen={lookupOpen}
        onClose={() => setLookupOpen(false)}
      />
    </div>
  );
}
