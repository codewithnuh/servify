"use client";

import { useState } from "react";
import { timeAgo } from "@/lib/format";
import type { ProviderDetail } from "./types";
import ReviewForm from "./ReviewForm";
import StarRating from "@/components/ui/StarRating";

export default function ReviewsSection({ provider }: { provider: ProviderDetail }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="scroll-mt-24" id="reviews">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Ratings & Reviews</h2>
            <p className="mt-0.5 text-sm text-muted">
              {provider.reviewCount.toLocaleString()} reviews ·{" "}
              {provider.rating.toFixed(1)} average
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Write a Review
            </button>
          )}
        </div>

        {/* Summary */}
        <div className="mt-5 flex items-center gap-4 rounded-xl bg-accent/[0.04] p-4">
          <span className="text-4xl font-bold tabular-nums text-foreground">
            {provider.rating.toFixed(1)}
          </span>
          <div>
            <StarRating rating={provider.rating} />
            <p className="mt-1 text-xs text-muted">
              Based on {provider.reviewCount.toLocaleString()} reviews
            </p>
          </div>
        </div>

        {showForm && (
          <div className="mt-4">
            <ReviewForm providerId={provider.id} />
          </div>
        )}

        {/* Review list */}
        <div className="mt-6 space-y-5">
          {provider.reviews.length === 0 ? (
            <p className="text-sm text-muted">
              No reviews yet. Be the first to review {provider.businessName}.
            </p>
          ) : (
            provider.reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-xl border border-border/50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Avatar with initials */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                      {(review.userName ?? "?")[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {review.userName}
                      </p>
                      <p className="text-xs text-muted">{timeAgo(review.createdAt)}</p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                </div>
                {review.comment && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {review.comment}
                  </p>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
