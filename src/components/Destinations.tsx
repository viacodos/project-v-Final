import beachImage from "@/assets/beach-scene.jpg";
import templeImage from "@/assets/temple-heritage.jpg";
import teaImage from "@/assets/tea-plantations.jpg";

const destinations = [
  {
    name: "Pristine Beaches",
    description: "Golden sands and crystal-clear waters",
    image: beachImage,
  },
  {
    name: "Ancient Heritage",
    description: "UNESCO World Heritage sites",
    image: templeImage,
  },
  {
    name: "Hill Country",
    description: "Lush tea plantations and cool climate",
    image: teaImage,
  },
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3 tracking-wide">EXPLORE MORE</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Top Destinations
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From coastal paradises to mountain retreats, discover the diverse beauty of Sri Lanka
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {destinations.map((destination, idx) => (
            <div 
              key={idx}
              className="group relative h-96 rounded-2xl overflow-hidden shadow-elegant cursor-pointer"
            >
              <img 
                src={destination.image} 
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {destination.name}
                </h3>
                <p className="text-white/90 text-lg">{destination.description}</p>
                <div className="mt-4 inline-block">
                  <span className="text-accent font-medium group-hover:translate-x-2 inline-block transition-transform">
                    Discover More →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
