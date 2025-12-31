import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-dark relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-elegant animate-fade-up">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ready to start your Sri Lankan adventure? Send us a message and we'll get back to you within 24 hours.
              </p>

              <form className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Your Name" 
                    className="h-12 bg-secondary border-border focus:border-accent focus:ring-accent rounded-xl"
                  />
                  <Input 
                    type="tel"
                    placeholder="Phone Number" 
                    className="h-12 bg-secondary border-border focus:border-accent focus:ring-accent rounded-xl"
                  />
                </div>

                <Input 
                  type="email"
                  placeholder="Email Address" 
                  className="h-12 bg-secondary border-border focus:border-accent focus:ring-accent rounded-xl"
                />

                <Input 
                  placeholder="Subject" 
                  className="h-12 bg-secondary border-border focus:border-accent focus:ring-accent rounded-xl"
                />

                <Textarea 
                  placeholder="Tell us about your dream trip..."
                  rows={5}
                  className="bg-secondary border-border focus:border-accent focus:ring-accent rounded-xl resize-none"
                />

                <Button variant="accent" size="xl" className="w-full group">
                  Send Message
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-6 animate-fade-up animation-delay-100">
              {/* Contact Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                    <Phone size={20} className="text-accent-foreground" />
                  </div>
                  <p className="text-primary-foreground/60 text-sm mb-1">Call us</p>
                  <p className="text-primary-foreground font-semibold">+94 777 325 515</p>
                  <p className="text-primary-foreground font-semibold">+94 112 577 285</p>
                </div>
                
                <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                    <Mail size={20} className="text-accent-foreground" />
                  </div>
                  <p className="text-primary-foreground/60 text-sm mb-1">Email us</p>
                  <p className="text-primary-foreground font-semibold text-sm">clientservice@lanka-vacations.com</p>
                </div>
                
                <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                    <MapPin size={20} className="text-accent-foreground" />
                  </div>
                  <p className="text-primary-foreground/60 text-sm mb-1">Visit us</p>
                  <p className="text-primary-foreground font-semibold text-sm">43 St Anthony's Mawatha, Colombo 00300</p>
                </div>
                
                <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10">
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                    <Clock size={20} className="text-accent-foreground" />
                  </div>
                  <p className="text-primary-foreground/60 text-sm mb-1">Working hours</p>
                  <p className="text-primary-foreground font-semibold text-sm">Mon - Sat: 9AM - 6PM</p>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-3xl overflow-hidden shadow-elegant h-[300px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7986545369365!2d79.85396007496856!3d6.914682993082055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259651b1e8c6f%3A0x5e0c8c5e5e5e5e5e!2s43%20St%20Anthony's%20Mawatha%2C%20Colombo%2000300%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1234567890123!5m2!1sen!2slk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lanka Vacations Location"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
