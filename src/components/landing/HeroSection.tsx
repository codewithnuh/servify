"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Key } from "@heroui/react";
import {
  Autocomplete,
  Button,
  Chip,
  EmptyState,
  Label,
  ListBox,
  SearchField,
  useFilter,
} from "@heroui/react";
import type { City, Service } from "@prisma/client";

type HeroProps = {
  services: Service[];
  cities: City[];
};

export default function HeroSection({ services, cities }: HeroProps) {
  const router = useRouter();
  const { contains } = useFilter({ sensitivity: "base" });

  const [selectedService, setSelectedService] = useState<Key | null>(null);
  const [selectedCity, setSelectedCity] = useState<Key | null>(null);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedService) params.set("q", String(selectedService));
    if (selectedCity) params.set("city", String(selectedCity));
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">

          {/* Badge */}
          <Chip className="inline-flex items-center gap-1.5 border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <Chip.Label>Over 10,000 Local Pros</Chip.Label>
          </Chip>

          {/* Headline */}
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Book Top-Rated Local
            <br />
            <span className="bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
              Service Experts Today
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            From emergency repairs to routine maintenance, connect with
            verified professionals near you. Get free quotes, compare
            reviews, and book hassle-free.
          </p>

          {/* Search Container */}
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-white/80 p-2.5 shadow-lg backdrop-blur-md dark:bg-zinc-900/80 sm:flex-row sm:items-center">

              {/* Service Selection */}
              <Autocomplete
                className="min-w-0 flex-1"
                placeholder="Select a service"
                selectionMode="single"
                value={selectedService}
                onChange={setSelectedService}
              >
                <Label className="sr-only">Service</Label>

                <Autocomplete.Trigger className="h-12 border-0 bg-transparent px-3 shadow-none hover:bg-default-100/50">
                  <div className="flex min-w-0 items-center gap-3">
                    <svg
                      className="h-4 w-4 shrink-0 text-muted"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                      />
                    </svg>
                    <Autocomplete.Value />
                  </div>

                  <Autocomplete.ClearButton />
                  <Autocomplete.Indicator />
                </Autocomplete.Trigger>

                <Autocomplete.Popover>
                  <Autocomplete.Filter filter={contains}>
                    <SearchField
                      autoFocus
                      name="service-search"
                      variant="secondary"
                    >
                      <SearchField.Group>
                        <SearchField.SearchIcon />
                        <SearchField.Input placeholder="Search services..." />
                        <SearchField.ClearButton />
                      </SearchField.Group>
                    </SearchField>

                    <ListBox
                      renderEmptyState={() => (
                        <EmptyState>No services found</EmptyState>
                      )}
                    >
                      {services.map((service) => (
                        <ListBox.Item
                          key={service.id}
                          id={service.name}
                          textValue={service.name}
                        >
                          {service.name}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Autocomplete.Filter>
                </Autocomplete.Popover>
              </Autocomplete>

              {/* Divider */}
              <div className="hidden h-8 w-px bg-border/80 sm:block" />

              {/* City Selection */}
              <Autocomplete
                className="min-w-0 flex-1"
                placeholder="Select your city"
                selectionMode="single"
                value={selectedCity}
                onChange={setSelectedCity}
              >
                <Label className="sr-only">City</Label>

                <Autocomplete.Trigger className="h-12 border-0 bg-transparent px-3 shadow-none hover:bg-default-100/50">
                  <div className="flex min-w-0 items-center gap-3">
                    <svg
                      className="h-4 w-4 shrink-0 text-muted"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                      />
                    </svg>
                    <Autocomplete.Value />
                  </div>

                  <Autocomplete.ClearButton />
                  <Autocomplete.Indicator />
                </Autocomplete.Trigger>

                <Autocomplete.Popover>
                  <Autocomplete.Filter filter={contains}>
                    <SearchField
                      autoFocus
                      name="city-search"
                      variant="secondary"
                    >
                      <SearchField.Group>
                        <SearchField.SearchIcon />
                        <SearchField.Input placeholder="Search cities..." />
                        <SearchField.ClearButton />
                      </SearchField.Group>
                    </SearchField>

                    <ListBox
                      renderEmptyState={() => (
                        <EmptyState>No cities found</EmptyState>
                      )}
                    >
                      {cities.map((city) => (
                        <ListBox.Item
                          key={city.id}
                          id={city.slug}
                          textValue={city.name}
                        >
                          {city.name}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Autocomplete.Filter>
                </Autocomplete.Popover>
              </Autocomplete>

              {/* Search CTA */}
              <Button
                onPress={handleSearch}
                className="h-12 w-full shrink-0 px-8 font-medium shadow-sm transition-transform duration-150 active:scale-[0.96] sm:w-auto"
              >
                Find Pros
                <svg
                  className="ms-2 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </Button>
            </div>

            <p className="mt-3 text-xs text-muted">
              Find trusted professionals available in your area
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[
              ["50K+", "Happy Clients"],
              ["10K+", "Verified Experts"],
              ["99%", "Satisfaction Rate"],
              ["4.8★", "Average Rating"],
            ].map(([number, label]) => (
              <div key={label} className="text-center">
                <span className="block text-xl font-bold tracking-tight text-foreground">
                  {number}
                </span>
                <span className="text-xs font-medium text-muted">
                  {label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
