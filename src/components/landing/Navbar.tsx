"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import type { Category } from "@prisma/client";

type NavBarProps = {
  categories: Category[];
};

export default function Navbar({ categories }: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServiceOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white shadow-xs">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Servify
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* Services Dropdown */}
          <div className="relative">
            <button
              onClick={() => setServiceOpen((v) => !v)}
              onBlur={() => setTimeout(() => setServiceOpen(false), 150)}
              className="flex items-center gap-1.5 bg-transparent p-0 text-sm font-medium text-muted transition-colors hover:text-foreground"
              aria-expanded={serviceOpen}
              aria-haspopup="menu"
            >
              Services
              <svg
                className={`h-3.5 w-3.5 transition-transform ${serviceOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            {serviceOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-border bg-white p-1.5 shadow-xl">
                {categories.slice(0, 8).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    onClick={() => setServiceOpen(false)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-accent/10 hover:text-foreground"
                  >
                    {cat.name}
                  </Link>
                ))}
                <div className="mt-1 border-t border-border/60 pt-1.5">
                  <Link
                    href="/categories"
                    onClick={() => setServiceOpen(false)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
                  >
                    View all categories
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/search"
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Find Pros
          </Link>
          <Link
            href="/categories"
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Categories
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm">
            Log In
          </Button>
          <Button variant="primary" size="sm">
            Sign Up
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent/10 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-2">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
              Services
            </span>
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
                onClick={() => setMobileOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/categories"
              className="rounded-lg px-3 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
              onClick={() => setMobileOpen(false)}
            >
              View all categories
            </Link>

            <hr className="my-2 border-border/60" />

            <Link
              href="/search"
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
              onClick={() => setMobileOpen(false)}
            >
              Find Pros
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-2.5">
            <Button variant="ghost" fullWidth>
              Log In
            </Button>
            <Button variant="primary" fullWidth>
              Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
