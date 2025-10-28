import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, MapPin, Calendar, Users, X } from "lucide-react";
import TravelQuestionnaire from "@/components/Hero";

const PlanYourTravel = () => {
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);

  if (showQuestionnaire) {
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
        <TravelQuestionnaire onClose={() => setShowQuestionnaire(false)} />
      </div>
    );
  }

  return (
    <section className="py-20 bg-[#2d5f4d] relative">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Content */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-6">
              <Sparkles className="text-white" size={32} />
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Plan Your Perfect Sri Lankan Adventure
            </h2>
            
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Answer a few simple questions and let our experts craft a personalized itinerary 
              tailored to your preferences, budget, and travel style.
            </p>

            <Button 
              onClick={() => setShowQuestionnaire(true)}
              className="bg-accent hover:bg-accent/90 text-white font-semibold text-lg px-10 py-7 rounded-xl transition-all hover:scale-[1.02] shadow-lg"
            >
              Start Planning Now
              <Sparkles size={20} className="ml-2" />
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg text-primary mb-2">
                Flexible Planning
              </h3>
              <p className="text-gray-600 text-sm">
                Choose your travel dates, duration, and preferences at your own pace
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-lg text-primary mb-2">
                Personalized Routes
              </h3>
              <p className="text-gray-600 text-sm">
                Get customized itineraries based on your interests and travel style
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg text-primary mb-2">
                Expert Guidance
              </h3>
              <p className="text-gray-600 text-sm">
                Our local experts will help you discover hidden gems and authentic experiences
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-4xl font-bold text-white mb-2">2000+</p>
                <p className="text-white/80 font-medium">Happy Travelers</p>
              </div>
              <div>
                <div className="h-12 w-px bg-white/20 mx-auto hidden md:block" />
                <p className="text-4xl font-bold text-accent mb-2">50+</p>
                <p className="text-white/80 font-medium">Tour Packages</p>
              </div>
              <div>
                <div className="h-12 w-px bg-white/20 mx-auto hidden md:block" />
                <p className="text-4xl font-bold text-white mb-2">15+</p>
                <p className="text-white/80 font-medium">Destinations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanYourTravel;