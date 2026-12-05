"use client";

import { useEffect, useRef, useState } from "react";

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  variant?: "light" | "dark";
  priority?: boolean;
  onReady?: () => void;
}

export function SkeletonImage({
  src,
  alt,
  className = "",
  wrapperClassName = "relative h-full w-full",
  variant = "light",
  priority = false,
  onReady,
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      onReady?.();
    } else {
      setLoaded(false);
    }
  }, [src, onReady]);

  return (
    <div className={wrapperClassName}>
      {/* Skeleton Shimmer Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          variant === "dark" ? "skeleton-shimmer-dark" : "skeleton-shimmer"
        } ${loaded ? "opacity-0" : "opacity-100"}`}
      />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => {
          setLoaded(true);
          onReady?.();
        }}
        onError={() => {
          setLoaded(true);
          onReady?.();
        }}
        className={`${className} transition-opacity duration-500 ease-editorial ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
