import React from "react";
import HeroSection from "@/components/home/HeroSection";
import ServiceCategories from "@/components/home/ServiceCategories";
import HowToOrder from "@/components/home/HowToOrder";
import FeaturedGallery from "@/components/home/FeaturedGallery";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <ServiceCategories />
      <HowToOrder />
      <FeaturedGallery />
      <CTASection />
     
    </div>
  );
}
