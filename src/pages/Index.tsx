import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhySriLanka from "@/components/WhySriLanka";
import PopularTours from "@/components/PopularTours";
import Destinations from "@/components/Destinations";
import PlanYourTravel from "@/components/PlanYourTravel";  // Add this import
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <PlanYourTravel />
      <WhySriLanka />
      <PopularTours />
      <Destinations />
        {/* Add this component */}
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;