import { AboutSection } from "../components/AboutSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { FinalCTA } from "../components/FinalCTA";
import { Footer } from "../components/Footer";
import { GallerySection } from "../components/GallerySection";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { LocationSection } from "../components/LocationSection";
import { ProductsSection } from "../components/ProductsSection";
import { ReviewsSection } from "../components/ReviewsSection";
import { ServicesSection } from "../components/ServicesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <ExperienceSection />
        <AboutSection />
        <GallerySection />
        <ProductsSection />
        <ReviewsSection />
        <LocationSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
