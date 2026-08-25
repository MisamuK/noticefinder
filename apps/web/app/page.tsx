import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import WhyNoticeFinder from "../components/WhyNoticeFinder";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Comment ça marche */}
      <HowItWorks />

      {/* Pourquoi NoticeFinder */}
      <WhyNoticeFinder />

      {/* CTA final */}
      <FinalCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}