import { Home, Facebook, Instagram, Youtube, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-warm-gold to-sage rounded-lg flex items-center justify-center">
                <Home className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Serene Spaces</h3>
                <p className="text-sm text-gray-400">Interior Design Studio</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Creating beautiful, functional spaces that reflect your unique style. Founded by Bishwas & Bibek Pattnaik in Odisha.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-warm-gold rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-warm-gold rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-warm-gold rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
                data-testid="link-youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-warm-gold rounded-lg flex items-center justify-center hover:bg-yellow-500 transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-kitchen"
                >
                  Kitchen Design
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-bedroom"
                >
                  Bedroom Interior
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-living-room"
                >
                  Living Room Design
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-foyer"
                >
                  Foyer & Entrance
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('manufacturing')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-manufacturing"
                >
                  Custom Manufacturing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-consultation"
                >
                  Design Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-portfolio"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('quiz')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-quiz"
                >
                  Design Quiz
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('manufacturing')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-manufacturing-nav"
                >
                  Manufacturing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="text-gray-300 hover:text-warm-gold transition-colors text-left"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-warm-gold transition-colors" data-testid="footer-link-about">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-warm-gold mt-1 w-5 h-5" />
                <div>
                  <p className="text-gray-300">Badli, Bhawanipatna</p>
                  <p className="text-gray-300">Odisha, 766001</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-warm-gold w-5 h-5" />
                <p className="text-gray-300">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-warm-gold w-5 h-5" />
                <p className="text-gray-300">info@serenespaces.com</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="text-warm-gold mt-1 w-5 h-5" />
                <div>
                  <p className="text-gray-300">Mon-Sat: 9 AM - 7 PM</p>
                  <p className="text-gray-300">Sunday: 10 AM - 5 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 mb-4 md:mb-0">
              © 2024 Serene Spaces. All rights reserved. Designed with ❤️ in Odisha.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-warm-gold transition-colors" data-testid="footer-link-privacy">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-warm-gold transition-colors" data-testid="footer-link-terms">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-warm-gold transition-colors" data-testid="footer-link-sitemap">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
