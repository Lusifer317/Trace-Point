import React from "react";
import Hero from "@/components/sections/Hero";
import CyberFraudHelp from "@/components/sections/CyberFraudHelp";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import ServicesTeaser from "@/components/sections/ServicesTeaser";
import CybersecurityTeaser from "@/components/sections/CybersecurityTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesTeaser />
      <CybersecurityTeaser />
      <CyberFraudHelp />
      <About />
      <Contact />
    </>
  );
}
