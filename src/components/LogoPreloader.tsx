"use client";

import { useEffect, useRef, useState } from "react";

interface LogoPreloaderProps {
  heroReady: boolean;
  onComplete: () => void;
}

export function LogoPreloader({ heroReady, onComplete }: LogoPreloaderProps) {
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const [minElapsed, setMinElapsed] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (logoImgRef.current?.complete && logoImgRef.current.naturalWidth > 0) {
      setLogoLoaded(true);
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setMinElapsed(true);
      setExiting(true);
      onComplete();
      return;
    }

    const minTimer = window.setTimeout(() => setMinElapsed(true), 1050);
    // Safety fallback so slow assets never trap the splash screen
    const maxTimer = window.setTimeout(() => {
      setExiting(true);
      window.setTimeout(onComplete, 550);
    }, 2400);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    if (minElapsed && heroReady && logoLoaded && !exiting) {
      setExiting(true);
      const doneTimer = window.setTimeout(onComplete, 580);
      return () => window.clearTimeout(doneTimer);
    }
  }, [minElapsed, heroReady, logoLoaded, exiting, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading The Kaysons Hotel"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-forest-deep px-6 text-ivory transition-all duration-700 ease-editorial ${
        exiting
          ? "pointer-events-none -translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Subtle architectural radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at center, rgba(198,166,107,0.14) 0%, rgba(17,43,36,0) 60%)",
        }}
      />

      <div className="relative flex flex-col items-center">
        {/* Official Circular Emblem with Animated Champagne Gold Halo Ring */}
        <div className="animate-logo-enter relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          <svg
            viewBox="0 0 132 132"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="66"
              cy="66"
              r="60"
              stroke="rgba(198,166,107,0.22)"
              strokeWidth="1.2"
            />
            <circle
              cx="66"
              cy="66"
              r="60"
              stroke="#C6A66B"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="animate-logo-ring"
            />
          </svg>

          <div className="h-28 w-28 overflow-hidden rounded-full ring-1 ring-gold/40 shadow-2xl sm:h-36 sm:w-36">
            <img
              ref={logoImgRef}
              src="/images/kaysons-logo.png"
              alt="Kaysons Premium Boutique Hotel"
              onLoad={() => setLogoLoaded(true)}
              onError={() => setLogoLoaded(true)}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Brand Location Caption */}
        <div className="mt-7 text-center">
          <p className="font-serif text-xl tracking-[0.22em] text-ivory sm:text-2xl">
            THE KAYSONS HOTEL
          </p>
          <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
            Shamshabad • Hyderabad
          </p>
        </div>

        {/* Hairline Champagne Progress Indicator */}
        <div className="mt-6 h-[1.5px] w-44 overflow-hidden rounded-full bg-ivory/15">
          <div className="animate-preloader-bar h-full w-full bg-gradient-to-r from-gold-muted via-gold to-gold-light" />
        </div>
      </div>
    </div>
  );
}
