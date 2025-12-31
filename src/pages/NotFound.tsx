import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* 404 Number */}
        <h1 className="text-8xl md:text-9xl font-serif font-bold text-accent mb-4 animate-fade-up">
          404
        </h1>
        
        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-foreground mb-4 animate-fade-up animation-delay-100">
          Page Not Found
        </h2>
        <p className="text-primary-foreground/70 text-lg mb-8 animate-fade-up animation-delay-200">
          The page you're looking for seems to have wandered off on its own adventure. 
          Let's get you back on track.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animation-delay-300">
          <Button variant="hero" size="lg" asChild>
            <a href="/">
              <Home size={18} />
              Go Home
            </a>
          </Button>
          <Button variant="glass" size="lg" onClick={() => window.history.back()}>
            <ArrowLeft size={18} />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
