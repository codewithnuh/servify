"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import type { SearchFilters } from "./types";
import { categories, locations, experienceOptions, availabilityOptions } from "./data";

interface FilterSidebarProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  onReset: () => void;
  onApply: () => void;
  isMobile?: boolean;
  onClose?: () => void;
}

function CollapsibleSection({
  title,
  count,
  defaultOpen = true,
  children,
}: {
  title: string;
  count?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border/50 pb-4 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-2 text-xs font-semibold uppercase tracking-widest text-foreground"
      >
        <span>
          {title}
          {count !== undefined && (
            <span className="ml-1.5 text-xs font-normal text-muted">({count})</span>
          )}
        </span>
        <svg
          className={`h-3 w-3 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {open && <div className="mt-1 space-y-1.5">{children}</div>}
    </div>
  );
}

export default function FilterSidebar({
  filters,
  onChange,
  onReset,
  onApply,
  isMobile,
  onClose,
}: FilterSidebarProps) {
  const update = (patch: Partial<SearchFilters>) => {
    onChange({ ...filters, ...patch });
  };

  const activeCount = [
    filters.category,
    filters.location,
    filters.area,
    filters.rating > 0 && `Rating ${filters.rating}+`,
    filters.experience,
    filters.availability,
    filters.verifiedOnly && "Verified",
    filters.featuredOnly && "Featured",
    filters.emergencyService && "Emergency",
  ].filter(Boolean).length;

  return (
    <aside
      className={`flex h-full flex-col ${
        isMobile ? "" : "sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 pb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Filters</h3>
          <p className="text-xs text-muted">{activeCount} active</p>
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              onClick={onReset}
              className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
            >
              Reset All
            </button>
          )}
          {isMobile && onClose && (
            <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-default" aria-label="Close filters">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className={isMobile ? "flex-1 space-y-4 overflow-y-auto py-4" : "space-y-4 py-4"}>
        {/* Category */}
        <CollapsibleSection title="Category" defaultOpen={true}>
          <button
            onClick={() => update({ category: "" })}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
              filters.category === "" ? "font-medium text-accent" : "text-muted"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => update({ category: cat.value })}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                filters.category === cat.value ? "font-medium text-accent" : "text-muted"
              }`}
            >
              {cat.label}
              <span className="text-xs text-muted">{cat.count.toLocaleString()}</span>
            </button>
          ))}
        </CollapsibleSection>

        {/* Location */}
        <CollapsibleSection title="City" defaultOpen={true}>
          <button
            onClick={() => update({ location: "", area: "" })}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
              filters.location === "" ? "font-medium text-accent" : "text-muted"
            }`}
          >
            All Cities
          </button>
          {locations.map((loc) => (
            <button
              key={loc.city}
              onClick={() => update({ location: loc.city, area: "" })}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                filters.location === loc.city ? "font-medium text-accent" : "text-muted"
              }`}
            >
              {loc.city}
            </button>
          ))}
        </CollapsibleSection>

        {/* Area */}
        {filters.location && (
          <CollapsibleSection title="Area / Neighborhood" defaultOpen={true}>
            <button
              onClick={() => update({ area: "" })}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                filters.area === "" ? "font-medium text-accent" : "text-muted"
              }`}
            >
              All {filters.location}
            </button>
            {locations
              .find((l) => l.city === filters.location)
              ?.areas.map((area) => (
                <button
                  key={area}
                  onClick={() => update({ area })}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                    filters.area === area ? "font-medium text-accent" : "text-muted"
                  }`}
                >
                  {area}
                </button>
              ))}
          </CollapsibleSection>
        )}

        {/* Price Range */}
        <CollapsibleSection title="Price Range" defaultOpen={true}>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted">$</span>
                <input
                  type="number"
                  value={filters.priceMin}
                  onChange={(e) => update({ priceMin: Number(e.target.value) })}
                  placeholder="Min"
                  className="w-full rounded-lg border border-border bg-white py-2 pl-6 pr-2 text-xs text-foreground outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent/20"
                />
              </div>
              <span className="text-xs text-muted">to</span>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted">$</span>
                <input
                  type="number"
                  value={filters.priceMax}
                  onChange={(e) => update({ priceMax: Number(e.target.value) })}
                  placeholder="Max"
                  className="w-full rounded-lg border border-border bg-white py-2 pl-6 pr-2 text-xs text-foreground outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent/20"
                />
              </div>
            </div>
            {/* Visual range bar */}
            <div className="relative h-1.5 rounded-full bg-default">
              <div
                className="absolute h-full rounded-full bg-accent"
                style={{
                  left: `${(filters.priceMin / 500) * 100}%`,
                  right: `${100 - (filters.priceMax / 500) * 100}%`,
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted">
              <span>$0</span>
              <span>$500+</span>
            </div>
          </div>
        </CollapsibleSection>

        {/* Rating */}
        <CollapsibleSection title="Minimum Rating" defaultOpen={false}>
          {[4, 3, 2, 1].map((star) => (
            <button
              key={star}
              onClick={() => update({ rating: filters.rating === star ? 0 : star })}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent/10 ${
                filters.rating === star ? "font-medium text-accent" : "text-muted"
              }`}
            >
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${i < star ? "fill-yellow-400 text-yellow-400" : "fill-none text-muted"}`}
                    viewBox="0 0 20 20"
                    stroke="currentColor"
                    strokeWidth={i < star ? 0 : 1}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs">& up</span>
            </button>
          ))}
        </CollapsibleSection>

        {/* Experience */}
        <CollapsibleSection title="Experience" defaultOpen={false}>
          {experienceOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => update({ experience: filters.experience === opt.value ? "" : opt.value })}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                filters.experience === opt.value ? "font-medium text-accent" : "text-muted"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </CollapsibleSection>

        {/* Availability */}
        <CollapsibleSection title="Availability" defaultOpen={false}>
          {availabilityOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => update({ availability: filters.availability === opt.value ? "" : opt.value })}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                filters.availability === opt.value ? "font-medium text-accent" : "text-muted"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </CollapsibleSection>

        {/* Toggle Filters */}
        <CollapsibleSection title="Quick Filters" defaultOpen={true}>
          {[
            {
              key: "verifiedOnly" as const,
              label: "Verified Only",
              desc: "Background-checked professionals",
            },
            {
              key: "featuredOnly" as const,
              label: "Featured Pros",
              desc: "Top-rated & recommended",
            },
            {
              key: "emergencyService" as const,
              label: "Emergency Service",
              desc: "Available 24/7 for urgent needs",
            },
          ].map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent/5"
            >
              <div
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                  filters[item.key]
                    ? "border-accent bg-accent"
                    : "border-border bg-white"
                }`}
              >
                {filters[item.key] && (
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </div>
              <div>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={filters[item.key]}
                onChange={(e) => update({ [item.key]: e.target.checked })}
                className="sr-only"
              />
            </label>
          ))}
        </CollapsibleSection>
      </div>

      {/* Apply button */}
      <div className="border-t border-border/50 pt-4">
        <Button fullWidth onPress={onApply}>
          Apply Filters
        </Button>
      </div>
    </aside>
  );
}
