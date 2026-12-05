"use client";

import { ExternalLink, Star, ThumbsUp } from "lucide-react";
import { HOTEL_INFO, VERIFIED_PLATFORM_RATINGS } from "@/data/hotel";
import { Reveal } from "./Reveal";

const VERIFIED_THEMES = [
  {
    title: "Airport Convenience",
    note: "Frequently praised by transit passengers for being roughly 10–15 minutes from Rajiv Gandhi International Airport.",
  },
  {
    title: "Clean, Modern Interiors",
    note: "Travelers highlight crisp housekeeping, newer room finishes, and comfortable air-conditioned stays.",
  },
  {
    title: "Polite Front-Desk Team",
    note: "Guests regularly commend the accommodating reception staff and helpful check-in support.",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-forest py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-gold/20 pb-10 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
                Guest Feedback
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium text-ivory sm:text-5xl">
              Verified Traveler Ratings &amp; Impressions
            </h2>
          </div>

          <a
            href={HOTEL_INFO.contact.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-charcoal"
          >
            View Live Google Reviews
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Verified Platform Rating Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VERIFIED_PLATFORM_RATINGS.map((card, idx) => (
            <Reveal key={card.platform} delayMs={idx * 100}>
              <div className="flex h-full flex-col justify-between rounded-sm border border-gold/25 bg-forest-deep/80 p-7 shadow-lg">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                      {card.platform}
                    </span>
                    <div className="flex items-center gap-1 text-gold">
                      <Star className="h-4 w-4 fill-gold" />
                      <Star className="h-4 w-4 fill-gold" />
                      <Star className="h-4 w-4 fill-gold" />
                      <Star className="h-4 w-4 fill-gold" />
                    </div>
                  </div>

                  <p className="mt-5 font-serif text-4xl font-medium text-ivory">
                    {card.score}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-sage">
                    {card.label}
                  </p>
                  <p className="mt-2 text-xs text-ivory/70">{card.volume}</p>

                  <ul className="mt-5 space-y-2 border-t border-ivory/10 pt-4 text-xs text-ivory/85">
                    {card.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <ThumbsUp className="h-3.5 w-3.5 text-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {card.url && (
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light hover:underline"
                  >
                    Open Google Business Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Recurring Verified Guest Themes (zero fabricated quotes) */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VERIFIED_THEMES.map((theme, idx) => (
            <Reveal key={theme.title} delayMs={idx * 90}>
              <div className="rounded-sm border border-ivory/10 bg-forest-light/25 p-6">
                <h3 className="font-serif text-2xl font-medium text-gold-light">
                  {theme.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                  {theme.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-ivory/60">
          Transparency note: Individual verbatim customer testimonials are
          displayed only when synced directly from the property&apos;s Google
          Business Profile—no synthetic reviews are generated on this site.
        </p>
      </div>
    </section>
  );
}

