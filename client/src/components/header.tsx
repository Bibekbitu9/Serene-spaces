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
            <div className="w-10 h-10 bg-gradient-to-r from-navy to-sage rounded-lg flex items-center justify-center">
              <Home className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-navy">Serene Spaces</h1>
              <p className="text-sm text-gray-500">Interior Design Studio</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-gray-700 hover:text-navy transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className="text-gray-700 hover:text-navy transition-colors"
              data-testid="nav-portfolio"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('quiz')} 
              className="text-gray-700 hover:text-navy transition-colors"
              data-testid="nav-quiz"
            >
              Design Quiz
            </button>
            <button 
              onClick={() => scrollToSection('manufacturing')} 
              className="text-gray-700 hover:text-navy transition-colors"
              data-testid="nav-manufacturing"
            >
              Manufacturing
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-gray-700 hover:text-navy transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Button 
              onClick={onOpenCallback}
              className="bg-warm-gold text-white hover:bg-yellow-500 transition-colors"
              data-testid="button-request-callback"
            >
              Request Callback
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
                className="text-gray-700 hover:text-navy transition-colors text-left"
                data-testid="nav-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')} 
                className="text-gray-700 hover:text-navy transition-colors text-left"
                data-testid="nav-mobile-portfolio"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection('quiz')} 
                className="text-gray-700 hover:text-navy transition-colors text-left"
                data-testid="nav-mobile-quiz"
              >
                Design Quiz
              </button>
              <button 
                onClick={() => scrollToSection('manufacturing')} 
                className="text-gray-700 hover:text-navy transition-colors text-left"
                data-testid="nav-mobile-manufacturing"
              >
                Manufacturing
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-gray-700 hover:text-navy transition-colors text-left"
                data-testid="nav-mobile-contact"
              >
                Contact
              </button>
              <Button 
                onClick={onOpenCallback}
                className="bg-warm-gold text-white hover:bg-yellow-500 transition-colors w-full"
                data-testid="button-mobile-request-callback"
              >
                Request Callback
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
