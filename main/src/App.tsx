import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BrandFeaturesSection } from "./components/BrandFeaturesSection";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { DynamicBackground } from "./components/DynamicBackground";

export default function App() {
  // State for total RAM across all hosting types
  const [totalRAM, setTotalRAM] = useState(4); // Default 4GB

  return (
    <div className="min-h-screen bg-background relative">
      <DynamicBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <BrandFeaturesSection totalRAM={totalRAM} />
          <Pricing onRAMChange={setTotalRAM} />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </div>
  );
}