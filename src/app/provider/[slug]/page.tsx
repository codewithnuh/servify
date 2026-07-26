"use client";

import { useState, useEffect, use } from "react";
import { Button } from "@heroui/react";
import { mockProvider, relatedProviders } from "@/components/provider/data";
import type { Service } from "@/components/provider/types";
import ProviderNav from "@/components/provider/ProviderNav";
import HeroSection from "@/components/provider/HeroSection";
import AboutSection from "@/components/provider/AboutSection";
import ServicesSection from "@/components/provider/ServicesSection";
import ReviewsSection from "@/components/provider/ReviewsSection";
import GallerySection from "@/components/provider/GallerySection";
import WorkingHoursSection from "@/components/provider/WorkingHoursSection";
import ContactSection from "@/components/provider/ContactSection";
import RelatedProviders from "@/components/provider/RelatedProviders";
import LocationMap from "@/components/provider/LocationMap";
import BookingCard from "@/components/provider/BookingCard";
import BookingModal from "@/components/provider/BookingModal";
import { ProviderSkeleton } from "@/components/provider/Skeleton";

export default function ProviderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  void use(params);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(mockProvider.isFavorite);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // In a real app you'd fetch by slug; for now use mock
  const provider = mockProvider;

  const handleFavoriteToggle = () => setIsFavorite((prev) => !prev);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: provider.businessName,
        text: provider.shortDescription,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleBookNow = (data: {
    service: Service;
    date: string;
    time: string;
    address: string;
    notes: string;
  }) => {
    console.log("Booking confirmed:", { ...data, providerId: provider.id });
    setBookingConfirmed(true);
    setBookingOpen(true);
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
  };

  if (isLoading) {
    return <ProviderSkeleton />;
  }

  return (
    <div className="min-h-screen bg-accent/[0.02]">
      <ProviderNav
        onFavoriteToggle={handleFavoriteToggle}
        isFavorite={isFavorite}
        onShare={handleShare}
      />

      <HeroSection provider={provider} />

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Left column */}
          <div className="min-w-0 flex-1 space-y-6">
            <AboutSection provider={provider} />

            <ServicesSection
              services={provider.services}
              onSelect={handleServiceSelect}
              selectedId={selectedService?.id}
            />

            {/* Mobile booking CTA */}
            <div className="lg:hidden">
              <Button
                fullWidth
                size="lg"
                className="h-14 text-base"
                onPress={() => {
                  setBookingOpen(true);
                }}
              >
                {selectedService
                  ? `Book ${selectedService.name}`
                  : "Book Now"}
              </Button>
            </div>

            <ReviewsSection
              reviews={provider.reviews}
              overallRating={provider.rating}
              reviewCount={provider.reviewCount}
            />

            <GallerySection images={provider.galleryImages} />

            <WorkingHoursSection workingHours={provider.workingHours} />

            <ContactSection phone={provider.phone} email={provider.email} />

            <LocationMap
              address={provider.address}
              lat={provider.lat}
              lng={provider.lng}
            />

            <RelatedProviders providers={relatedProviders} />
          </div>

          {/* Desktop sticky booking card */}
          <div className="hidden w-80 shrink-0 lg:block">
            <div className="sticky top-24">
              <BookingCard
                businessName={provider.businessName}
                priceLabel={provider.priceLabel}
                rating={provider.rating}
                reviewCount={provider.reviewCount}
                services={provider.services}
                selectedService={selectedService}
                onServiceChange={handleServiceSelect}
                onBookNow={handleBookNow}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile booking modal */}
      <BookingModal
        open={bookingOpen}
        onClose={() => {
          setBookingOpen(false);
          setBookingConfirmed(false);
        }}
        title={
          bookingConfirmed ? "Booking Confirmed!" : `Book ${provider.businessName}`
        }
      >
        {bookingConfirmed ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
              <svg
                className="h-8 w-8 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              Your booking is confirmed!
            </h3>
            <p className="mt-2 text-sm text-muted">
              You&apos;ll receive a confirmation email shortly. The provider
              will contact you to confirm the details.
            </p>
            <div className="mt-4 space-y-2 text-left text-sm">
              {selectedService && (
                <p className="flex justify-between gap-4">
                  <span className="text-muted">Service</span>
                  <span className="font-medium text-foreground">
                    {selectedService.name}
                  </span>
                </p>
              )}
            </div>
            <Button
              fullWidth
              className="mt-6"
              onPress={() => {
                setBookingOpen(false);
                setBookingConfirmed(false);
              }}
            >
              Done
            </Button>
          </div>
        ) : (
          <BookingCard
            businessName={provider.businessName}
            priceLabel={provider.priceLabel}
            rating={provider.rating}
            reviewCount={provider.reviewCount}
            services={provider.services}
            selectedService={selectedService}
            onServiceChange={handleServiceSelect}
            onBookNow={handleBookNow}
          />
        )}
      </BookingModal>
    </div>
  );
}
