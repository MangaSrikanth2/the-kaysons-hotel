"use client";

import { useState } from "react";
import { Loader2, Search, X, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatDisplayDate } from "./BookingBar";

interface RequestLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LookupResult {
  referenceCode: string;
  status: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  rooms: number;
  roomCategoryName: string;
  fullName: string;
  submittedAt: string;
}

export function RequestLookupModal({
  isOpen,
  onClose,
}: RequestLookupModalProps) {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LookupResult | null>(null);

  if (!isOpen) return null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!reference.trim() || !email.trim()) {
      setError("Please enter both your reference code and email address.");
      return;
    }

    setLoading(true);
    try {
      const qs = new URLSearchParams({
        reference: reference.trim(),
        email: email.trim(),
      });
      const res = await fetch(`/api/reservations?${qs.toString()}`);
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.message || "Reservation request not found.");
        return;
      }
      setResult(payload.reservation);
    } catch {
      setError("Could not reach the reservation service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lookup-modal-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-sm border border-gold/35 bg-ivory text-charcoal shadow-2xl">
        <div className="flex items-center justify-between border-b border-cream bg-forest px-6 py-4 text-ivory">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Guest Services
            </p>
            <h2 id="lookup-modal-title" className="font-serif text-2xl">
              Track Reservation Request
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close request lookup"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-ivory/25 text-ivory hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleLookup} className="space-y-4 p-6">
          <div>
            <label
              htmlFor="lookup-ref"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              Reference Code
            </label>
            <input
              id="lookup-ref"
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g. KYS-20261205-A1B2"
              className="mt-1.5 w-full rounded-sm border border-cream bg-white px-4 py-2.5 text-sm outline-none focus:border-forest"
            />
          </div>

          <div>
            <label
              htmlFor="lookup-email"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              Email Address
            </label>
            <input
              id="lookup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="guest@example.com"
              className="mt-1.5 w-full rounded-sm border border-cream bg-white px-4 py-2.5 text-sm outline-none focus:border-forest"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-sm border border-red-700/30 bg-red-50 px-3.5 py-2.5 text-xs text-red-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div
              aria-hidden="true"
              className="space-y-2.5 rounded-sm border border-cream bg-cream/40 p-4"
            >
              <div className="skeleton-shimmer h-4 w-44 rounded-sm" />
              <div className="skeleton-shimmer h-3 w-3/4 rounded-sm" />
              <div className="skeleton-shimmer h-3 w-2/3 rounded-sm" />
            </div>
          )}

          {result && (
            <div className="rounded-sm border border-forest/25 bg-forest/5 p-4 text-sm">
              <div className="flex items-center gap-2 font-semibold text-forest">
                <CheckCircle2 className="h-4 w-4 text-gold-muted" />
                <span>Status: {result.status.replace("_", " ")}</span>
              </div>
              <p className="mt-2 text-xs text-charcoal/80">
                Guest: <strong>{result.fullName}</strong>
              </p>
              <p className="mt-1 text-xs text-charcoal/80">
                Stay: {formatDisplayDate(result.checkIn)} —{" "}
                {formatDisplayDate(result.checkOut)} ({result.nights} night(s))
              </p>
              <p className="mt-1 text-xs text-charcoal/80">
                Category: {result.rooms}x {result.roomCategoryName} ·{" "}
                {result.guests} guest(s)
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ivory hover:bg-forest-light disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              <>
                <Search className="h-4 w-4 text-gold" />
                Look Up Request
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

