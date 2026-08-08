"use client";

import { useState } from "react";
import { timeAgo } from "@/lib/format";
import type { ProviderDetail } from "./types";
import ReviewForm from "./ReviewForm";
import StarRating from "@/components/ui/StarRating";

export default function ReviewsSection({
  provider,
  initialName,
}: {
  provider: ProviderDetail;
  /** Prefill the reviewer name when a signed-in user is reviewing. */
  initialName?: string;
}) {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="scroll-mt-24" id="reviews">
      <div className="border-border/60 rounded-2xl border bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-foreground text-lg font-semibold">
              Ratings & Reviews
            </h2>
            <p className="text-muted mt-0.5 text-sm">
              {provider.reviewCount.toLocaleString()} reviews ·{" "}
              {provider.rating.toFixed(1)} average
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-accent inline-flex items-center rounded-xl px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Write a Review
            </button>
          )}
        </div>

        {/* Summary */}
        <div className="bg-accent/[0.04] mt-5 flex items-center gap-4 rounded-xl p-4">
          <span className="text-foreground text-4xl font-bold tabular-nums">
            {provider.rating.toFixed(1)}
          </span>
          <div>
            <StarRating rating={provider.rating} />
            <p className="text-muted mt-1 text-xs">
              Based on {provider.reviewCount.toLocaleString()} reviews
            </p>
          </div>
        </div>

        {showForm && (
          <div className="mt-4">
            <ReviewForm providerId={provider.id} initialName={initialName} />
          </div>
        )}

        {/* Review list */}
        <div className="mt-6 space-y-5">
          {provider.reviews.length === 0 ? (
            <p className="text-muted text-sm">
              No reviews yet. Be the first to review {provider.businessName}.
            </p>
          ) : (
            provider.reviews.map((review) => (
              <article
                key={review.id}
                className="border-border/50 rounded-xl border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Avatar with initials */}
                    <div className="bg-accent/10 text-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                      {(review.userName ?? "?")[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-foreground text-sm font-semibold">
                        {review.userName}
                      </p>
                      <p className="text-muted text-xs">
                        {timeAgo(review.createdAt)}
                      </p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                </div>
                {review.comment && (
                  <p className="text-muted mt-3 text-sm leading-relaxed">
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
