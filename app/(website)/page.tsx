import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import IndustriesSection from "../components/home/IndustriesSection";
import ComplianceSection from "../components/home/ComplianceSection";
import StatsSection from "../components/home/StatsSection";
import ClientSection from "../components/home/ClientSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import JobsSection from "../components/home/JobsSection";
import GallerySection from "../components/home/GallerySection";
import ContactCTA from "../components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <IndustriesSection />
      <ComplianceSection />
      <StatsSection />
      <ClientSection />
      <TestimonialsSection />
      <JobsSection />
      <GallerySection />
      <ContactCTA />
    </>
  );
}