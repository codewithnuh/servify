import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProviderBySlug,
  getRelatedProviders,
} from "@/app/actions/providers";
import { getSessionUser } from "@/lib/auth/session";
import ProviderNav from "@/components/provider/ProviderNav";
import HeroSection from "@/components/provider/HeroSection";
import AboutSection from "@/components/provider/AboutSection";
import ServicesSection from "@/components/provider/ServicesSection";
import ReviewsSection from "@/components/provider/ReviewsSection";
import GallerySection from "@/components/provider/GallerySection";
import WorkingHoursSection from "@/components/provider/WorkingHoursSection";
import ContactSection from "@/components/provider/ContactSection";
import LocationMap from "@/components/provider/LocationMap";
import RelatedProviders from "@/components/provider/RelatedProviders";
import BookingCard from "@/components/provider/BookingCard";

interface ProviderPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProviderPageProps): Promise<Metadata> {
  const { slug } = await params;
  const provider = await getProviderBySlug(slug);

  if (!provider) {
    return { title: "Professional not found | Servify" };
  }

  return {
    title: `${provider.businessName} — ${provider.category.name} in ${provider.area.city.name} | Servify`,
    description: provider.description.slice(0, 155),
  };
}

export default async function ProviderPage({ params }: ProviderPageProps) {
  const { slug } = await params;
  const provider = await getProviderBySlug(slug);

  if (!provider) {
    notFound();
  }

  const [relatedProviders, session] = await Promise.all([
    getRelatedProviders(provider),
    getSessionUser(),
  ]);

  return (
    <div className="bg-background min-h-screen pb-16">
      <ProviderNav
        providerName={provider.businessName}
        categoryName={provider.category.name}
      />

      <HeroSection provider={provider} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-start gap-8">
          {/* Left column */}
          <div className="min-w-0 flex-1 space-y-6">
            <AboutSection provider={provider} />
            <ServicesSection provider={provider} />
            <ReviewsSection provider={provider} initialName={session?.name} />
            <GallerySection provider={provider} />
            <WorkingHoursSection provider={provider} />
            <ContactSection provider={provider} />
            <LocationMap
              address={provider.address}
              lat={provider.latitude}
              lng={provider.longitude}
            />
            {relatedProviders.length > 0 && (
              <RelatedProviders providers={relatedProviders} />
            )}
          </div>

          {/* Sticky booking card */}
          <div className="hidden w-80 shrink-0 lg:block">
            <div className="sticky top-24">
              <BookingCard provider={provider} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
