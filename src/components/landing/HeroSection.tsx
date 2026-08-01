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
import { FaSearch } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { CircleFill } from "@gravity-ui/icons";
import type { City, Service } from "@prisma/client";

type HeroProps = {
  services: Service[];
  cities: City[];
};

export default function HeroSection({
  services,
  cities,
}: HeroProps) {
  const router = useRouter();
  const { contains } = useFilter({
    sensitivity: "base",
  });

  const [selectedService, setSelectedService] = useState<Key | null>(null);
  const [selectedCity, setSelectedCity] = useState<Key | null>(null);

  const handleSearch = () => {
    if (!selectedService || !selectedCity) return;

    router.push(
      `/services/${selectedService}?city=${selectedCity}`
    );
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <Chip className="bg-accent text-white">
            <CircleFill width={6} />
            <Chip.Label>Over 10,000 Local Pros</Chip.Label>
          </Chip>

          {/* Headline */}
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Book Top-Rated Local
            <br />
            <span className="bg-linear-to-r from-accent to-blue-500 bg-clip-text text-transparent">
              Service Experts Today
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            From emergency repairs to routine maintenance, connect with
            verified professionals near you. Get free quotes, compare
            reviews, and book hassle-free.
          </p>

          {/* Search */}
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="flex flex-col gap-2 rounded-2xl border-3 border-border border-dotted shadow-sm  p-2  sm:flex-row">
              {/* Service */}
              <Autocomplete
                className="min-w-0 flex-1"
                placeholder="Select a service"
                selectionMode="single"
                value={selectedService}
                onChange={setSelectedService}
              >
                <Label className="sr-only">Service</Label>

                <Autocomplete.Trigger className="h-12 border-0 bg-transparent shadow-none">
                  <div className="flex min-w-0 items-center gap-3">
                    <FaSearch className="size-4 shrink-0 text-muted" />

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

                        <SearchField.Input
                          placeholder="Search services..."
                        />

                        <SearchField.ClearButton />
                      </SearchField.Group>
                    </SearchField>

                    <ListBox
                      renderEmptyState={() => (
                        <EmptyState>
                          No services found
                        </EmptyState>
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
              <div className="hidden w-px bg-border sm:block" />

              {/* City */}
              <Autocomplete
                className="min-w-0 flex-1"
                placeholder="Select your city"
                selectionMode="single"
                value={selectedCity}
                onChange={setSelectedCity}
              >
                <Label className="sr-only">City</Label>

                <Autocomplete.Trigger className="h-12 border-0 bg-transparent shadow-none">
                  <div className="flex min-w-0 items-center gap-3">
                    <FaLocationDot className="size-4 shrink-0 text-muted" />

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
                        <FaLocationDot className="size-4 text-muted" />

                        <SearchField.Input
                          placeholder="Search cities..."
                        />

                        <SearchField.ClearButton />
                      </SearchField.Group>
                    </SearchField>

                    <ListBox
                      renderEmptyState={() => (
                        <EmptyState>
                          No cities found
                        </EmptyState>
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

              {/* Search button */}
              <Button
                onPress={handleSearch}
                className="h-11 shrink-0 px-8 w-full sm:w-auto text-base text-white font-medium bg-linear-to-b from-blue-500 to-blue-700 outline-2 outline-white/40 ring-4 ring-blue-600 shadow-inner hover:brightness-125 transition-all"
              >
                Find Pros
                <FaSearch className="ml-2 size-3.5" />
              </Button>
            </div>

            <p className="mt-3 text-xs text-muted">
              Find trusted professionals available in your area
            </p>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {[
              ["50K+", "Happy Clients"],
              ["10K+", "Verified Experts"],
              ["99%", "Satisfaction Rate"],
              ["4.8★", "Average Rating"],
            ].map(([number, label]) => (
              <div key={label} className="text-center">
                <span className="block text-lg font-bold text-foreground">
                  {number}
                </span>

                <span className="text-xs text-muted">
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
