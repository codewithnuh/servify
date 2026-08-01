import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import CategorySection from "@/components/landing/CategorySection";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import TopProfessionals from "@/components/landing/TopProfessionals";
import EmergencyServices from "@/components/landing/EmergencyServices";
import FeaturedCities from "@/components/landing/FeaturedCities";
import AppPromo from "@/components/landing/AppPromo";
import Footer from "@/components/landing/Footer";
import Container from "@/components/globals/Container"
import { getAllCategories } from "./actions/categories";
import { getAllServices } from "./actions/services";
import { getAllCities } from "./actions/locations";
export default async function Home() {
  const categories = await getAllCategories({ limit: 6 });
  const services = await getAllServices();
  const cities = await getAllCities();
  return (
    <>
      <Container>
      <Navbar categories={categories} />
      <main>
        <HeroSection services={services} cities={cities}/>
        <WhyChooseUs />
        <TopProfessionals />
        <EmergencyServices />
        <FeaturedCities />
        <AppPromo />
      </main>
      <Footer />
      </Container>
    </>
  );
}
