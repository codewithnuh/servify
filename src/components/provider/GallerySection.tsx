"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "./types";

interface GallerySectionProps {
  images: GalleryImage[];
}

export default function GallerySection({ images }: GallerySectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  if (images.length === 0) return null;

  return (
    <section className="scroll-mt-24" id="gallery">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">Gallery</h2>
        <p className="mt-1 text-sm text-muted">
          See examples of our work.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => {
                setLightboxIdx(i);
                setLightboxOpen(true);
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute right-6 top-6 text-white/70 transition-colors hover:text-white"
            aria-label="Close"
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative h-auto max-h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[lightboxIdx]?.src ?? ""}
              alt={images[lightboxIdx]?.alt ?? ""}
              width={1200}
              height={800}
              className="h-auto w-full rounded-2xl object-contain"
            />
            <div className="mt-4 flex justify-center gap-2">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setLightboxIdx(i)}
                  className={`relative h-14 w-20 overflow-hidden rounded-lg border-2 transition-all ${
                    i === lightboxIdx ? "border-accent" : "border-white/30"
                  }`}
                >
                  <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
