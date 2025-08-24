import { useState, useEffect } from "react";
import { Menu, X, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onOpenCallback?: () => void;
}

export default function Header({ onOpenCallback }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white shadow-md'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-terracotta to-burnt-orange rounded-lg flex items-center justify-center">
              <Home className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-earthy-brown">Serene Spaces</h1>
              <p className="text-sm text-sage-green">Bohemian Interior Design</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-gray-700 hover:text-terracotta transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="text-gray-700 hover:text-terracotta transition-colors"
              data-testid="nav-portfolio"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('case-studies')} 
              className="text-gray-700 hover:text-terracotta transition-colors"
              data-testid="nav-case-studies"
            >
              Case Studies
            </button>
            <button 
              onClick={() => scrollToSection('consultation')} 
              className="text-gray-700 hover:text-terracotta transition-colors"
              data-testid="nav-consultation"
            >
              Consultation
            </button>
            <button 
              onClick={() => scrollToSection('cost-calculator')} 
              className="text-gray-700 hover:text-terracotta transition-colors"
              data-testid="nav-calculator"
            >
              Calculator
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-gray-700 hover:text-terracotta transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Button 
              onClick={onOpenCallback}
              className="bg-terracotta text-white hover:bg-burnt-orange transition-colors"
              data-testid="button-request-callback"
            >
              Book Now
            </Button>
          </div>
          
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4 mt-4">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-gray-700 hover:text-terracotta transition-colors text-left"
                data-testid="nav-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')} 
                className="text-gray-700 hover:text-terracotta transition-colors text-left"
                data-testid="nav-mobile-portfolio"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection('case-studies')} 
                className="text-gray-700 hover:text-terracotta transition-colors text-left"
                data-testid="nav-mobile-case-studies"
              >
                Case Studies
              </button>
              <button 
                onClick={() => scrollToSection('consultation')} 
                className="text-gray-700 hover:text-terracotta transition-colors text-left"
                data-testid="nav-mobile-consultation"
              >
                Consultation
              </button>
              <button 
                onClick={() => scrollToSection('cost-calculator')} 
                className="text-gray-700 hover:text-terracotta transition-colors text-left"
                data-testid="nav-mobile-calculator"
              >
                Calculator
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-gray-700 hover:text-terracotta transition-colors text-left"
                data-testid="nav-mobile-contact"
              >
                Contact
              </button>
              <Button 
                onClick={onOpenCallback}
                className="bg-terracotta text-white hover:bg-burnt-orange transition-colors w-full"
                data-testid="button-mobile-request-callback"
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
