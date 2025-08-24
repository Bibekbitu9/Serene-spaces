import { Button } from "@/components/ui/button";
import { Cog, Bolt, CheckCircle } from "lucide-react";

export default function Manufacturing() {
  const equipment = [
    {
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Precision CNC Machine",
      description: "High-precision cutting and carving"
    },
    {
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Edge Banding Machine",
      description: "Professional finishing for panels"
    },
    {
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Panel Saw",
      description: "Precise cutting of large panels"
    },
    {
      image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Laminating Press",
      description: "High-pressure lamination system"
    },
    {
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Spray Finishing Booth",
      description: "Professional coating and finishing"
    },
    {
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Assembly Workstation",
      description: "Precision assembly and quality control"
    }
  ];

  const workshopImages = [
    {
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      title: "Skilled Craftsmen",
      description: "Expert artisans bringing designs to life"
    },
    {
      image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      title: "Quality Control",
      description: "Rigorous inspection ensures perfection"
    },
    {
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      title: "Modern Facility",
      description: "State-of-the-art workshop environment"
    },
    {
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      title: "Final Assembly",
      description: "Careful assembly and packaging process"
    }
  ];

  const scheduleFactoryVisit = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="manufacturing" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">Artisan Craftsmanship & Manufacturing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our workshop combines traditional craftsmanship with modern techniques to create beautiful, sustainable bohemian furniture using natural materials and artisan skills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Sustainable Craftsmanship</h3>
            <p className="text-lg text-gray-600 mb-6">
              Our artisan workshop in Badli, Bhawanipatna blends traditional woodworking techniques with modern tools. Skilled craftsmen with decades of experience create each piece by hand, using sustainable materials and time-honored methods.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-terracotta rounded-lg flex items-center justify-center">
                  <Cog className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Handcrafted Precision</h4>
                  <p className="text-gray-600">Traditional techniques meet modern precision tools</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-sage-green rounded-lg flex items-center justify-center">
                  <Bolt className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Sustainable Materials</h4>
                  <p className="text-gray-600">Reclaimed wood, natural fibers, and eco-friendly finishes</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-earthy-brown rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Artisan Quality</h4>
                  <p className="text-gray-600">Each piece hand-finished with attention to detail</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern manufacturing facility with CNC machines" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Manufacturing Equipment Gallery */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Artisan Tools & Equipment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="group cursor-pointer transform transition-all hover:scale-105">
                <div className="relative overflow-hidden rounded-xl">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <h4 className="text-white text-lg font-semibold">{item.title}</h4>
                  </div>
                </div>
                <h4 className="text-lg font-semibold mt-3 text-gray-800">{item.title}</h4>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Workshop Images */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Behind The Scenes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workshopImages.map((item, index) => (
              <div key={index} className="relative overflow-hidden rounded-xl">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <h4 className="text-white text-xl font-semibold">{item.title}</h4>
                  <p className="text-gray-200">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-terracotta to-burnt-orange rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Visit Our Artisan Workshop</h3>
            <p className="text-xl mb-6">Experience the magic of traditional craftsmanship and see how we create beautiful, sustainable boho furniture by hand.</p>
            <Button 
              onClick={scheduleFactoryVisit}
              className="bg-white text-terracotta hover:bg-soft-beige transition-colors font-semibold"
              data-testid="button-schedule-factory-visit"
            >
              Schedule Workshop Visit
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
