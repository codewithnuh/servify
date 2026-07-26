"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import type { Service } from "./types";

interface BookingCardProps {
  businessName: string;
  priceLabel: string;
  rating: number;
  reviewCount: number;
  services: Service[];
  selectedService: Service | null;
  onServiceChange: (s: Service) => void;
  onBookNow: (data: {
    service: Service;
    date: string;
    time: string;
    address: string;
    notes: string;
  }) => void;
}

export default function BookingCard({
  businessName,
  priceLabel,
  rating,
  reviewCount,
  services,
  selectedService,
  onServiceChange,
  onBookNow,
}: BookingCardProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const handleBook = () => {
    if (!selectedService || !date || !time || !address) return;
    onBookNow({ service: selectedService, date, time, address, notes });
  };

  const isValid = selectedService && date && time && address;

  return (
    <div className="rounded-2xl border border-border/60 bg-white shadow-sm">
      <div className="p-5 sm:p-6">
        <h3 className="text-base font-semibold text-foreground">
          Book {businessName}
        </h3>

        {/* Summary */}
        <div className="mt-4 flex items-center justify-between border-b border-border/50 pb-4">
          <div>
            <span className="text-sm text-muted">Starting from</span>
            <p className="text-2xl font-bold text-foreground">{priceLabel}</p>
          </div>
          <div className="text-right text-xs text-muted">
            <div className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {rating}
            </div>
            <span>({reviewCount.toLocaleString()} reviews)</span>
          </div>
        </div>

        {/* Service selection */}
        <div className="mt-4">
          <label className="text-xs font-medium text-foreground">
            Select Service
          </label>
          <div className="mt-1.5 space-y-1.5">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => onServiceChange(s)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition-all ${
                  selectedService?.id === s.id
                    ? "border-accent bg-accent/[0.04] ring-1 ring-accent/20"
                    : "border-border hover:border-accent/30"
                }`}
              >
                <span className="font-medium text-foreground">{s.name}</span>
                <span className="text-muted">
                  {s.priceType === "fixed" ? `$${s.price}` : `$${s.price}/hr`}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div className="mt-4">
          <label className="text-xs font-medium text-foreground">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        {/* Time */}
        <div className="mt-3">
          <label className="text-xs font-medium text-foreground">Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        {/* Address */}
        <div className="mt-3">
          <label className="text-xs font-medium text-foreground">
            Service Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street, city, zip code"
            className="mt-1.5 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        {/* Notes */}
        <div className="mt-3">
          <label className="text-xs font-medium text-foreground">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special instructions, access info, etc."
            rows={2}
            className="mt-1.5 w-full resize-none rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        {/* Estimated total */}
        {selectedService && (
          <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-4 text-sm">
            <span className="text-muted">Estimated total</span>
            <span className="font-bold text-foreground">
              {selectedService.priceType === "fixed"
                ? `$${selectedService.price}`
                : selectedService.priceType === "starting_at"
                  ? `From $${selectedService.price}`
                  : `$${selectedService.price}/hr`}
            </span>
          </div>
        )}

        {/* CTA */}
        <Button
          fullWidth
          size="lg"
          className="mt-5"
          isDisabled={!isValid}
          onPress={handleBook}
        >
          {isValid ? "Confirm Booking" : "Select service & date to continue"}
        </Button>

        {/* Trust */}
        <div className="mt-3 flex items-center justify-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            Secure payment
          </span>
          <span className="inline-flex items-center gap-1">
            <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
            </svg>
            Free cancellation
          </span>
        </div>
      </div>
    </div>
  );
}
