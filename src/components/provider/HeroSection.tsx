"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProviderDetail } from "./types";

interface HeroSectionProps {
  provider: ProviderDetail;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-3.5 w-3.5 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "fill-none text-muted"}`}
          viewBox="0 0 20 20"
          stroke="currentColor"
          strokeWidth={i < Math.floor(rating) ? 0 : 1}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function HeroSection({ provider }: HeroSectionProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  return (
    <section className="relative">
      {/* Cover Image */}
      <div className="relative h-56 sm:h-72 lg:h-96">
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-default" />
        )}
        <Image
          src={provider.coverImage}
          alt={provider.businessName}
          fill
          className={`object-cover transition-opacity duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          sizes="100vw"
          priority
          onLoad={() => setImgLoaded(true)}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Gallery thumbs overlay */}
        <div className="absolute bottom-4 right-4 hidden gap-2 sm:flex">
          {provider.galleryImages.slice(0, 4).map((img, i) => (
            <button
              key={img.id}
              onClick={() => {
                setLightboxIdx(i);
                setLightboxOpen(true);
              }}
              className="relative h-16 w-20 overflow-hidden rounded-lg border-2 border-white/60 opacity-0 shadow-md transition-all duration-300 hover:scale-105 hover:border-white group-hover:opacity-100"
              style={{ opacity: 1 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Info card */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-10 rounded-2xl border border-border/60 bg-white p-5 shadow-sm sm:p-7 lg:-mt-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              {/* Badges row */}
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-white">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Featured
                </span>
                {provider.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-0.5 text-xs font-semibold text-accent">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified
                  </span>
                )}
                {provider.availability === "available" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-0.5 text-xs font-semibold text-green-700">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-green-500" />
                    Available Now
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                {provider.businessName}
              </h1>
              <p className="mt-1 text-sm text-muted sm:text-base">
                {provider.category} &middot; {provider.subCategory}
              </p>

              {/* Stats row */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="flex items-center gap-2">
                  <StarRating rating={provider.rating} />
                  <span className="text-sm font-semibold text-foreground">
                    {provider.rating}
                  </span>
                  <span className="text-sm text-muted">
                    ({provider.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {provider.yearsExperience} years experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  {provider.completedJobs.toLocaleString()} jobs completed
                </span>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  Resp. {provider.responseTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zm-7.518-.267A8.25 8.25 0 1120.25 10.5M8.288 14.212A5.25 5.25 0 1117.25 10.5" />
                  </svg>
                  {provider.responseRate}% response rate
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="shrink-0 text-left lg:text-right">
              <div className="text-3xl font-bold text-foreground">
                {provider.priceLabel}
              </div>
              <div className="text-xs text-muted">
                {provider.pricingType === "hourly"
                  ? "per hour"
                  : provider.pricingType === "fixed"
                    ? "fixed price"
                    : "free quote"}
              </div>
              {provider.warranty && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {provider.warranty}
                </div>
              )}
            </div>
          </div>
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
              src={provider.galleryImages[lightboxIdx]?.src ?? provider.coverImage}
              alt={provider.galleryImages[lightboxIdx]?.alt ?? provider.businessName}
              width={1200}
              height={800}
              className="h-auto w-full rounded-2xl object-contain"
            />
            <div className="mt-4 flex justify-center gap-2">
              {provider.galleryImages.map((img, i) => (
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
