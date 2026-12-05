"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/hotel";
import { Reveal } from "./Reveal";
import { SkeletonImage } from "./SkeletonImage";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Exterior",
  "Rooms",
  "Interiors",
  "Dining",
  "Surroundings",
];

export function GallerySection() {
  const [filter, setFilter] =
    useState<"All" | GalleryItem["category"]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-forest">
                Visual Tour
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              Spaces &amp; Atmosphere
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-sm px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                  filter === cat
                    ? "bg-forest text-ivory shadow-sm"
                    : "border border-cream bg-white text-charcoal/75 hover:border-gold hover:text-forest"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Editorial Masonry Grid */}
        <div className="mt-12 grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => {
            const spanClass =
              filter === "All" && item.span === "wide"
                ? "sm:col-span-2"
                : filter === "All" && item.span === "tall"
                ? "sm:row-span-2"
                : "";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-sm bg-cream text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${spanClass}`}
              >
                <SkeletonImage
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-sm bg-charcoal/60 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    {item.category}
                  </span>
                  <p className="mt-1 font-serif text-xl font-medium leading-tight">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory hover:border-gold hover:text-gold"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex(
                (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
              )
            }
            aria-label="Previous image"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory hover:border-gold hover:text-gold sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="max-w-5xl text-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[75vh] w-auto rounded-sm object-contain shadow-2xl"
            />
            <div className="mt-4 text-ivory">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                {activePhoto.category} · {lightboxIndex + 1} /{" "}
                {filteredItems.length}
              </span>
              <h3 className="mt-1 font-serif text-2xl">{activePhoto.title}</h3>
              <p className="mt-1 text-sm text-ivory/75">{activePhoto.caption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
            }
            aria-label="Next image"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory hover:border-gold hover:text-gold sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}

