"use client";

import { useState } from "react";
import Link from "next/link";
import type { Selection } from "@heroui/react";
import { Button, Dropdown, Label } from "@heroui/react";

const services = [
  { label: "Home Cleaning", href: "#" },
  { label: "Plumbing", href: "#" },
  { label: "Electrical", href: "#" },
  { label: "Painting", href: "#" },
  { label: "Moving", href: "#" },
  { label: "Gardening", href: "#" },
];

const cities = [
  "New York",
  "Los Angeles",
  "Chicago",
  "San Francisco",
  "Miami",
  "Seattle",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<Selection>(new Set(["New York"]));
  const [selectedService, setSelectedService] = useState<Selection>(new Set(["Plumbing"]));

  // Convert Selection Set to a plain string for rendering
  const currentCity = Array.from(selectedCity)[0]?.toString() || "Select Location";
  const currentService = Array.from(selectedService)[0]?.toString() || "Select Service";

  return (
    <header className="sticky top-0 z-50 border-b-2 border-dotted border-border/90 bg-white/50 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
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
          <span className="text-xl font-bold tracking-tight text-foreground">
            Servify
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* Location Selector Dropdown */}
          <Dropdown>
            <Button
              variant="tertiary"
              className="flex items-center bg-transparent gap-1.5 p-0 text-sm font-normal text-muted hover:text-foreground"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              {currentCity}
              <svg
                className="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
            </Button>
            <Dropdown.Popover className="min-w-45]">
              <Dropdown.Menu
                selectionMode="single"
                selectedKeys={selectedCity}
                onSelectionChange={setSelectedCity}
              >
                {cities.map((city) => (
                  <Dropdown.Item key={city} id={city} textValue={city}>
                    <Dropdown.ItemIndicator />
                    <Label>{city}</Label>
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>

          {/* Services Dropdown */}
          <Dropdown>
            <Button
              variant="tertiary"
              className="flex items-center gap-1 p-0 bg-transparent text-sm font-normal text-muted hover:text-foreground"
            >
             {currentService}
              <svg
                className="h-3 w-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
            </Button>
            <Dropdown.Popover className="min-w-50">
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

          <a
            href="#"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            How It Works
          </a>
          <a
            href="#"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            About
          </a>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm">
            Log In
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="h-8 shrink-0 bg-linear-to-b from-blue-500 to-blue-700 px-4 text-base font-medium text-white shadow-inner ring-4 ring-blue-600 outline-2 outline-white/40 transition-all hover:brightness-125"
          >
            Sign Up
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center justify-center md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6 text-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6 text-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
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

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-2">
            <div className="mb-2">
              <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted">
                Location
              </span>
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(new Set([city]))}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      city === currentCity
                        ? "bg-accent text-white"
                        : "bg-default text-muted"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
            {services.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-default"
              >
                {s.label}
              </a>
            ))}
            <a
              href="#"
              className="rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-default"
            >
              How It Works
            </a>
            <a
              href="#"
              className="rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-default"
            >
              About
            </a>
          </nav>
          <div className="mt-4 flex flex-col gap-2">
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
