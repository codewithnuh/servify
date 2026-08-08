"use client";

import { useState } from "react";
import { useActionState } from "react";
import { Button } from "@heroui/react";
import { createReview, type CreateReviewState } from "@/app/actions/reviews";

const initialState: CreateReviewState = {};

export default function ReviewForm({
  providerId,
  initialName,
}: {
  providerId: string;
  /** Prefill the reviewer name when a signed-in user is reviewing. */
  initialName?: string;
}) {
  const [state, formAction, isPending] = useActionState(
    createReview,
    initialState,
  );
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const showError = (field: string) =>
    state.errors?.[field]?.[0] && (
      <p id={`review-${field}-error`} className="text-danger mt-1 text-xs">
        {state.errors[field]?.[0]}
      </p>
    );

  return (
    <div className="border-border/60 rounded-xl border p-4">
      <h3 className="text-foreground text-sm font-semibold">Write a review</h3>

      {state.message && !state.errors && (
        <p
          className="bg-success/10 text-success mt-3 rounded-lg px-3 py-2 text-xs font-medium"
          role="status"
        >
          {state.message}
        </p>
      )}

      <form action={formAction} className="mt-3 space-y-3">
        <input type="hidden" name="providerId" value={providerId} />

        {/* Star rating input */}
        <div>
          <span className="text-foreground mb-1.5 block text-xs font-medium">
            Your rating
          </span>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => {
              const star = i + 1;
              const filled = (hoverRating || rating) >= star;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="rounded p-0.5 transition-transform hover:scale-110 active:scale-95"
                  aria-label={`${star} star${star > 1 ? "s" : ""}`}
                  aria-pressed={rating === star}
                >
                  <svg
                    className={`h-6 w-6 transition-colors ${
                      filled
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted fill-none"
                    }`}
                    viewBox="0 0 20 20"
                    stroke="currentColor"
                    strokeWidth={filled ? 0 : 1}
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              );
            })}
            <span className="text-muted ms-1 text-xs">
              {rating ? `${rating}/5` : "Tap to rate"}
            </span>
          </div>
          <input type="hidden" name="rating" value={rating} />
          {showError("rating")}
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="review-name"
            className="text-foreground mb-1.5 block text-xs font-medium"
          >
            Your name
          </label>
          <input
            id="review-name"
            name="userName"
            type="text"
            placeholder="e.g. Ahmed Khan"
            defaultValue={initialName}
            aria-invalid={!!state.errors?.userName}
            aria-describedby={
              state.errors?.userName ? "review-userName-error" : undefined
            }
            className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
          />
          {showError("userName")}
        </div>

        {/* Comment */}
        <div>
          <label
            htmlFor="review-comment"
            className="text-foreground mb-1.5 block text-xs font-medium"
          >
            Your experience
          </label>
          <textarea
            id="review-comment"
            name="comment"
            rows={3}
            placeholder="What was the quality of the work like?"
            aria-invalid={!!state.errors?.comment}
            aria-describedby={
              state.errors?.comment ? "review-comment-error" : undefined
            }
            className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
          />
          {showError("comment")}
        </div>

        {state.message && !state.errors && (
          <p className="text-muted text-xs">{state.message}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="sm"
          isDisabled={rating === 0}
          isPending={isPending}
        >
          {isPending ? "Submitting..." : "Submit Review"}
        </Button>
      </form>
    </div>
  );
}
