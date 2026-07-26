"use client";

import { useEffect } from "react";
import FilterSidebar from "./FilterSidebar";
import type { SearchFilters } from "./types";

interface MobileFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  onReset: () => void;
  onApply: () => void;
}

export default function MobileFilterDrawer({
  open,
  onClose,
  filters,
  onChange,
  onReset,
  onApply,
}: MobileFilterDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute bottom-0 left-0 right-0 flex max-h-[85vh] flex-col rounded-t-3xl bg-white shadow-2xl">
        <div className="shrink-0 px-5 pt-4">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border" />
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-6">
          <FilterSidebar
            filters={filters}
            onChange={onChange}
            onReset={onReset}
            onApply={() => {
              onApply();
              onClose();
            }}
            isMobile
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}
