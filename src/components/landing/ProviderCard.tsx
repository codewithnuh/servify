"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@heroui/react";

interface Provider {
  id: number;
  name: string;
  role: string;
  rating: number;
  reviews: number;
  price: string;
  image: string;
  category: string;
  location: string;
  verified: boolean;
  featured: boolean;
}

interface ProviderCardProps {
  provider: Provider;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const [favorited, setFavorited] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-white p-5 transition-all hover:-translate-y-1 hover:border-accent/20 hover:shadow-lg">
      {/* Favorite Button */}
      <button
        onClick={() => setFavorited(!favorited)}
        className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur-sm transition-transform hover:scale-110"
        aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      >
        <svg
          className={`h-4 w-4 transition-colors ${
            favorited
              ? "fill-red-500 text-red-500"
              : "fill-none text-muted hover:text-red-400"
          }`}
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
          />
        </svg>
      </button>

      {/* Image */}
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <Image
          src={provider.image}
          alt={provider.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {provider.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-0.5 text-xs font-medium text-white shadow-sm">
            Featured
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{provider.name}</h3>
            {provider.verified && (
              <svg
                className="h-4 w-4 shrink-0 text-accent"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
          <p className="text-sm text-muted">{provider.role}</p>
        </div>
        <span className="text-lg font-bold text-foreground">
          {provider.price}
        </span>
      </div>

      {/* Rating */}
      <div className="mt-3 flex items-center gap-1.5">
        <svg
          className="h-4 w-4 fill-yellow-400 text-yellow-400"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        <span className="text-sm font-medium text-foreground">
          {provider.rating}
        </span>
        <span className="text-xs text-muted">({provider.reviews} reviews)</span>
      </div>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
          {provider.category}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-default/60 px-2.5 py-0.5 text-xs text-muted">
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          {provider.location}
        </span>
      </div>

      {/* CTA */}
      <Button fullWidth className="mt-4" size="sm">
        Book Now
      </Button>
    </div>
  );
}
