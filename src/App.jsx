import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import GradientBox from "./components/GradientBox"; // ❌ Removed
import ServiceSection from "./components/ServiceSection";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero /> {/* ✅ Hero now includes GradientBox content */}

      <ServiceSection
        icon="/images/icon-monitor.png"
        title="Web & Mobile App Development"
        text="We create world-class Apps with a focus on performance and user experience."
        buttonText="Learn More"
        reverse={false}
      />

      <ServiceSection
        icon="/images/icon-strategy.png"
        title="Digital Strategy Consulting"
        text="We align your digital strategy with measurable goals to deliver growth."
        buttonText="Learn More"
        reverse={true}
      />

      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
