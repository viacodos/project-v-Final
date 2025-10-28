import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, MapPin } from "lucide-react";
import beachImage from "@/assets/beach-scene.jpg";
import templeImage from "@/assets/temple-heritage.jpg";
import teaImage from "@/assets/tea-plantations.jpg";

const tours = [
  {
    id: 1,
    title: "Coastal Paradise Tour",
    duration: "7 Days",
    image: beachImage,
    price: "$1,299",
    description: "Experience pristine beaches, water sports, and coastal cuisine",
    highlights: ["Beach Resorts", "Water Activities", "Seafood Tours"],
  },
  {
    id: 2,
    title: "Cultural Heritage Journey",
    duration: "5 Days",
    image: templeImage,
    price: "$999",
    description: "Discover ancient temples, royal palaces, and traditional crafts",
    highlights: ["Ancient Cities", "Temple Tours", "Cultural Shows"],
  },
  {
    id: 3,
    title: "Hill Country Adventure",
    duration: "6 Days",
    image: teaImage,
    price: "$1,149",
    description: "Explore tea plantations, misty mountains, and scenic train rides",
    highlights: ["Tea Estates", "Mountain Hiking", "Train Journey"],
  },
];

const PopularTours = () => {
  return (
    <section id="tours" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3 tracking-wide">CURATED EXPERIENCES</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Popular Retreats
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Handpicked tours showcasing the best of Sri Lanka's natural beauty and rich culture
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tours.map((tour) => (
            <Card key={tour.id} className="group overflow-hidden border-none shadow-elegant hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif text-2xl font-bold text-white mb-1">{tour.title}</h3>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">{tour.description}</p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground border-t border-b border-border py-3">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-accent" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-accent" />
                    <span>2-12 people</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <MapPin size={18} className="text-accent mt-1 flex-shrink-0" />
                    <div className="flex flex-wrap gap-2">
                      {tour.highlights.map((highlight, idx) => (
                        <span key={idx} className="text-sm text-muted-foreground">
                          {highlight}{idx < tour.highlights.length - 1 ? " •" : ""}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-2xl font-bold text-accent">{tour.price}</p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl transition-all"
          >
            View All Tours
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularTours;
