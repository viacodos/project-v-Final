import { Button } from "@/components/ui/button";
import beachImage from "@/assets/beach-scene.jpg";

const WhySriLanka = () => {
  return (
    <section id="explore" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-accent font-medium mb-3 tracking-wide">DISCOVER THE ISLAND</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Why Sri Lanka?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                "Ayubowan", in the language of the Sinhalese people, means more than merely welcome; 
                it means that, while we greet you joyfully, we also express the wish "May you live long!."
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Sri Lanka is an island of infinite variety. Set like a jewelled pendant in the Indian Ocean, 
                from shining coast to mist-covered mountains and everything in-between.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                From tropical, soft-sand beaches and warm, inviting seas to breath taking mountain scenery, 
                tea covered slopes, ancient cities, fabled mines of precious gems, and wildlife conservation 
                reserves rich in unique, endemic wildlife.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl transition-all hover:scale-105">
                Explore Sri Lanka
              </Button>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img 
                  src={beachImage} 
                  alt="Beautiful Sri Lankan beach" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySriLanka;
