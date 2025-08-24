import { Button } from "@/components/ui/button";

interface HeroProps {
  onOpenCallback?: () => void;
}

export default function Hero({ onOpenCallback }: HeroProps) {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-20 min-h-screen flex items-center relative">
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-10"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      
      <div className="container mx-auto px-6 z-20 relative">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your 
            <span className="text-warm-gold"> Space</span>
            <br />Into Something
            <span className="text-sage"> Extraordinary</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Serene Spaces brings premium interior design to Odisha. Founded by Bishwas & Bibek Pattnaik, 
            we create beautiful, functional spaces that reflect your unique style and personality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={scrollToPortfolio}
              className="bg-warm-gold text-white px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition-all transform hover:scale-105"
              data-testid="button-explore-designs"
            >
              Explore Our Designs
            </Button>
            <Button 
              onClick={onOpenCallback}
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-gray-800 transition-all bg-transparent"
              data-testid="button-free-consultation"
            >
              Get Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
