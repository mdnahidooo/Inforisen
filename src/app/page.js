
import Image from "next/image";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PaymentMethodsSection from "@/components/PaymentMethodsSection";
import KeyFeaturesSection from "@/components/KeyFeaturesSection";
import StorySection from "@/components/StorySection";
import AdvantagesSection from "@/components/AdvantagesSection";
import WhoCanBenefitSection from "@/components/WhoCanBenefitSection";
import AffiliateSection from "@/components/AffiliateSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import TestimonialSection from "@/components/TestimonialSection";
import CountriesSection from "@/components/CountriesSection";
import FaqSection from "@/components/FaqSection";
import BlogSection from "@/components/BlogSection";
import PaymentGatewaysSection from "@/components/PaymentGatewaysSection";
import Footer from "@/components/Footer";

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
      <StorySection></StorySection>
      <AdvantagesSection></AdvantagesSection>
      <WhoCanBenefitSection></WhoCanBenefitSection>
      <AffiliateSection></AffiliateSection>
      <WhyChooseUsSection></WhyChooseUsSection>
      <KeyFeaturesSection></KeyFeaturesSection>
      <TestimonialSection></TestimonialSection>
      <CountriesSection></CountriesSection>
      <FaqSection></FaqSection>
      <BlogSection></BlogSection>
      <PaymentGatewaysSection></PaymentGatewaysSection>
      <Footer></Footer>
    </main>
  );
}
