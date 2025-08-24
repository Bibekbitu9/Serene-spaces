import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Bhubaneswar",
      rating: 5,
      text: "Serene Spaces transformed our kitchen into a warm, inviting space that reflects our family's bohemian lifestyle. The earthy tones and natural textures they chose are absolutely perfect!",
      project: "Kitchen Renovation",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Rajesh & Meera Patel",
      location: "Cuttack",
      rating: 5,
      text: "Working with Bishwas and Bibek was an absolute pleasure. They understood our vision for a cozy, boho-chic bedroom and brought it to life beautifully. The attention to detail is incredible!",
      project: "Master Bedroom Design",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Anita Das",
      location: "Puri",
      rating: 5,
      text: "The complete home interior design exceeded all our expectations. The bohemian aesthetic with modern functionality is exactly what we wanted. Highly recommend their services!",
      project: "Complete Home Interior",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Vikram Singh",
      location: "Sambalpur",
      rating: 5,
      text: "The manufacturing quality is outstanding! Our custom furniture pieces are not only beautiful but also incredibly well-crafted. The boho style fits perfectly with our lifestyle.",
      project: "Custom Furniture",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Sunita & Ramesh Kumar",
      location: "Rourkela",
      rating: 5,
      text: "From concept to completion, the team was professional and creative. Our drawing room now has that perfect boho-chic vibe we've always dreamed of. Thank you, Serene Spaces!",
      project: "Drawing Room Redesign",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Kavita Mohanty",
      location: "Berhampur",
      rating: 5,
      text: "The consultation process was thorough and the final design exceeded our expectations. The warm, earthy colors and natural materials create such a peaceful atmosphere in our home.",
      project: "Living Space Consultation",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-burnt-orange fill-burnt-orange" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-warm-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover why families across Odisha trust Serene Spaces to create their dream bohemian-inspired homes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-sage-green/20"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-earthy-brown">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
                <Quote className="text-sage-green w-6 h-6" />
              </div>

              <div className="flex items-center mb-3">
                {renderStars(testimonial.rating)}
              </div>

              <p className="text-gray-600 mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-sage-green/20">
                <span className="text-sm text-sage-green font-medium">
                  {testimonial.project}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-terracotta to-burnt-orange rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Space?
            </h3>
            <p className="text-lg mb-6">
              Join our happy clients and create your perfect bohemian home today.
            </p>
            <button 
              onClick={() => {
                const contactElement = document.getElementById('contact');
                if (contactElement) {
                  contactElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white text-terracotta px-8 py-3 rounded-lg font-semibold hover:bg-soft-beige transition-colors"
              data-testid="button-start-project"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}