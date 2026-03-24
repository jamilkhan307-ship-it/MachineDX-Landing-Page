import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import FaceSection from "@/components/FaceSection";
import ProcessSection from "@/components/ProcessSection";
import VertebraeSection from "@/components/VertebraeSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <StatsSection />
      <FaceSection />
      <ProcessSection />
      <VertebraeSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
