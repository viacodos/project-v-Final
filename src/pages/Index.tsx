import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhySriLanka from "@/components/WhySriLanka";
import PopularTours from "@/components/PopularTours";
import Destinations from "@/components/Destinations";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <WhySriLanka />
      <PopularTours />
      <Destinations />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
