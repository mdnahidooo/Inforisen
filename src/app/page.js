
import Image from "next/image";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PaymentMethodsSection from "@/components/PaymentMethodsSection";
import KeyFeaturesSection from "@/components/KeyFeaturesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <HowItWorksSection />
      <PaymentMethodsSection></PaymentMethodsSection>
      <KeyFeaturesSection></KeyFeaturesSection>
    </main>
  );
}
