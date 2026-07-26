"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { categories, locations } from "./data";

interface SearchHeaderProps {
  query: string;
  onQueryChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (c: string) => void;
  selectedLocation: string;
  onLocationChange: (l: string) => void;
  totalResults: number;
}

export default function SearchHeader({
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
  selectedLocation,
  onLocationChange,
  totalResults,
}: SearchHeaderProps) {
  const [catOpen, setCatOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);

  const currentCategory =
    categories.find((c) => c.value === selectedCategory)?.label ?? "All Services";
  const currentCity = selectedLocation || "All Locations";

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top row: logo + search + auth */}
        <div className="flex h-16 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
            <span className="hidden text-lg font-bold tracking-tight text-foreground sm:block">
              Servify
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex flex-1 items-center gap-0 overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
            {/* Category Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  setCatOpen(!catOpen);
                  setLocOpen(false);
                }}
                className="flex h-10 items-center gap-1.5 border-r border-border px-3 text-xs font-medium text-muted transition-colors hover:text-foreground sm:text-sm"
              >
                {currentCategory}
                <svg
                  className={`h-3 w-3 transition-transform ${catOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {catOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setCatOpen(false)} />
                  <div className="absolute left-0 top-full z-20 mt-1 w-52 rounded-xl border border-border bg-white p-1.5 shadow-xl">
                    <button
                      onClick={() => {
                        onCategoryChange("");
                        setCatOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                        selectedCategory === "" ? "font-medium text-accent" : "text-muted"
                      }`}
                    >
                      All Services
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => {
                          onCategoryChange(cat.value);
                          setCatOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                          selectedCategory === cat.value ? "font-medium text-accent" : "text-muted"
                        }`}
                      >
                        {cat.label}
                        <span className="text-xs text-muted">{cat.count}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Search Input */}
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search services or professionals..."
              className="h-10 flex-1 px-3 text-sm text-foreground outline-none placeholder:text-muted"
            />
          </div>

          {/* Location Selector */}
          <div className="relative shrink-0">
            <button
              onClick={() => {
                setLocOpen(!locOpen);
                setCatOpen(false);
              }}
              className="flex h-10 items-center gap-1.5 rounded-xl border border-border bg-white px-3 text-xs font-medium text-muted shadow-sm transition-all hover:border-accent/30 sm:text-sm"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span className="hidden sm:inline">{currentCity}</span>
            </button>
            {locOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLocOpen(false)} />
                <div className="absolute right-0 top-full z-20 mt-1 w-60 rounded-xl border border-border bg-white p-1.5 shadow-xl">
                  <button
                    onClick={() => {
                      onLocationChange("");
                      setLocOpen(false);
                    }}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                      selectedLocation === "" ? "font-medium text-accent" : "text-muted"
                    }`}
                  >
                    All Locations
                  </button>
                  {locations.map((loc) => (
                    <button
                      key={loc.city}
                      onClick={() => {
                        onLocationChange(loc.city);
                        setLocOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                        selectedLocation === loc.city ? "font-medium text-accent" : "text-muted"
                      }`}
                    >
                      {loc.city}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Auth */}
          <div className="hidden items-center gap-2 sm:flex">
            <Button variant="ghost" size="sm">
              Log In
            </Button>
            <Button variant="primary" size="sm">
              Sign Up
            </Button>
          </div>
        </div>

        {/* Breadcrumb + result context */}
        <div className="flex items-center gap-2 pb-3 text-xs text-muted">
          <Link href="/" className="transition-colors hover:text-accent">Home</Link>
          <span>/</span>
          {selectedCategory && (
            <>
              <span className="transition-colors hover:text-accent">{currentCategory}</span>
              <span>/</span>
            </>
          )}
          <span className="text-foreground">
            {totalResults} {totalResults === 1 ? "professional" : "professionals"}
            {selectedCategory ? ` in ${currentCategory}` : ` available`}
            {selectedLocation ? ` in ${selectedLocation}` : ""}
          </span>
        </div>
      </div>
    </header>
  );
}
