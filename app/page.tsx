"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ClientsSection from "@/components/ClientsSection";
import AccredianEdgeSection from "@/components/AccredianEdgeSection";
import DomainExpertiseSection from "@/components/DomainExpertiseSection";
import CourseSegmentationSection from "@/components/CourseSegmentationSection";
import WhoShouldJoinSection from "@/components/WhoShouldJoinSection";
import CatSection from "@/components/CatSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FaqSection from "@/components/FaqSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import LeadModal from "@/components/LeadModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="w-full overflow-hidden">
      <div className="w-full flex justify-center">
        <div className="w-full">
          <Navbar />
        </div>
      </div>
      <div className="flex justify-center items-start">
        <div className="max-w-[85rem] w-full">
          <Hero onEnquire={openModal} />
        </div>
      </div>
      <div className="sm:px-16 px-0 flex justify-center items-start">
        <div className="max-w-[85rem] w-full">
          <StatsSection />
        </div>
      </div>
      <ClientsSection />
      <AccredianEdgeSection />
      <DomainExpertiseSection />
      <CourseSegmentationSection onEnquire={openModal} />
      <WhoShouldJoinSection />
      <CatSection />
      <HowItWorksSection />
      <FaqSection onEnquire={openModal} />
      <TestimonialsSection />
      <CTASection onEnquire={openModal} />
      <Footer onEnquire={openModal} />
      <LeadModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
