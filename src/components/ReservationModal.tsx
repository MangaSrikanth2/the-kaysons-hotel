"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import { HOTEL_INFO, ROOM_CATEGORIES } from "@/data/hotel";
import { calculateNights, getTodayIso } from "@/lib/validation";
import type { BookingDraft } from "./BookingBar";
import { formatDisplayDate } from "./BookingBar";
import { InteractiveCalendar } from "./InteractiveCalendar";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  draft: BookingDraft;
  onChangeDraft: (next: BookingDraft) => void;
  initialStep?: 1 | 2 | 3 | 4;
}

interface ConfirmationPayload {
  referenceCode: string;
  status: string;
  paymentCollected: boolean;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  rooms: number;
  roomCategoryName: string;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
  submittedAt: string;
}

const STEPS = [
  { num: 1 as const, label: "Dates & Party" },
  { num: 2 as const, label: "Room Category" },
  { num: 3 as const, label: "Guest Details" },
  { num: 4 as const, label: "Review & Request" },
];

export function ReservationModal({
  isOpen,
  onClose,
  draft,
  onChangeDraft,
  initialStep = 1,
}: ReservationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(initialStep);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationPayload | null>(
    null
  );
  const [copiedRef, setCopiedRef] = useState(false);

  const minDateIso = getTodayIso();
  const nights = calculateNights(draft.checkIn, draft.checkOut);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      setSubmitError(null);
      setFieldErrors({});
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialStep]);

  if (!isOpen) return null;

  const selectedRoomObj = ROOM_CATEGORIES.find(
    (r) => r.id === draft.roomCategoryId
  );
  const selectedRoomLabel =
    draft.roomCategoryId === "flexible"
      ? "Best Available Category"
      : selectedRoomObj?.name ?? "Standard Room";

  const validateGuestDetails = (): boolean => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = "Please enter the primary guest's full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!/^[+\d][\d\s()-]{6,19}$/.test(phone.trim())) {
      errs.phone = "Please enter a valid contact phone number.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    setSubmitError(null);
    if (step === 1) {
      if (nights < 1) {
        setSubmitError("Check-out must be at least 1 night after check-in.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      if (validateGuestDetails()) {
        setStep(4);
      }
    }
  };

  const handleSubmitRequest = async () => {
    setSubmitError(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkIn: draft.checkIn,
          checkOut: draft.checkOut,
          guests: draft.guests,
          rooms: draft.rooms,
          roomCategoryId: draft.roomCategoryId,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          specialRequests: specialRequests.trim(),
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setFieldErrors(payload.errors);
        }
        setSubmitError(
          payload.message || "Unable to submit your reservation request."
        );
        return;
      }

      setConfirmation(payload.reservation);
    } catch {
      setSubmitError(
        "Network error while sending your reservation request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setConfirmation(null);
    setStep(1);
    setFieldErrors({});
    setSubmitError(null);
    onClose();
  };

  const copyReference = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.referenceCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-gold/35 bg-ivory text-charcoal shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-cream bg-forest px-5 py-4 text-ivory sm:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              {HOTEL_INFO.name} • Direct Enquiry
            </p>
            <h2
              id="reservation-modal-title"
              className="mt-0.5 font-serif text-2xl font-medium sm:text-3xl"
            >
              {confirmation
                ? "Reservation Request Recorded"
                : "Submit a Reservation Request"}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close reservation dialog"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stepper Bar (hidden after confirmation) */}
        {!confirmation && (
          <div className="border-b border-cream bg-cream/60 px-5 py-3 sm:px-8">
            <div className="grid grid-cols-4 gap-2">
              {STEPS.map((s) => {
                const active = step === s.num;
                const done = step > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    disabled={s.num > step}
                    onClick={() => s.num < step && setStep(s.num)}
                    className={`flex items-center gap-2 rounded-sm px-2 py-1.5 text-left transition-colors ${
                      active
                        ? "bg-forest text-ivory"
                        : done
                        ? "bg-ivory text-forest hover:bg-ivory/80"
                        : "text-charcoal/45"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        active
                          ? "bg-gold text-charcoal"
                          : done
                          ? "bg-forest text-ivory"
                          : "border border-charcoal/25"
                      }`}
                    >
                      {done ? <Check className="h-3 w-3" /> : s.num}
                    </span>
                    <span className="hidden truncate text-[11px] font-semibold uppercase tracking-wider sm:inline">
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div data-lenis-prevent className="overflow-y-auto px-5 py-6 sm:px-8">
          {/* Honest Request-vs-Confirmed Banner */}
          {!confirmation && (
            <div className="mb-6 flex items-start gap-3 rounded-sm border border-gold/40 bg-cream/70 px-4 py-3 text-xs text-charcoal/85">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
              <p>
                <strong>Reservation Request Notice:</strong> We do not show
                synthetic live room counts or collect card payments online. Your
                request is stored securely and sent to{" "}
                <strong>{HOTEL_INFO.name}</strong> management to verify
                availability and confirm your tariff directly.
              </p>
            </div>
          )}

          {submitError && (
            <div className="mb-5 flex items-start gap-2.5 rounded-sm border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {/* CONFIRMATION SCREEN */}
          {confirmation ? (
            <div className="space-y-6">
              <div className="rounded-sm border border-forest/25 bg-forest/5 p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-gold">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <span className="mt-4 inline-block rounded-sm bg-gold/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                  Status: Request Received — Pending Confirmation
                </span>
                <h3 className="mt-3 font-serif text-3xl font-medium text-charcoal">
                  Thank You, {confirmation.fullName}
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm text-charcoal/75">
                  Your reservation request has been securely recorded and
                  dispatched to The Kaysons Hotel reservations desk. No payment
                  has been collected. Our team will verify room availability and
                  contact you via email or phone to confirm.
                </p>

                <div className="mt-5 inline-flex items-center gap-3 rounded-sm border border-gold/50 bg-ivory px-4 py-2.5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal/65">
                    Request Reference:
                  </span>
                  <span className="font-mono text-base font-bold text-forest">
                    {confirmation.referenceCode}
                  </span>
                  <button
                    type="button"
                    onClick={copyReference}
                    className="inline-flex items-center gap-1 rounded-sm bg-cream px-2 py-1 text-[11px] font-medium text-forest hover:bg-gold/30"
                  >
                    <Copy className="h-3 w-3" />
                    {copiedRef ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Recorded Summary */}
              <div className="grid gap-4 rounded-sm border border-cream bg-cream/40 p-5 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">
                    Stay Dates
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-forest">
                    {formatDisplayDate(confirmation.checkIn)} —{" "}
                    {formatDisplayDate(confirmation.checkOut)} (
                    {confirmation.nights}{" "}
                    {confirmation.nights === 1 ? "Night" : "Nights"})
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">
                    Accommodation Request
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-forest">
                    {confirmation.rooms}x {confirmation.roomCategoryName} ·{" "}
                    {confirmation.guests}{" "}
                    {confirmation.guests === 1 ? "Guest" : "Guests"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">
                    Guest Contact
                  </p>
                  <p className="mt-1 text-sm text-charcoal">
                    {confirmation.email} · {confirmation.phone}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">
                    Payment Status
                  </p>
                  <p className="mt-1 text-sm text-charcoal">
                    No payment collected online (Settled upon confirmation)
                  </p>
                </div>
                {confirmation.specialRequests && (
                  <div className="sm:col-span-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">
                      Special Requests
                    </p>
                    <p className="mt-1 text-sm text-charcoal/85">
                      {confirmation.specialRequests}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-sm bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-forest-light"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* STEP 1: DATES, GUESTS & ROOMS */}
              {step === 1 && (
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <InteractiveCalendar
                      checkIn={draft.checkIn}
                      checkOut={draft.checkOut}
                      minDateIso={minDateIso}
                      onSelectRange={(checkIn, checkOut) =>
                        onChangeDraft({ ...draft, checkIn, checkOut })
                      }
                    />
                  </div>
                  <div className="flex flex-col justify-between space-y-5 rounded-sm border border-cream bg-cream/40 p-5 md:col-span-5">
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                          Selected Stay
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-sm font-medium text-charcoal">
                          <Calendar className="h-4 w-4 text-gold-muted" />
                          <span>
                            {formatDisplayDate(draft.checkIn)} →{" "}
                            {formatDisplayDate(draft.checkOut)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-charcoal/70">
                          Duration:{" "}
                          <strong>
                            {nights > 0 ? `${nights} Night(s)` : "Invalid range"}
                          </strong>
                        </p>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                          Number of Guests
                        </label>
                        <div className="mt-2 flex items-center justify-between rounded-sm border border-cream bg-ivory px-3 py-2">
                          <span className="flex items-center gap-2 text-sm font-medium">
                            <Users className="h-4 w-4 text-gold-muted" />
                            {draft.guests} Guest(s)
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onChangeDraft({
                                  ...draft,
                                  guests: Math.max(1, draft.guests - 1),
                                })
                              }
                              className="h-7 w-7 rounded-sm border border-cream text-sm font-bold text-forest hover:bg-cream"
                            >
                              -
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onChangeDraft({
                                  ...draft,
                                  guests: Math.min(12, draft.guests + 1),
                                })
                              }
                              className="h-7 w-7 rounded-sm border border-cream text-sm font-bold text-forest hover:bg-cream"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75">
                          Number of Rooms
                        </label>
                        <div className="mt-2 flex items-center justify-between rounded-sm border border-cream bg-ivory px-3 py-2">
                          <span className="flex items-center gap-2 text-sm font-medium">
                            <BedDouble className="h-4 w-4 text-gold-muted" />
                            {draft.rooms} Room(s)
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onChangeDraft({
                                  ...draft,
                                  rooms: Math.max(1, draft.rooms - 1),
                                })
                              }
                              className="h-7 w-7 rounded-sm border border-cream text-sm font-bold text-forest hover:bg-cream"
                            >
                              -
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onChangeDraft({
                                  ...draft,
                                  rooms: Math.min(6, draft.rooms + 1),
                                })
                              }
                              className="h-7 w-7 rounded-sm border border-cream text-sm font-bold text-forest hover:bg-cream"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-[11px] leading-relaxed text-charcoal/65">
                      Standard Check-in: {HOTEL_INFO.hours.checkIn} · Check-out:{" "}
                      {HOTEL_INFO.hours.checkOut}
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 2: ROOM SELECTION */}
              {step === 2 && (
                <div className="space-y-4">
                  <p className="text-sm text-charcoal/80">
                    Choose your preferred verified room category for{" "}
                    <strong>
                      {nights} night(s), {draft.guests} guest(s), {draft.rooms}{" "}
                      room(s)
                    </strong>
                    :
                  </p>

                  <div className="grid gap-4">
                    {ROOM_CATEGORIES.map((room) => {
                      const selected = draft.roomCategoryId === room.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({ ...draft, roomCategoryId: room.id })
                          }
                          className={`grid overflow-hidden rounded-sm border text-left transition-all sm:grid-cols-12 ${
                            selected
                              ? "border-forest bg-forest/5 ring-1 ring-forest"
                              : "border-cream bg-ivory hover:border-gold"
                          }`}
                        >
                          <div className="sm:col-span-4">
                            <img
                              src={room.image}
                              alt={room.name}
                              className="h-40 w-full object-cover sm:h-full"
                            />
                          </div>
                          <div className="p-4 sm:col-span-8">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif text-2xl font-medium text-forest">
                                  {room.name}
                                </h3>
                                <p className="text-xs text-charcoal/65">
                                  {room.size} · {room.bedConfig} ·{" "}
                                  {room.occupancy}
                                </p>
                              </div>
                              <span
                                className={`rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                                  selected
                                    ? "bg-forest text-ivory"
                                    : "bg-cream text-charcoal/70"
                                }`}
                              >
                                {selected ? "Selected" : "Select"}
                              </span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                              {room.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {room.amenities.slice(0, 4).map((am) => (
                                <span
                                  key={am}
                                  className="rounded-sm bg-cream px-2 py-0.5 text-[10px] text-charcoal/80"
                                >
                                  {am}
                                </span>
                              ))}
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() =>
                        onChangeDraft({ ...draft, roomCategoryId: "flexible" })
                      }
                      className={`flex items-center justify-between rounded-sm border px-5 py-4 text-left transition-all ${
                        draft.roomCategoryId === "flexible"
                          ? "border-forest bg-forest/5 ring-1 ring-forest"
                          : "border-cream bg-ivory hover:border-gold"
                      }`}
                    >
                      <div>
                        <h3 className="font-serif text-xl font-medium text-forest">
                          Best Available Category (Flexible)
                        </h3>
                        <p className="mt-0.5 text-xs text-charcoal/70">
                          Let our front desk recommend the best available room
                          option for your dates.
                        </p>
                      </div>
                      <span
                        className={`rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                          draft.roomCategoryId === "flexible"
                            ? "bg-forest text-ivory"
                            : "bg-cream text-charcoal/70"
                        }`}
                      >
                        {draft.roomCategoryId === "flexible"
                          ? "Selected"
                          : "Select"}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: GUEST DETAILS */}
              {step === 3 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-fullname"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Primary guest full name"
                      className="mt-1.5 w-full rounded-sm border border-cream bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                    >
                      Email Address *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@example.com"
                      className="mt-1.5 w-full rounded-sm border border-cream bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-sm border border-cream bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-requests"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
                    >
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Flight arrival time, airport shuttle enquiry, early check-in request, or twin/king bed preference..."
                      className="mt-1.5 w-full rounded-sm border border-cream bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-forest"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: BOOKING SUMMARY & SUBMIT */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="rounded-sm border border-gold/35 bg-cream/40 p-5">
                    <h3 className="font-serif text-2xl font-medium text-forest">
                      Reservation Request Summary
                    </h3>
                    <div className="mt-4 grid gap-4 border-t border-cream pt-4 sm:grid-cols-2">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                          Check-In / Check-Out
                        </span>
                        <p className="mt-1 text-sm font-semibold text-charcoal">
                          {formatDisplayDate(draft.checkIn)} —{" "}
                          {formatDisplayDate(draft.checkOut)} ({nights}{" "}
                          {nights === 1 ? "Night" : "Nights"})
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                          Room & Guests
                        </span>
                        <p className="mt-1 text-sm font-semibold text-charcoal">
                          {draft.rooms}x {selectedRoomLabel} · {draft.guests}{" "}
                          Guest(s)
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                          Guest Name
                        </span>
                        <p className="mt-1 text-sm text-charcoal">{fullName}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                          Contact
                        </span>
                        <p className="mt-1 text-sm text-charcoal">
                          {email} · {phone}
                        </p>
                      </div>
                      {specialRequests.trim() && (
                        <div className="sm:col-span-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                            Special Requests
                          </span>
                          <p className="mt-1 text-sm text-charcoal/85">
                            {specialRequests}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-charcoal/70">
                    By submitting, your details are recorded as a{" "}
                    <strong>reservation request</strong> (not an instant paid
                    booking). The Kaysons Hotel management will review room
                    availability and reach out with tariff & confirmation
                    details.
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Actions */}
        {!confirmation && (
          <div className="flex items-center justify-between border-t border-cream bg-cream/40 px-5 py-4 sm:px-8">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-2 rounded-sm border border-forest/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-cream"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-all hover:bg-forest-light"
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5 text-gold" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitRequest}
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal shadow-md transition-all hover:bg-gold-light disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    Submit Reservation Request
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

