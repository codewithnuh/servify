"use client";

import { useState } from "react";
import type { ProviderDetail } from "./types";
import ProviderImage from "@/components/ui/ProviderImage";

export default function GallerySection({ provider }: { provider: ProviderDetail }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const images = provider.galleryImages.length > 0 ? provider.galleryImages : null;

  if (!images) return null;

  const close = () => setOpen(false);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <section className="scroll-mt-24" id="gallery">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">Gallery</h2>
        <p className="mt-1 text-sm text-muted">A look at recent work.</p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {images.slice(0, 6).map((img, i) => (
            <button
              key={img.id}
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={`Open image ${i + 1}`}
            >
              <ProviderImage
                src={img.url}
                alt={`${provider.businessName} work photo ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            onClick={close}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close viewer"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Previous image"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Next image"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div
            className="relative h-auto max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
              <ProviderImage
                src={images[index]?.url}
                alt={`${provider.businessName} work photo ${index + 1}`}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/70">
              {index + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
