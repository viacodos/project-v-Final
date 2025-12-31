import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-beach.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <motion.img
          src={heroImage}
          alt="Sri Lanka tropical paradise"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.p
            className="text-accent font-medium mb-4 tracking-widest text-sm uppercase"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Discover Paradise
          </motion.p>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary-foreground mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Experience
            <span className="block text-accent">Sri Lanka</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Pristine beaches, ancient temples, lush tea plantations, and
            unforgettable adventures await.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* ROUTED BUTTON */}
            <Button variant="hero" size="xl" asChild>
              <Link to="/plan-your-travel">
                Start Planning
                <ChevronRight size={20} />
              </Link>
            </Button>

            <Button variant="glass" size="xl">
              <Play size={18} />
              Explore More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
