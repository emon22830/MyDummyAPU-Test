import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import QuickStartExample from "@/components/QuickStartExample";
import ResourcesSection from "@/components/ResourcesSection";
import RoutesSection from "@/components/RoutesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16 sm:pt-20">
        <HeroSection />
        <QuickStartExample />
        <ResourcesSection />
        <RoutesSection />
      </main>
      <Footer />
    </div>
  );
}