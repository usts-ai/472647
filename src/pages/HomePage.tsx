import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import TrustStrip from "../components/sections/TrustStrip";
import FlowSection from "../components/sections/FlowSection";
import StripeSection from "../components/sections/StripeSection";
import TalentShowcase from "../components/sections/TalentShowcase";
import MetricsSection from "../components/sections/MetricsSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import CTASection from "../components/sections/CTASection";

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden">
      <motion.div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(0,201,255,0.26), transparent 55%), radial-gradient(circle at 100% 0%, rgba(146,254,157,0.26), transparent 55%)",
          y: backgroundY,
        }}
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <TrustStrip />
          <FlowSection />
          <StripeSection />
          <TalentShowcase />
          <MetricsSection />
          <TestimonialsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;

