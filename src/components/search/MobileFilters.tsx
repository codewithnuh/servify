"use client";

import { useState } from "react";
import MobileFilterDrawer from "./MobileFilterDrawer";
import type { SearchParams } from "./types";
import type { CategoryWithCounts } from "@/app/actions/categories";
import type { CityWithAreas } from "@/app/actions/locations";

export default function MobileFilters({
  current,
  categories,
  cities,
  count,
}: {
  current: SearchParams;
  categories: CategoryWithCounts[];
  cities: CityWithAreas[];
  count: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-9 items-center gap-1.5 rounded-xl border border-border bg-white px-3 text-xs font-medium text-foreground shadow-sm transition-all hover:border-accent/30 lg:hidden"
        aria-label="Open filters"
      >
        <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
        </svg>
        Filters
        {count > 0 && (
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
            {count}
          </span>
        )}
      </button>

      <MobileFilterDrawer
        open={open}
        onClose={() => setOpen(false)}
        current={current}
        categories={categories}
        cities={cities}
      />
    </>
  );
}
