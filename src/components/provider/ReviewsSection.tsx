"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@heroui/react";
import type { Review } from "./types";

interface ReviewsSectionProps {
  reviews: Review[];
  overallRating: number;
  reviewCount: number;
}

const RATING_BREAKDOWN = [
  { stars: 5, percentage: 65 },
  { stars: 4, percentage: 20 },
  { stars: 3, percentage: 10 },
  { stars: 2, percentage: 3 },
  { stars: 1, percentage: 2 },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Most Recent" },
  { value: "highest", label: "Highest Rated" },
  { value: "lowest", label: "Lowest Rated" },
];

export default function ReviewsSection({
  reviews,
  overallRating,
  reviewCount,
}: ReviewsSectionProps) {
  const [sortBy, setSortBy] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const sorted = [...reviews]
    .filter((r) => (filterRating ? r.rating === filterRating : true))
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "highest":
          return b.rating - a.rating;
        case "lowest":
          return a.rating - b.rating;
        default:
          return 0;
      }
    });

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? "Most Recent";

  return (
    <section className="scroll-mt-24" id="reviews">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">
          Ratings & Reviews
        </h2>

        {/* Summary */}
        <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          <div className="flex shrink-0 flex-col items-center text-center">
            <span className="text-5xl font-bold text-foreground">
              {overallRating}
            </span>
            <div className="mt-1 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(overallRating) ? "fill-yellow-400 text-yellow-400" : "fill-none text-muted"}`}
                  viewBox="0 0 20 20"
                  stroke="currentColor"
                  strokeWidth={i < Math.floor(overallRating) ? 0 : 1}
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mt-1 text-xs text-muted">{reviewCount.toLocaleString()} reviews</p>
          </div>

          {/* Breakdown bars */}
          <div className="flex-1 space-y-1.5">
            {RATING_BREAKDOWN.map((row) => (
              <button
                key={row.stars}
                onClick={() => setFilterRating(filterRating === row.stars ? null : row.stars)}
                className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-xs transition-colors hover:bg-accent/5 ${
                  filterRating === row.stars ? "bg-accent/10" : ""
                }`}
              >
                <span className="w-6 text-right text-muted">{row.stars}</span>
                <svg className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <div className="flex-1">
                  <div className="h-2 rounded-full bg-default">
                    <div
                      className="h-full rounded-full bg-yellow-400 transition-all"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                </div>
                <span className="w-8 text-right text-muted">{row.percentage}%</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort & Write Review */}
        <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/30"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
              </svg>
              {activeSortLabel}
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                <div className="absolute left-0 top-full z-20 mt-1 w-40 rounded-xl border border-border bg-white p-1.5 shadow-xl">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setSortBy(opt.value);
                        setSortOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors hover:bg-accent/10 ${
                        sortBy === opt.value ? "font-medium text-accent" : "text-muted"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <Button size="sm" variant="primary">
            Write a Review
          </Button>
        </div>

        {/* Filter chip */}
        {filterRating && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-muted">Filtered by:</span>
            <button
              onClick={() => setFilterRating(null)}
              className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
            >
              {filterRating} stars
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Review cards */}
        <div className="mt-5 space-y-5">
          {sorted.map((review) => (
            <div
              key={review.id}
              className="rounded-xl border border-border/50 p-4 transition-colors hover:border-border"
            >
              <div className="flex items-start gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={review.userImage}
                    alt={review.userName}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {review.userName}
                      </span>
                      {review.verified && (
                        <svg
                          className="h-3.5 w-3.5 text-accent"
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
                    <span className="text-xs text-muted">{review.date}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          className={`h-3 w-3 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "fill-none text-muted"}`}
                          viewBox="0 0 20 20"
                          stroke="currentColor"
                          strokeWidth={i < review.rating ? 0 : 1}
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-muted">
                      {review.serviceUsed}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {review.comment}
                  </p>

                  {/* Reply */}
                  {review.reply && (
                    <div className="mt-3 rounded-lg bg-accent/[0.04] p-3">
                      <span className="text-xs font-semibold text-foreground">
                        Provider response
                      </span>
                      <p className="mt-1 text-xs text-muted">{review.reply}</p>
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-3 text-xs text-muted">
                    <button className="inline-flex items-center gap-1 transition-colors hover:text-accent">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
                      </svg>
                      Helpful ({review.helpful})
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show all */}
        {reviews.length > 3 && (
          <div className="mt-5 text-center">
            <Button variant="ghost" size="sm">
              Show All {reviews.length} Reviews
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
