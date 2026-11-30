import CallToAction from "./components/custom/CallToAction";
import Footer from "./components/custom/Footer";
import FeaturesSection from "./components/custom/FeaturesSection";
import Hero from "./components/custom/Hero";
import HowItWorks from "./components/custom/HowItWorks";
import StatStrip from "./components/custom/StatStrip";

function App() {
  return (
    <div className="relative bg-wa-bg text-wa-ink min-h-screen font-sans flex flex-col items-center">
      <div className="relative z-10 w-full max-w-6xl px-6 sm:px-12">
        <Hero />
        <StatStrip />
        <FeaturesSection />
        <HowItWorks />
        <CallToAction />
        <Footer />
      </div>
    </div>
  );
}

export default App;
