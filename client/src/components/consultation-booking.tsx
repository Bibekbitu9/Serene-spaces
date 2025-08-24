import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Video, Home, Phone, CheckCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ConsultationBooking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    consultationType: "",
    projectType: "",
    preferredDate: "",
    preferredTime: "",
    budgetRange: "",
    projectDetails: "",
    address: ""
  });

  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('POST', '/api/callback-requests', {
        ...data,
        service: "online-consultation",
        category: "consultation"
      });
    },
    onSuccess: () => {
      toast({
        title: "Consultation booked successfully!",
        description: "We'll send you a confirmation email with meeting details.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        consultationType: "",
        projectType: "",
        preferredDate: "",
        preferredTime: "",
        budgetRange: "",
        projectDetails: "",
        address: ""
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to book consultation. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.consultationType) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    submitMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const consultationTypes = [
    {
      id: "video",
      icon: Video,
      title: "Video Consultation",
      description: "Meet virtually via video call",
      duration: "45 minutes",
      price: "Free"
    },
    {
      id: "phone",
      icon: Phone,
      title: "Phone Consultation",
      description: "Discuss your project over phone",
      duration: "30 minutes",
      price: "Free"
    },
    {
      id: "home",
      icon: Home,
      title: "Home Visit",
      description: "In-person consultation at your home",
      duration: "90 minutes",
      price: "₹500"
    }
  ];

  return (
    <section id="consultation" className="py-20 bg-soft-beige">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">
            Book Your Free Design Consultation
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get personalized design advice from our boho interior experts. Choose the consultation type that works best for you.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Consultation Types */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {consultationTypes.map((type) => {
              const IconComponent = type.icon;
              const isSelected = formData.consultationType === type.id;
              
              return (
                <button
                  key={type.id}
                  onClick={() => handleInputChange('consultationType', type.id)}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    isSelected 
                      ? 'border-terracotta bg-white shadow-lg' 
                      : 'border-sage-green/30 bg-white hover:border-terracotta hover:shadow-md'
                  }`}
                  data-testid={`consultation-type-${type.id}`}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-terracotta rounded-lg flex items-center justify-center">
                      <IconComponent className="text-white w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-earthy-brown">
                        {type.title}
                      </h3>
                      <p className="text-sm text-gray-500">{type.description}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sage-green font-medium">{type.duration}</span>
                    <span className="text-burnt-orange font-bold">{type.price}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-earthy-brown mb-6">
              Schedule Your Consultation
            </h3>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="cons-name" className="text-earthy-brown font-semibold mb-2">Full Name *</Label>
                  <Input
                    id="cons-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    required
                    data-testid="consultation-input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="cons-phone" className="text-earthy-brown font-semibold mb-2">Phone Number *</Label>
                  <Input
                    id="cons-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Your phone number"
                    required
                    data-testid="consultation-input-phone"
                  />
                </div>
              </div>

              <div className="mb-6">
                <Label htmlFor="cons-email" className="text-earthy-brown font-semibold mb-2">Email Address *</Label>
                <Input
                  id="cons-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                  required
                  data-testid="consultation-input-email"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="cons-project-type" className="text-earthy-brown font-semibold mb-2">Project Type</Label>
                  <Select value={formData.projectType} onValueChange={(value) => handleInputChange('projectType', value)}>
                    <SelectTrigger data-testid="consultation-select-project-type">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kitchen">Kitchen Design</SelectItem>
                      <SelectItem value="bedroom">Bedroom Interior</SelectItem>
                      <SelectItem value="living-room">Living Room</SelectItem>
                      <SelectItem value="dining-room">Dining Room</SelectItem>
                      <SelectItem value="bathroom">Bathroom</SelectItem>
                      <SelectItem value="complete-home">Complete Home</SelectItem>
                      <SelectItem value="commercial">Commercial Space</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="cons-budget" className="text-earthy-brown font-semibold mb-2">Budget Range</Label>
                  <Select value={formData.budgetRange} onValueChange={(value) => handleInputChange('budgetRange', value)}>
                    <SelectTrigger data-testid="consultation-select-budget">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-2lakh">Under ₹2 Lakh</SelectItem>
                      <SelectItem value="2-5lakh">₹2 - ₹5 Lakh</SelectItem>
                      <SelectItem value="5-10lakh">₹5 - ₹10 Lakh</SelectItem>
                      <SelectItem value="10-20lakh">₹10 - ₹20 Lakh</SelectItem>
                      <SelectItem value="above-20lakh">Above ₹20 Lakh</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="cons-date" className="text-earthy-brown font-semibold mb-2">Preferred Date</Label>
                  <Input
                    id="cons-date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    data-testid="consultation-input-date"
                  />
                </div>
                <div>
                  <Label htmlFor="cons-time" className="text-earthy-brown font-semibold mb-2">Preferred Time</Label>
                  <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                    <SelectTrigger data-testid="consultation-select-time">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9am">9:00 AM</SelectItem>
                      <SelectItem value="10am">10:00 AM</SelectItem>
                      <SelectItem value="11am">11:00 AM</SelectItem>
                      <SelectItem value="2pm">2:00 PM</SelectItem>
                      <SelectItem value="3pm">3:00 PM</SelectItem>
                      <SelectItem value="4pm">4:00 PM</SelectItem>
                      <SelectItem value="5pm">5:00 PM</SelectItem>
                      <SelectItem value="6pm">6:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {formData.consultationType === 'home' && (
                <div className="mb-6">
                  <Label htmlFor="cons-address" className="text-earthy-brown font-semibold mb-2">Address</Label>
                  <Textarea
                    id="cons-address"
                    rows={3}
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Your complete address for home visit"
                    data-testid="consultation-textarea-address"
                  />
                </div>
              )}

              <div className="mb-6">
                <Label htmlFor="cons-details" className="text-earthy-brown font-semibold mb-2">Project Details</Label>
                <Textarea
                  id="cons-details"
                  rows={4}
                  value={formData.projectDetails}
                  onChange={(e) => handleInputChange('projectDetails', e.target.value)}
                  placeholder="Tell us about your vision, style preferences, specific requirements..."
                  data-testid="consultation-textarea-details"
                />
              </div>

              <Button 
                type="submit" 
                disabled={submitMutation.isPending}
                className="w-full bg-gradient-to-r from-terracotta to-burnt-orange text-white py-4 text-lg font-semibold hover:from-burnt-orange hover:to-terracotta transition-all transform hover:scale-105 shadow-lg"
                data-testid="button-book-consultation"
              >
                {submitMutation.isPending ? 'Booking...' : 'Book Free Consultation →'}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-warm-cream rounded-lg">
              <div className="flex items-center text-sage-green">
                <CheckCircle className="mr-2 w-5 h-5" />
                <p className="text-sm">
                  <strong>What to expect:</strong> We'll discuss your style preferences, space requirements, timeline, and budget to create a personalized design plan for your boho dream home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}