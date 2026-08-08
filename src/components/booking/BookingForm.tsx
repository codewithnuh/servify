"use client";

import { useActionState, useState } from "react";
import { Button } from "@heroui/react";
import { createBooking, type CreateBookingState } from "@/app/actions/bookings";

const initialState: CreateBookingState = {};

interface BookingFormProps {
  providerId: string;
  price: number;
  serviceNames: string[];
  /** Prefill the customer name when a signed-in user is booking. */
  initialName?: string;
}

// Computed once at module load; min datetime for the booking picker
const MIN_DATE_TIME = new Date(Date.now() + 60 * 60 * 1000)
  .toISOString()
  .slice(0, 16);

export default function BookingForm({
  providerId,
  price,
  serviceNames,
  initialName,
}: BookingFormProps) {
  const [state, formAction, isPending] = useActionState(
    createBooking,
    initialState,
  );
  const [service, setService] = useState(serviceNames[0] ?? "General Service");

  const showError = (field: string) =>
    state.errors?.[field]?.[0] && (
      <p id={`book-${field}-error`} className="text-danger mt-1 text-xs">
        {state.errors[field]?.[0]}
      </p>
    );

  return (
    <form action={formAction} className="space-y-4">
      {state.message && (
        <p
          className="bg-danger/10 text-danger rounded-lg px-3 py-2 text-xs font-medium"
          role="alert"
        >
          {state.message}
        </p>
      )}

      <input type="hidden" name="providerId" value={providerId} />
      <input type="hidden" name="price" value={price} />

      {/* Service */}
      <div>
        <label
          htmlFor="serviceName"
          className="text-foreground mb-1.5 block text-xs font-medium"
        >
          Service
        </label>
        <select
          id="serviceName"
          name="serviceName"
          value={service}
          onChange={(e) => setService(e.target.value)}
          aria-invalid={!!state.errors?.serviceName}
          aria-describedby={
            state.errors?.serviceName ? "book-serviceName-error" : undefined
          }
          className="border-border text-foreground focus:border-accent focus:ring-accent/20 w-full cursor-pointer rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
        >
          {serviceNames.length > 0 ? (
            serviceNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))
          ) : (
            <option value="General Service">General Service</option>
          )}
        </select>
        {showError("serviceName")}
      </div>

      {/* Name */}
      <div>
        <label
          htmlFor="userName"
          className="text-foreground mb-1.5 block text-xs font-medium"
        >
          Your name
        </label>
        <input
          id="userName"
          name="userName"
          type="text"
          placeholder="e.g. Ahmed Khan"
          autoComplete="name"
          defaultValue={initialName}
          aria-invalid={!!state.errors?.userName}
          aria-describedby={
            state.errors?.userName ? "book-userName-error" : undefined
          }
          className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
        />
        {showError("userName")}
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="userPhone"
          className="text-foreground mb-1.5 block text-xs font-medium"
        >
          Phone number
        </label>
        <input
          id="userPhone"
          name="userPhone"
          type="tel"
          placeholder="e.g. 0300 1234567"
          autoComplete="tel"
          inputMode="tel"
          aria-invalid={!!state.errors?.userPhone}
          aria-describedby={
            state.errors?.userPhone ? "book-userPhone-error" : undefined
          }
          className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
        />
        {showError("userPhone")}
      </div>

      {/* Date & time */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="scheduledAt"
            className="text-foreground mb-1.5 block text-xs font-medium"
          >
            Date & time
          </label>
          <input
            id="scheduledAt"
            name="scheduledAt"
            type="datetime-local"
            min={MIN_DATE_TIME}
            aria-invalid={!!state.errors?.scheduledAt}
            aria-describedby={
              state.errors?.scheduledAt ? "book-scheduledAt-error" : undefined
            }
            className="border-border text-foreground focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
          />
          {showError("scheduledAt")}
        </div>
      </div>

      {/* Address */}
      <div>
        <label
          htmlFor="address"
          className="text-foreground mb-1.5 block text-xs font-medium"
        >
          Service address
        </label>
        <input
          id="address"
          name="address"
          type="text"
          placeholder="House, street, area"
          autoComplete="street-address"
          aria-invalid={!!state.errors?.address}
          aria-describedby={
            state.errors?.address ? "book-address-error" : undefined
          }
          className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
        />
        {showError("address")}
      </div>

      {/* Notes */}
      <div>
        <label
          htmlFor="notes"
          className="text-foreground mb-1.5 block text-xs font-medium"
        >
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Special instructions, access info, etc."
          className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
        />
      </div>

      <Button
        type="submit"
        fullWidth
        size="lg"
        isPending={isPending}
        className="mt-2"
      >
        {isPending ? "Submitting..." : "Confirm Booking Request"}
      </Button>

      <p className="text-muted text-center text-xs">
        No advance payment required. The professional will contact you to
        confirm.
      </p>
    </form>
  );
}
