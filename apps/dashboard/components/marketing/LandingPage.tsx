"use client";

import Features from "@/components/marketing/Features";
import Footer from "@/components/marketing/Footer";
import Hero from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import Pricing from "@/components/marketing/Pricing";
import Stats from "@/components/marketing/Stats";

export default function LandingPage() {
  return (
    <main suppressHydrationWarning>
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <Pricing />
      <Footer />
    </main>
  );
}
