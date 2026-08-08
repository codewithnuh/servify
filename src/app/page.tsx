import HeroSection from "@/components/landing/HeroSection";
import CategorySection from "@/components/landing/CategorySection";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import TopProfessionals from "@/components/landing/TopProfessionals";
import EmergencyServices from "@/components/landing/EmergencyServices";
import FeaturedCities from "@/components/landing/FeaturedCities";
import AppPromo from "@/components/landing/AppPromo";
import { getAllCategories } from "./actions/categories";
import { getAllServices } from "./actions/services";
import { getAllCities } from "./actions/locations";

// Landing page reads live data, so never prerender it statically.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [categories, services, cities] = await Promise.all([
    getAllCategories({ limit: 8 }),
    getAllServices(),
    getAllCities(),
  ]);

  return (
    <>
      <main>
        <HeroSection services={services} cities={cities} />
        <CategorySection categories={categories} />
        <WhyChooseUs />
        <TopProfessionals />
        <EmergencyServices />
        <FeaturedCities />
        <AppPromo />
      </main>
    </>
  );
}
