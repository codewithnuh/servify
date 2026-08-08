"use client";

import { useState } from "react";
import Link from "next/link";
import type { Selection } from "@heroui/react";
import { Button, Dropdown, Label } from "@heroui/react";
import type { Category } from "@prisma/client";

const services = [
  { label: "Home Cleaning", href: "/services/cleaning" },
  { label: "Plumbing", href: "/services/plumbing" },
  { label: "Electrical", href: "/services/electrical" },
  { label: "Painting", href: "/services/painting" },
  { label: "Moving", href: "/services/moving" },
  { label: "Gardening", href: "/services/gardening" },
];

const cities = [
  "New York",
  "Los Angeles",
  "Chicago",
  "San Francisco",
  "Miami",
  "Seattle",
];

type NavBarProps = {
  categories: Category[];
};

export default function Navbar({ categories }: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<Selection>(new Set(["New York"]));
  const [selectedService, setSelectedService] = useState<Selection>(new Set(["Plumbing"]));

  const currentCity = Array.from(selectedCity)[0]?.toString() || "Select Location";
  const currentService = Array.from(selectedService)[0]?.toString() || "Select Service";

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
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
          {/* Services HeroUI Dropdown */}
          <Dropdown>
            <Button
              variant="tertiary"
              className="flex items-center gap-1.5 p-0 bg-transparent text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {currentService}
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
            </Button>
            <Dropdown.Popover className="min-w-48">
              <Dropdown.Menu
                selectionMode="single"
                selectedKeys={selectedService}
                onSelectionChange={setSelectedService}
              >
                {services.map((service) => (
                  <Dropdown.Item
                    key={service.label}
                    id={service.label}
                    textValue={service.label}
                    href={service.href}
                  >
                    <Label>{service.label}</Label>
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>

          <Link
            href="/how-it-works"
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            How It Works
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            About
          </Link>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" as={Link} href="/login">
            Log In
          </Button>
          <Button variant="primary" size="sm" as={Link} href="/signup">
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
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-2">

            {/* Mobile Location Selector */}
            <div className="mb-3">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
                Location
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(new Set([city]))}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      city === currentCity
                        ? "bg-accent text-white"
                        : "bg-muted/10 text-muted hover:bg-muted/20"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
              Services
            </span>
            {services.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
                onClick={() => setMobileOpen(false)}
              >
                {s.label}
              </Link>
            ))}

            <hr className="my-2 border-border/60" />

            <Link
              href="/how-it-works"
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
              onClick={() => setMobileOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-2.5">
            <Button variant="ghost" fullWidth as={Link} href="/login">
              Log In
            </Button>
            <Button variant="primary" fullWidth as={Link} href="/signup">
              Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
