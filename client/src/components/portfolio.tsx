import { Button } from "@/components/ui/button";

interface PortfolioProps {
  onOpenCallback?: (category?: string) => void;
}

export default function Portfolio({ onOpenCallback }: PortfolioProps) {
  const kitchenDesigns = [
    {
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Modern Minimalist Kitchen",
      description: "Clean lines with premium materials"
    },
    {
      image: "https://images.unsplash.com/photo-1565538420870-da08ff96a207?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Contemporary Dark Kitchen",
      description: "Bold design with brass accents"
    },
    {
      image: "https://images.unsplash.com/photo-1556909114-b2b4fe7f6ac9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Rustic Farmhouse Kitchen",
      description: "Warm wood tones and natural textures"
    },
    {
      image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Luxury Island Kitchen",
      description: "Spacious design with premium finishes"
    },
    {
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Scandinavian Kitchen",
      description: "Light woods with Nordic simplicity"
    },
    {
      image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Industrial Kitchen",
      description: "Raw materials and urban aesthetics"
    }
  ];

  const bedroomDesigns = [
    {
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Serene Master Suite",
      description: "Calming neutrals with natural light"
    },
    {
      image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Modern Geometric Bedroom",
      description: "Bold patterns with contemporary flair"
    },
    {
      image: "https://images.unsplash.com/photo-1582037928769-181f2644ecb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Luxury Bedroom Suite",
      description: "Elegant furnishings and rich textures"
    },
    {
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Minimalist Retreat",
      description: "Pure simplicity and tranquility"
    },
    {
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Cozy Sanctuary",
      description: "Warm textures and intimate lighting"
    },
    {
      image: "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Statement Wall Bedroom",
      description: "Bold design with artistic elements"
    }
  ];

  const drawingRoomDesigns = [
    {
      image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Contemporary Living Space",
      description: "Open concept with modern furnishings"
    },
    {
      image: "https://images.unsplash.com/photo-1588471980726-8346cb477a33?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Traditional Elegance",
      description: "Classic design with timeless appeal"
    },
    {
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Scandinavian Simplicity",
      description: "Clean lines with natural elements"
    },
    {
      image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Opulent Lounge",
      description: "Rich textures and sophisticated palette"
    },
    {
      image: "https://images.unsplash.com/photo-1601760562234-9814eea6663a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Eclectic Mix",
      description: "Curated blend of styles and periods"
    },
    {
      image: "https://images.unsplash.com/photo-1601760562234-9814eea6663a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Industrial Chic",
      description: "Raw materials with urban sophistication"
    }
  ];

  const foyerDesigns = [
    {
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Grand Entrance Hall",
      description: "Impressive first impression with luxury finishes"
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Contemporary Entry",
      description: "Geometric patterns with modern fixtures"
    },
    {
      image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Classic Foyer",
      description: "Timeless elegance with rich wood tones"
    },
    {
      image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Minimalist Welcome",
      description: "Simple elegance with maximum impact"
    }
  ];

  const DesignGrid = ({ designs, category }: { designs: any[], category: string }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {designs.map((design, index) => (
        <div key={index} className="group cursor-pointer transform transition-all hover:scale-105">
          <div className="relative overflow-hidden rounded-xl">
            <img 
              src={design.image} 
              alt={design.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                className="text-white text-lg font-semibold bg-terracotta px-6 py-2 rounded-lg"
                data-testid={`button-view-details-${category}-${index}`}
              >
                View Details
              </button>
            </div>
          </div>
          <h4 className="text-lg font-semibold mt-3 text-gray-800">{design.title}</h4>
          <p className="text-gray-600">{design.description}</p>
        </div>
      ))}
    </div>
  );

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">Our Boho Design Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our stunning bohemian interior designs across different spaces. Each project reflects our love for natural materials, warm earth tones, and free-spirited living.
          </p>
        </div>

        {/* Kitchen Designs */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-800">Kitchen Designs</h3>
            <button 
              onClick={() => onOpenCallback?.('kitchen')}
              className="text-terracotta hover:text-burnt-orange font-semibold"
              data-testid="button-request-kitchen-design"
            >
              Request Boho Kitchen →
            </button>
          </div>
          <DesignGrid designs={kitchenDesigns} category="kitchen" />
        </div>

        {/* Bedroom Designs */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-800">Bedroom Designs</h3>
            <button 
              onClick={() => onOpenCallback?.('bedroom')}
              className="text-terracotta hover:text-burnt-orange font-semibold"
              data-testid="button-request-bedroom-design"
            >
              Request Boho Bedroom →
            </button>
          </div>
          <DesignGrid designs={bedroomDesigns} category="bedroom" />
        </div>

        {/* Drawing Room Designs */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-800">Drawing Room Designs</h3>
            <button 
              onClick={() => onOpenCallback?.('drawing-room')}
              className="text-terracotta hover:text-burnt-orange font-semibold"
              data-testid="button-request-drawing-room-design"
            >
              Request Boho Living Room →
            </button>
          </div>
          <DesignGrid designs={drawingRoomDesigns} category="drawing-room" />
        </div>

        {/* Foyer Designs */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-800">Foyer & Entrance Designs</h3>
            <button 
              onClick={() => onOpenCallback?.('foyer')}
              className="text-terracotta hover:text-burnt-orange font-semibold"
              data-testid="button-request-foyer-design"
            >
              Request Boho Foyer →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {foyerDesigns.map((design, index) => (
              <div key={index} className="group cursor-pointer transform transition-all hover:scale-105">
                <div className="relative overflow-hidden rounded-xl">
                  <img 
                    src={design.image} 
                    alt={design.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      className="text-white text-lg font-semibold bg-terracotta px-6 py-2 rounded-lg"
                      data-testid={`button-view-details-foyer-${index}`}
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <h4 className="text-lg font-semibold mt-3 text-gray-800">{design.title}</h4>
                <p className="text-gray-600">{design.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
