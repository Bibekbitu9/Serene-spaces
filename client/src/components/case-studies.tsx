import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Clock, DollarSign, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CaseStudies() {
  const [currentCase, setCurrentCase] = useState(0);

  const caseStudies = [
    {
      title: "Modern Kitchen Transformation",
      location: "Bhubaneswar, Odisha",
      client: "The Sharma Family",
      duration: "6 weeks",
      budget: "₹4.5 Lakh",
      area: "180 sq ft",
      challenge: "Transform a cramped, outdated kitchen into a functional modern space with natural materials and warm earth tones.",
      solution: "We opened up the space by removing a non-load bearing wall, added custom terracotta backsplash, natural wood cabinets, and brass fixtures to create a warm, inviting modern kitchen.",
      beforeImage: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: [
        "Custom terracotta tile backsplash",
        "Reclaimed wood open shelving",
        "Brass and copper fixtures",
        "Natural stone countertops",
        "Hanging macrame planters",
        "Warm LED lighting system"
      ],
      testimonial: {
        text: "Our kitchen went from being the least favorite room to the heart of our home. The natural design perfectly reflects our lifestyle!",
        author: "Priya Sharma"
      }
    },
    {
      title: "Elegant Bedroom Sanctuary",
      location: "Cuttack, Odisha",
      client: "Rajesh & Meera Patel",
      duration: "4 weeks",
      budget: "₹3.2 Lakh",
      area: "220 sq ft",
      challenge: "Create a peaceful, elegant bedroom retreat with natural textures and calming earth tones for better sleep and relaxation.",
      solution: "We introduced a neutral color palette with terracotta accents, natural fiber textiles, low wooden furniture, and abundant plants to create a serene natural sanctuary.",
      beforeImage: "https://images.unsplash.com/photo-1582037928769-181f2644ecb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: [
        "Low platform bed with natural wood",
        "Jute and cotton textile layers",
        "Living wall with air-purifying plants",
        "Himalayan salt lamp lighting",
        "Handwoven rattan furniture",
        "Natural fiber area rugs"
      ],
      testimonial: {
        text: "The bedroom transformation exceeded our dreams. It's our personal oasis where we love to unwind every evening.",
        author: "Meera Patel"
      }
    },
    {
      title: "Modern Living Room Makeover",
      location: "Puri, Odisha",
      client: "The Das Family",
      duration: "5 weeks",
      budget: "₹6.8 Lakh",
      area: "320 sq ft",
      challenge: "Transform a formal, sterile living room into a cozy, eclectic modern space perfect for family gatherings and entertaining.",
      solution: "We created distinct seating areas using low furniture, layered textiles, and natural materials while incorporating vibrant artwork and plants for that perfect natural vibe.",
      beforeImage: "https://images.unsplash.com/photo-1588471980726-8346cb477a33?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      afterImage: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: [
        "Low-seating arrangement with floor cushions",
        "Layered vintage and modern rugs",
        "Gallery wall with local artwork",
        "Natural wood coffee tables",
        "Hanging swing chair",
        "Indoor plant jungle corner"
      ],
      testimonial: {
        text: "Our living room is now the perfect blend of comfort and style. Friends always comment on how welcoming and unique it feels.",
        author: "Anita Das"
      }
    }
  ];

  const nextCase = () => {
    setCurrentCase((prev) => (prev + 1) % caseStudies.length);
  };

  const prevCase = () => {
    setCurrentCase((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const currentStudy = caseStudies[currentCase];

  return (
    <section id="case-studies" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">
            Project Case Studies
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our detailed project transformations and see how we bring interior design dreams to life across Odisha.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Case Study Header */}
          <div className="bg-gradient-to-r from-terracotta to-burnt-orange rounded-2xl p-8 text-white mb-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-3xl font-bold mb-2">{currentStudy.title}</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {currentStudy.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {currentStudy.client}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={prevCase}
                  className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                  data-testid="button-prev-case"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextCase}
                  className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                  data-testid="button-next-case"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white/20 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">Duration</span>
                </div>
                <span className="font-semibold">{currentStudy.duration}</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <DollarSign className="w-4 h-4 mr-2" />
                  <span className="text-sm">Budget</span>
                </div>
                <span className="font-semibold">{currentStudy.budget}</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">Area</span>
                </div>
                <span className="font-semibold">{currentStudy.area}</span>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <span className="text-sm block mb-2">Case Study</span>
                <span className="font-semibold">{currentCase + 1} of {caseStudies.length}</span>
              </div>
            </div>
          </div>

          {/* Before & After Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="relative">
              <div className="absolute top-4 left-4 bg-earthy-brown text-white px-3 py-1 rounded-lg text-sm font-semibold z-10">
                BEFORE
              </div>
              <img
                src={currentStudy.beforeImage}
                alt="Before transformation"
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>
            <div className="relative">
              <div className="absolute top-4 left-4 bg-sage-green text-white px-3 py-1 rounded-lg text-sm font-semibold z-10">
                AFTER
              </div>
              <img
                src={currentStudy.afterImage}
                alt="After transformation"
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-2xl font-bold text-earthy-brown mb-4">The Challenge</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {currentStudy.challenge}
              </p>

              <h4 className="text-2xl font-bold text-earthy-brown mb-4">Our Solution</h4>
              <p className="text-gray-600 leading-relaxed">
                {currentStudy.solution}
              </p>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-earthy-brown mb-4">Key Features</h4>
              <ul className="space-y-3 mb-6">
                {currentStudy.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-sage-green rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="bg-warm-cream rounded-xl p-6">
                <h5 className="font-semibold text-earthy-brown mb-3">Client Testimonial</h5>
                <p className="text-gray-600 italic mb-3">
                  "{currentStudy.testimonial.text}"
                </p>
                <p className="text-sage-green font-semibold">
                  — {currentStudy.testimonial.author}
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <h4 className="text-2xl font-bold text-earthy-brown mb-4">
              Ready for Your Own Transformation?
            </h4>
            <p className="text-gray-600 mb-6">
              Let's create your unique dream sanctuary. Start with a free consultation today.
            </p>
            <Button 
              onClick={() => {
                const consultationElement = document.getElementById('consultation');
                if (consultationElement) {
                  consultationElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-sage-green to-deep-forest text-white px-8 py-4 text-lg font-semibold hover:from-deep-forest hover:to-sage-green transition-all transform hover:scale-105"
              data-testid="button-start-consultation"
            >
              Book Your Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}