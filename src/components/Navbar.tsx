import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, LogIn, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const { user, signOut } = useAuth();

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Explore", href: "#explore" },
    { label: "Tours", href: "#tours" },
    { label: "Destinations", href: "#destinations" },
    { label: "Plan Your Trip", href: "#plan" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-background/95 backdrop-blur-md shadow-elegant" 
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-3 group">
              <div className="relative">
                <img 
                  src="/favicon.ico" 
                  alt="Lanka Vacations Logo" 
                  className="w-12 h-12 lg:w-14 lg:h-14 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-2xl lg:text-3xl font-serif font-bold transition-colors duration-300 ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  }`}
                >
                  Lanka Vacations
                </span>
                <span className={`text-xs font-medium tracking-widest uppercase ${
                  isScrolled ? "text-accent" : "text-accent"
                }`}>
                  Luxury Travel Since 2024
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-accent/10 ${
                    isScrolled 
                      ? "text-foreground hover:text-accent" 
                      : "text-primary-foreground/90 hover:text-primary-foreground"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              {/* Theme Toggle */}
              <ThemeToggle isScrolled={isScrolled} />

              {/* Auth Button */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant={isScrolled ? "outline" : "glass"}
                      size="sm"
                      className="ml-2"
                    >
                      <User size={16} className="mr-2" />
                      Account
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem className="text-muted-foreground text-xs">
                      {user.email}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => signOut()} className="text-destructive cursor-pointer">
                      <LogOut size={16} className="mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/auth">
                  <Button
                    variant={isScrolled ? "accent" : "glass"}
                    size="sm"
                    className="ml-2"
                  >
                    <LogIn size={16} className="mr-2" />
                    Sign In
                  </Button>
                </Link>
              )}

              <Button
                variant={isScrolled ? "outline" : "glass"}
                size="sm"
                onClick={() => setIsInfoOpen(!isInfoOpen)}
                className="ml-2"
              >
                {isInfoOpen ? <X size={18} /> : <Menu size={18} />}
                <span className="ml-1">Info</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden gap-2">
              <ThemeToggle isScrolled={isScrolled} />
              <Button
                variant="ghost"
                size="icon"
                className={`${
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 bg-gradient-to-b from-background via-background to-secondary/50 transition-transform duration-500 lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Fixed Header */}
          <div className="flex justify-between items-center p-6 border-b border-border/50 bg-background/80 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <img 
                src="/favicon.ico" 
                alt="Lanka Vacations Logo" 
                className="w-10 h-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-foreground">
                  Lanka Vacations
                </span>
                <span className="text-xs text-accent font-medium tracking-wider">
                  Luxury Travel
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-accent/10 hover:text-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={24} />
            </Button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <nav className="p-6 space-y-1">
              {navItems.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between text-xl font-serif text-foreground py-4 px-4 rounded-xl hover:bg-accent/10 hover:text-accent transition-all duration-300 animate-fade-up group"
                  style={{ animationDelay: `${idx * 50}ms` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </a>
              ))}
            </nav>

            {/* Featured Section */}
            <div className="px-6 py-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border/50">
                <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">Featured Destination</p>
                <p className="font-serif text-lg text-foreground mb-1">Sigiriya Rock Fortress</p>
                <p className="text-sm text-muted-foreground">Explore the ancient wonder</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="px-6 py-4 space-y-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Quick Links</p>
              <div className="grid grid-cols-2 gap-3">
                <a href="#tours" onClick={() => setIsMenuOpen(false)} className="p-3 rounded-xl bg-secondary/50 hover:bg-accent/10 transition-colors text-center">
                  <span className="text-sm font-medium text-foreground">Popular Tours</span>
                </a>
                <a href="#plan" onClick={() => setIsMenuOpen(false)} className="p-3 rounded-xl bg-secondary/50 hover:bg-accent/10 transition-colors text-center">
                  <span className="text-sm font-medium text-foreground">Plan Trip</span>
                </a>
              </div>
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="p-6 border-t border-border/50 bg-background/80 backdrop-blur-sm space-y-4">
            {/* Mobile Auth */}
            {user ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    signOut();
                    setIsMenuOpen(false);
                  }}
                >
                  <LogOut size={16} className="mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                <Button variant="accent" className="w-full" size="lg">
                  <LogIn size={16} className="mr-2" />
                  Sign In / Create Account
                </Button>
              </Link>
            )}

            <div className="flex items-center justify-center gap-6 pt-2">
              <a href="tel:+94777325515" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors text-sm">
                <Phone size={16} />
                <span>Call Us</span>
              </a>
              <span className="text-border">|</span>
              <a href="mailto:clientservice@lanka-vacations.com" className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors text-sm">
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Info Sidebar */}
      <div
        className={`fixed top-0 right-0 w-full md:w-96 h-screen bg-card shadow-2xl z-50 transform transition-transform duration-500 ${
          isInfoOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-end mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsInfoOpen(false)}
            >
              <X size={24} />
            </Button>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
              Lanka Vacations
            </h2>
            <p className="text-accent text-sm font-medium mb-6">Luxury Travel Experiences</p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Established in 2024, Lanka Vacations crafts unforgettable Sri Lankan journeys. 
              From pristine beaches to ancient temples, we curate experiences that transform 
              travelers into storytellers.
            </p>

            <div className="space-y-4">
              <a href="tel:+94777325515" className="flex items-center space-x-4 p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Phone size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Call us</p>
                  <p className="font-medium text-foreground">+94 777 325 515</p>
                </div>
              </a>
              
              <a href="mailto:clientservice@lanka-vacations.com" className="flex items-center space-x-4 p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Mail size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email us</p>
                  <p className="font-medium text-foreground text-sm">clientservice@lanka-vacations.com</p>
                </div>
              </a>
              
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-secondary">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Visit us</p>
                  <p className="font-medium text-foreground text-sm">43 St Anthony's Mawatha, Colombo</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <Button variant="accent" className="w-full" size="lg">
              Book Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isInfoOpen && (
        <div 
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
          onClick={() => setIsInfoOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;