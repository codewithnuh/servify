"use client";

import { useState } from "react";
import { Button, Input,TextField,Label,InputGroup,Chip } from "@heroui/react";
import {FaSearch} from "react-icons/fa";
import { FaLocationArrow, FaLocationPin } from "react-icons/fa6";
import { CircleFill } from "@gravity-ui/icons";

export default function HeroSection() {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");

  return (
    <section className="relative overflow-hidden  pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-40 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-accent/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <Chip className="bg-accent text-white">
            <CircleFill width={6} />
             <Chip.Label>Over 10,000 Local Pros</Chip.Label>
          </Chip>

          {/* Headline */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Book Top-Rated Local
            <br />
            <span className="bg-linear-to-r from-accent to-blue-500 bg-clip-text text-transparent">
              Service Experts Today
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            From emergency repairs to routine maintenance, connect with verified professionals near you. Get free quotes, compare reviews, and book hassle-free.
          </p>

          {/* Combined Search */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="flex flex-col gap-3 sm:flex-row">

              <TextField className="w-full h-15 " name="search_service">
                    <Label className="sr-only">Search by service</Label>
                    <InputGroup className="py-1 border border-border">
                      <InputGroup.Prefix>
                        <FaSearch className="size-4 text-muted" />
                      </InputGroup.Prefix>
                      <InputGroup.Input className="w-full max-w-70" placeholder="What service do you need?" />
                    </InputGroup>
                  </TextField>
              <TextField className="w-full h-15 " name="search_location">
                    <Label className="sr-only">Search service by location</Label>
                    <InputGroup className="py-1 border border-border">
                      <InputGroup.Prefix>
                        <FaLocationArrow className="size-4 text-muted" />
                      </InputGroup.Prefix>
                      <InputGroup.Input className="w-full max-w-70" placeholder="Enter city or ZIP code" />
                    </InputGroup>
                  </TextField>
                  <Button
                    size="sm"
                    className="h-11 shrink-0 px-8 w-full sm:w-auto text-base text-white font-medium bg-linear-to-b from-blue-500 to-blue-700 outline-2 outline-white/40 ring-4 ring-blue-600 shadow-inner hover:brightness-125 transition-all"
                  >
                    Find Pros
                  </Button>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {[
              ["50K+", "Happy Clients"],
              ["10K+", "Verified Experts"],
              ["99%", "Satisfaction Rate"],
              ["4.8★", "Average Rating"],
            ].map(([num, label]) => (
              <div key={num} className="text-center">
                <span className="block text-lg font-bold text-foreground">
                  {num}
                </span>
                <span className="text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
