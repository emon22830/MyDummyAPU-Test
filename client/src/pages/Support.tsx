import Navbar from "@/components/Navbar";
import SupportHero from "@/components/SupportHero";
import SupportMethods from "@/components/SupportMethods";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Support() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16 sm:pt-20">
        <SupportHero />
        <div className="py-16 border-t border-border">
          <SupportMethods />
        </div>
        <div className="py-16 border-t border-border">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}