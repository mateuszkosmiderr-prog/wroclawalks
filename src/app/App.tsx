import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { WhyWroclaw } from "./components/WhyWroclaw";
import { WhatYouLearn } from "./components/WhatYouLearn";
import { RouteSection } from "./components/RouteSection";
import { HostSection } from "./components/HostSection";
import { BookingSection } from "./components/BookingSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <NavBar />
      <HeroSection />
      <AboutSection />
      <WhyWroclaw />
      <WhatYouLearn />
      <RouteSection />
      <HostSection />
      <BookingSection />
      <Footer />
    </div>
  );
}
