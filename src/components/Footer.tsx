import Logo from "@/assets/lanka-vacation-official-logo.png";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary/95 text-primary-foreground border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-16 h-16 flex items-center justify-center">
                <img
                  src={Logo}
                  alt="Lanka Vacations Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-serif font-bold">Lanka Vacations</span>
                <span className="text-xs text-accent">Since 1984</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Your trusted travel concierge for unforgettable Sri Lankan experiences.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><a href="#explore" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Explore Sri Lanka</a></li>
              <li><a href="#getting-around" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Getting Around</a></li>
              <li><a href="#build-tour" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Build Your Tour</a></li>
              <li><a href="#about" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">About Us</a></li>
              <li><a href="#contact" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Discover</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Home</a></li>
              <li><a href="#accommodation" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Accommodation</a></li>
              <li><a href="#tours" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Tours</a></li>
              <li><a href="#events" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">Events</a></li>
            </ul>
          </div>

          {/* Connect with Us */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect with Us</h3>
            <div className="space-y-3 text-sm">
              <p className="text-primary-foreground/70">+94777325515</p>
              <p className="text-primary-foreground/70">+94112577285</p>
              <p className="text-primary-foreground/70">43 St Anthony's Mawatha,<br />Colombo 00300, Sri Lanka</p>
              <p className="text-primary-foreground/70">clientservice@lanka-vacations.com</p>
            </div>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 text-sm">
              © Copyright {currentYear} Lanka Vacations. All Rights Reserved. Powered By Project-V
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;