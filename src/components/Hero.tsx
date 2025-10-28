import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, Check, MapPin, Calendar, Users, DollarSign } from "lucide-react";

interface Answer {
  question: string;
  answer: string;
}

interface TravelQuestionnaireProps {
  onClose?: () => void;
}

const TravelQuestionnaire = ({ onClose }: TravelQuestionnaireProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [showItinerary, setShowItinerary] = useState(false);

  const questions = [
    {
      id: 1,
      question: "When are you planning to visit Sri Lanka?",
      options: [
        "Within the next month",
        "1-3 months",
        "3-6 months",
        "6-12 months",
        "Just exploring options"
      ]
    },
    {
      id: 2,
      question: "How long do you plan to stay?",
      options: [
        "3-5 days",
        "5-7 days",
        "7-10 days",
        "10-14 days",
        "More than 2 weeks"
      ]
    },
    {
      id: 3,
      question: "What type of traveler are you?",
      options: [
        "Solo traveler",
        "Couple",
        "Family with kids",
        "Group of friends",
        "Business traveler"
      ]
    },
    {
      id: 4,
      question: "What interests you most?",
      options: [
        "Beaches & Relaxation",
        "Wildlife & Nature",
        "Cultural & Historical Sites",
        "Adventure & Sports",
        "Food & Local Experiences"
      ]
    },
    {
      id: 5,
      question: "What's your accommodation preference?",
      options: [
        "Luxury Hotels & Resorts",
        "Mid-range Hotels",
        "Boutique Guesthouses",
        "Eco-lodges",
        "Budget-friendly options"
      ]
    },
    {
      id: 6,
      question: "What's your budget per person?",
      options: [
        "Under $1,000",
        "$1,000 - $2,000",
        "$2,000 - $3,500",
        "$3,500 - $5,000",
        "Above $5,000"
      ]
    },
    {
      id: 7,
      question: "Do you need transportation services?",
      options: [
        "Yes, private car with driver",
        "Yes, shared tours",
        "Yes, airport transfers only",
        "No, I'll arrange my own",
        "Not sure yet"
      ]
    }
  ];

  const handleNext = () => {
    if (selectedOption) {
      const newAnswers = [...answers];
      newAnswers[currentStep] = {
        question: questions[currentStep].question,
        answer: selectedOption
      };
      setAnswers(newAnswers);
      
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
        setSelectedOption(newAnswers[currentStep + 1]?.answer || "");
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedOption(answers[currentStep - 1]?.answer || "");
    }
  };

  const handleSubmit = () => {
    if (selectedOption) {
      const newAnswers = [...answers];
      newAnswers[currentStep] = {
        question: questions[currentStep].question,
        answer: selectedOption
      };
      setAnswers(newAnswers);
      setCurrentStep(questions.length);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  // Generate itinerary based on answers
  const generateItinerary = () => {
    const interests = answers.find(a => a.question.includes("interests you"))?.answer || "Cultural & Historical Sites";
    
    const itineraries: { [key: string]: any[] } = {
      "Beaches & Relaxation": [
        { day: 1, title: "Arrival in Colombo", description: "Transfer to Negombo beach resort, relax and acclimatize", location: "Negombo", coords: { lat: 7.2008, lng: 79.8358 } },
        { day: 2, title: "Negombo Beach Day", description: "Water sports, beach activities, and sunset cruise", location: "Negombo", coords: { lat: 7.2008, lng: 79.8358 } },
        { day: 3, title: "Transfer to Bentota", description: "Explore pristine Bentota beaches and water activities", location: "Bentota", coords: { lat: 6.4260, lng: 80.0015 } },
        { day: 4, title: "Bentota Beach Activities", description: "Surfing, snorkeling, jet skiing, and spa treatments", location: "Bentota", coords: { lat: 6.4260, lng: 80.0015 } },
        { day: 5, title: "Galle Fort Exploration", description: "Historic Galle Fort, colonial architecture, cafes", location: "Galle", coords: { lat: 6.0329, lng: 80.2168 } },
        { day: 6, title: "Mirissa Whale Watching", description: "Early morning whale watching and beach relaxation", location: "Mirissa", coords: { lat: 5.9467, lng: 80.4686 } },
        { day: 7, title: "Return to Colombo", description: "Shopping, city tour, and departure", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } }
      ],
      "Wildlife & Nature": [
        { day: 1, title: "Arrival & Colombo City", description: "Airport pickup and brief city orientation tour", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } },
        { day: 2, title: "Sigiriya Rock Fortress", description: "Climb the iconic ancient rock fortress and gardens", location: "Sigiriya", coords: { lat: 7.9570, lng: 80.7603 } },
        { day: 3, title: "Minneriya Safari", description: "Elephant safari in Minneriya National Park - 'The Gathering'", location: "Minneriya", coords: { lat: 8.0299, lng: 80.8836 } },
        { day: 4, title: "Kandy Cultural City", description: "Temple of the Tooth Relic and botanical gardens", location: "Kandy", coords: { lat: 7.2906, lng: 80.6337 } },
        { day: 5, title: "Tea Country Experience", description: "Tea plantation tours and factory visits in hill country", location: "Nuwara Eliya", coords: { lat: 6.9497, lng: 80.7891 } },
        { day: 6, title: "Yala Leopard Safari", description: "Full day safari in Yala - highest leopard density", location: "Yala", coords: { lat: 6.3724, lng: 81.5207 } },
        { day: 7, title: "Coastal Return", description: "Beach stop at Mirissa and return to Colombo", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } }
      ],
      "Cultural & Historical Sites": [
        { day: 1, title: "Colombo Heritage Tour", description: "Colonial architecture, temples, and local markets", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } },
        { day: 2, title: "Anuradhapura Ancient City", description: "Sacred city with ancient stupas and monasteries", location: "Anuradhapura", coords: { lat: 8.3114, lng: 80.4037 } },
        { day: 3, title: "Sigiriya & Dambulla", description: "Rock fortress and UNESCO cave temple complex", location: "Sigiriya", coords: { lat: 7.9570, lng: 80.7603 } },
        { day: 4, title: "Polonnaruwa Ruins", description: "Medieval capital with palace and Buddha statues", location: "Polonnaruwa", coords: { lat: 7.9403, lng: 81.0188 } },
        { day: 5, title: "Kandy Sacred City", description: "Temple of the Tooth, cultural dance show", location: "Kandy", coords: { lat: 7.2906, lng: 80.6337 } },
        { day: 6, title: "Galle Dutch Fort", description: "UNESCO World Heritage colonial architecture", location: "Galle", coords: { lat: 6.0329, lng: 80.2168 } },
        { day: 7, title: "Colombo & Departure", description: "National Museum, Gangaramaya Temple, shopping", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } }
      ],
      "Adventure & Sports": [
        { day: 1, title: "Kitulgala Rafting", description: "White water rafting on Kelani River rapids", location: "Kitulgala", coords: { lat: 6.9897, lng: 80.4177 } },
        { day: 2, title: "Ella Hiking Adventure", description: "Hike Little Adam's Peak and Ravana Falls", location: "Ella", coords: { lat: 6.8667, lng: 81.0467 } },
        { day: 3, title: "Nine Arch Bridge Trek", description: "Scenic train ride and bridge photography", location: "Ella", coords: { lat: 6.8667, lng: 81.0467 } },
        { day: 4, title: "Arugam Bay Surfing", description: "Surf lessons at world-class surf point", location: "Arugam Bay", coords: { lat: 6.8411, lng: 81.8364 } },
        { day: 5, title: "Water Sports Day", description: "Diving, snorkeling, and beach activities", location: "Arugam Bay", coords: { lat: 6.8411, lng: 81.8364 } },
        { day: 6, title: "Rock Climbing Sigiriya", description: "Climb ancient rock or hike Pidurangala", location: "Sigiriya", coords: { lat: 7.9570, lng: 80.7603 } },
        { day: 7, title: "Return Adventure", description: "Zip-lining or final activities and departure", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } }
      ],
      "Food & Local Experiences": [
        { day: 1, title: "Colombo Food Safari", description: "Street food tour, Pettah market, cooking class", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } },
        { day: 2, title: "Negombo Fish Market", description: "Early morning fish market and seafood cooking", location: "Negombo", coords: { lat: 7.2008, lng: 79.8358 } },
        { day: 3, title: "Spice Garden Tour", description: "Matale spice gardens and traditional recipes", location: "Matale", coords: { lat: 7.4675, lng: 80.6234 } },
        { day: 4, title: "Tea Estate Experience", description: "Tea factory tour, tasting, and high tea", location: "Nuwara Eliya", coords: { lat: 6.9497, lng: 80.7891 } },
        { day: 5, title: "Village Immersion", description: "Traditional village life, farming, local meals", location: "Hiriwadunna", coords: { lat: 8.0233, lng: 80.7167 } },
        { day: 6, title: "Coastal Cuisine", description: "Galle Fort restaurants and fresh seafood", location: "Galle", coords: { lat: 6.0329, lng: 80.2168 } },
        { day: 7, title: "Market & Departure", description: "Pettah market shopping and final meal", location: "Colombo", coords: { lat: 6.9271, lng: 79.8612 } }
      ]
    };

    return itineraries[interests] || itineraries["Cultural & Historical Sites"];
  };

  const handleGeneratePDF = () => {
    const itinerary = generateItinerary();
    const duration = answers.find(a => a.question.includes("How long"))?.answer || "7-10 days";
    const travelerType = answers.find(a => a.question.includes("type of traveler"))?.answer || "Solo traveler";
    
    alert(`Generating your personalized PDF itinerary!\n\nTrip Details:\n• Duration: ${duration}\n• Traveler Type: ${travelerType}\n• ${itinerary.length} days of adventure\n\nYour PDF will be ready for download shortly!`);
  };

  const handleCustomize = () => {
    setShowItinerary(false);
    setCurrentStep(0);
    setSelectedOption("");
  };

  // ITINERARY DISPLAY PAGE
  if (currentStep === questions.length && showItinerary) {
    const itinerary = generateItinerary();
    const centerLat = itinerary.reduce((sum, day) => sum + day.coords.lat, 0) / itinerary.length;
    const centerLng = itinerary.reduce((sum, day) => sum + day.coords.lng, 0) / itinerary.length;

    return (
      <section className="py-12 bg-[#2d5f4d] min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
                Your Personalized Sri Lanka Journey
              </h2>
              <p className="text-white/90 text-lg max-w-2xl mx-auto">
                We've crafted this {itinerary.length}-day adventure based on your unique preferences
              </p>
            </div>

            {/* Map Section */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-[#f97a1f]" size={28} />
                <h3 className="font-bold text-2xl text-gray-800">Your Route Map</h3>
              </div>
              <div className="bg-gray-100 rounded-xl overflow-hidden" style={{ height: "450px" }}>
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${centerLat},${centerLng}&zoom=7`}
                ></iframe>
              </div>
              <div className="mt-4 bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-orange-800 text-center">
                  This map shows the central region of your journey. Each destination is marked on your day-by-day itinerary below.
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Itinerary Timeline - Takes 2 columns */}
              <div className="lg:col-span-2 bg-white rounded-3xl shadow-2xl p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="text-[#f97a1f]" size={28} />
                  <h3 className="font-bold text-2xl text-gray-800">Day-by-Day Itinerary</h3>
                </div>
                <div className="space-y-5">
                  {itinerary.map((day, index) => (
                    <div key={index} className="flex gap-4 group">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 bg-[#f97a1f] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                          {day.day}
                        </div>
                        {index < itinerary.length - 1 && (
                          <div className="w-0.5 h-8 bg-orange-200 mx-auto mt-2"></div>
                        )}
                      </div>
                      <div className="flex-grow pb-4">
                        <div className="bg-gradient-to-br from-orange-50 to-green-50 rounded-xl p-5 border-l-4 border-[#f97a1f] hover:shadow-md transition-shadow">
                          <h4 className="font-bold text-lg text-gray-800 mb-2">{day.title}</h4>
                          <p className="text-gray-600 mb-3 leading-relaxed">{day.description}</p>
                          <div className="flex items-center gap-2 text-[#f97a1f] font-medium">
                            <MapPin size={16} />
                            <span className="text-sm">{day.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trip Summary - Takes 1 column */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 sticky top-4">
                  <div className="flex items-center gap-3 mb-6">
                    <Users className="text-[#f97a1f]" size={28} />
                    <h3 className="font-bold text-2xl text-gray-800">Trip Summary</h3>
                  </div>
                  <div className="space-y-4">
                    {answers.map((answer, index) => (
                      <div key={index} className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-lg p-4 border border-gray-100">
                        <p className="text-xs text-gray-500 mb-1 uppercase font-semibold tracking-wide">{answer.question}</p>
                        <p className="font-semibold text-gray-800">{answer.answer}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quick Stats */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-orange-50 rounded-lg p-4 text-center">
                        <Calendar className="text-[#f97a1f] mx-auto mb-2" size={24} />
                        <p className="text-2xl font-bold text-[#f97a1f]">{itinerary.length}</p>
                        <p className="text-xs text-gray-600">Days</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4 text-center">
                        <MapPin className="text-[#2d5f4d] mx-auto mb-2" size={24} />
                        <p className="text-2xl font-bold text-[#2d5f4d]">{new Set(itinerary.map(d => d.location)).size}</p>
                        <p className="text-xs text-gray-600">Destinations</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="font-bold text-xl text-gray-800 mb-6 text-center">Ready to Start Your Adventure?</h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleGeneratePDF}
                  className="bg-[#f97a1f] hover:bg-[#e66a0f] text-white px-10 py-7 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Generate PDF Itinerary
                </Button>
                <Button
                  onClick={handleCustomize}
                  variant="outline"
                  className="bg-white hover:bg-[#f97a1f] text-[#f97a1f] hover:text-white px-10 py-7 text-lg font-semibold border-2 border-[#f97a1f] rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Customize Your Options
                </Button>
                <Button
                  onClick={() => {
                    setShowItinerary(false);
                    setCurrentStep(0);
                    setAnswers([]);
                    setSelectedOption("");
                    if (onClose) onClose();
                  }}
                  variant="outline"
                  className="bg-white hover:bg-[#f97a1f] text-[#f97a1f] hover:text-white px-10 py-7 text-lg font-semibold border-2 border-[#f97a1f] rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Return to Home
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // THANK YOU PAGE
  if (currentStep === questions.length) {
    return (
      <section className="py-20 bg-[#2d5f4d] min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <Check className="text-green-600" size={48} />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Thank You!
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                We've received your preferences and are excited to help plan your Sri Lankan adventure!
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-green-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-xl mb-4 text-gray-800 flex items-center gap-2">
                <Check className="text-[#f97a1f]" size={24} />
                Your Preferences
              </h3>
              <div className="space-y-3">
                {answers.map((answer, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border-l-4 border-[#f97a1f]">
                    <p className="text-xs text-gray-500 mb-1 uppercase font-semibold tracking-wide">{answer.question}</p>
                    <p className="font-semibold text-gray-800">{answer.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => setShowItinerary(true)}
                className="flex-1 bg-[#f97a1f] hover:bg-[#e66a0f] text-white px-8 py-7 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Generate Itinerary
              </Button>
              <Button 
                onClick={() => {
                  setCurrentStep(0);
                  setAnswers([]);
                  setSelectedOption("");
                  if (onClose) {
                    onClose();
                  }
                }}
                variant="outline"
                className="flex-1 bg-white hover:bg-[#f97a1f] text-[#f97a1f] hover:text-white px-8 py-7 text-lg font-semibold border-2 border-[#f97a1f] rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Return to Home
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // QUESTIONNAIRE PAGE
  return (
    <section className="py-20 bg-[#2d5f4d] min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <p className="text-white/90 font-semibold mb-3 tracking-wide text-sm uppercase">Plan Your Trip</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Let's Create Your Perfect Journey
            </h2>
            <p className="text-white/90 text-lg">
              Answer a few questions to help us personalize your Sri Lankan adventure
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-medium text-sm">Question {currentStep + 1} of {questions.length}</span>
              <span className="text-white font-medium text-sm">{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-[#f97a1f] transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-6">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-800 mb-8">
              {questions[currentStep].question}
            </h3>

            <div className="space-y-3">
              {questions[currentStep].options.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedOption(option)}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                    selectedOption === option
                      ? "border-[#f97a1f] bg-orange-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-orange-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-800 font-medium text-lg">{option}</span>
                    {selectedOption === option && (
                      <div className="w-7 h-7 rounded-full bg-[#f97a1f] flex items-center justify-center shadow-lg">
                        <Check className="text-white" size={18} />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center gap-4">
            <Button
              onClick={handleBack}
              disabled={currentStep === 0}
              variant="outline"
              className="bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 disabled:opacity-50 px-6 py-6 rounded-xl font-semibold"
            >
              <ChevronLeft size={20} className="mr-2" />
              Back
            </Button>

            {currentStep === questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={!selectedOption}
                className="bg-[#f97a1f] hover:bg-[#e66a0f] text-white px-10 py-6 rounded-xl font-semibold shadow-lg"
              >
                Submit
                <Check size={20} className="ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!selectedOption}
                className="bg-[#f97a1f] hover:bg-[#e66a0f] text-white px-10 py-6 rounded-xl font-semibold shadow-lg"
              >
                Next
                <ChevronRight size={20} className="ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TravelQuestionnaire;