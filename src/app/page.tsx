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
export default function Home() {
  return (
    <>
      <Container>
      <Navbar />
      <main>
        <HeroSection />
        <CategorySection />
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
