import { useState, useEffect } from "react";
import { Menu, X, Search, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/lanka-vacation-official-logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // mobile menu
  const [isScrolled, setIsScrolled] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false); // desktop info toggle
  const [isSearchOpen, setIsSearchOpen] = useState(false); // desktop search

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Explore Sri Lanka", href: "#explore" },
    { label: "Tours", href: "#tours" },
    { label: "Accommodation", href: "#accommodation" },
    { label: "Getting Around", href: "#getting-around" },
    { label: "About Us", href: "#about" },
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-3">
              <div className="w-20 h-20 flex items-center justify-center">
                <img
                  src={Logo}
                  alt="Lanka Vacations Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-2xl lg:text-3xl font-serif font-bold transition-colors ${
                    isScrolled ? "text-foreground" : "text-white"
                  }`}
                >
                  Lanka Vacations
                </span>
                <span className="text-sm text-accent font-medium tracking-wide">
                  since 2024
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium hover:text-accent transition-colors ${
                    isScrolled ? "text-foreground" : "text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              {/* Desktop Search Button */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`p-2 text-white hover:text-accent transition-colors`}
                  style={{ backgroundColor: "transparent" }}
                >
                  <Search size={20} />
                </Button>

                {isSearchOpen && (
                  <div
                    className={`absolute top-12 right-0 w-64 bg-white p-4 rounded shadow-xl z-50 transform transition-transform duration-300 ${
                      isSearchOpen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-1/2 opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <input
                        type="text"
                        placeholder="Search..."
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-accent"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsSearchOpen(false)}
                        className="ml-2 text-gray-700 hover:text-accent transition-colors"
                        style={{ backgroundColor: "transparent" }}
                      >
                        <X size={20} />
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Desktop Info Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsInfoOpen(!isInfoOpen)}
                className="bg-orange-500 hover:bg-orange-600 text-white p-2"
                style={{ borderRadius: 0 }}
              >
                {isInfoOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className={`lg:hidden text-white hover:text-accent transition-colors`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ backgroundColor: "transparent" }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>

          {/* Mobile Fullscreen Menu */}
          {isMenuOpen && (
            <div className="fixed inset-0 z-50 bg-white flex flex-col h-screen p-6 overflow-y-auto">
              <div className="flex justify-end mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-accent transition-colors"
                  style={{ backgroundColor: "transparent" }}
                >
                  <X size={24} />
                </Button>
              </div>

              <div className="flex flex-col space-y-6">
                {/* Navigation Links */}
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-lg font-medium text-foreground hover:text-accent transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}

                {/* Company Info Section */}
                <div className="pt-6 border-t border-border">
                  <h3 className="text-xl font-bold mb-3">Lanka Vacations (Pvt) Ltd.</h3>
                  <p className="text-lg leading-relaxed text-foreground mb-4">
                    Established in 1984, Lanka Vacations acts as a Destination Management company to meet every client need. We offer day excursions, cultural, nature & wildlife tours, as well as tailor-made itineraries.
                  </p>
                  <div className="flex flex-col space-y-3">
                    <a
                      href="tel:+94777325515"
                      className="flex items-center space-x-3 hover:text-accent transition-colors"
                    >
                      <Phone size={20} className="text-accent" />
                      <span className="text-lg">+94 777 325 515</span>
                    </a>
                    <a
                      href="mailto:clientservice@lanka-vacations.com"
                      className="flex items-center space-x-3 hover:text-accent transition-colors"
                    >
                      <Mail size={20} className="text-accent" />
                      <span className="text-lg">clientservice@lanka-vacations.com</span>
                    </a>
                    <a
                      href="#company-info"
                      className="text-lg font-medium text-foreground hover:text-accent transition-colors mt-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      View Full Company Info
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Desktop Fullscreen Info Box */}
          <div
            className={`fixed top-0 right-0 w-full lg:w-1/3 h-screen bg-white shadow-xl z-50 transform transition-transform duration-500 ${
              isInfoOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-end mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsInfoOpen(false)}
                  className="text-gray-700 hover:text-accent transition-colors"
                  style={{ backgroundColor: "transparent" }}
                >
                  <X size={24} />
                </Button>
              </div>

              {/* Big Logo */}
              <div className="w-32 h-32 mb-4 flex items-center justify-center mx-auto">
                <img
                  src={Logo}
                  alt="Lanka Vacations Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
                Lanka Vacations (Pvt) Ltd.
              </h2>
              <p className="text-lg leading-relaxed text-foreground mb-4 flex-1 overflow-y-auto text-center">
                Established in 1984, Lanka Vacations acts as a Destination Management company to meet every client need. We offer day excursions, cultural, nature & wildlife tours, as well as tailor-made itineraries.
              </p>
              <div className="flex flex-col space-y-3">
                <a
                  href="tel:+94777325515"
                  className="flex items-center space-x-3 text-foreground hover:text-accent transition-colors text-lg"
                >
                  <Phone size={20} />
                  <span>+94 777 325 515</span>
                </a>
                <a
                  href="mailto:clientservice@lanka-vacations.com"
                  className="flex items-center space-x-3 text-foreground hover:text-accent transition-colors text-lg"
                >
                  <Mail size={20} />
                  <span>clientservice@lanka-vacations.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
