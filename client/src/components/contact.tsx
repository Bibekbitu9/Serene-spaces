import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Users, Clock, Phone, Mail, CheckCircle, Shield } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    projectDetails: "",
    preferredDay: "",
    preferredTime: ""
  });

  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('POST', '/api/callback-requests', data);
    },
    onSuccess: () => {
      toast({
        title: "Request submitted successfully!",
        description: "We'll contact you within 24 hours to discuss your project.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        projectDetails: "",
        preferredDay: "",
        preferredTime: ""
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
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

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">Let's Create Your Boho Paradise</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to transform your space into a bohemian sanctuary? Contact us today for a free consultation and let's bring your boho dreams to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-8">Visit Our Studio</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-terracotta rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800">Our Studio</h4>
                  <p className="text-gray-600">Badli, Bhawanipatna, Odisha, 766001</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-sage-green rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800">Boho Design Experts</h4>
                  <p className="text-gray-600">Bishwas Pattnaik & Bibek Pattnaik</p>
                  <p className="text-sm text-gray-500">Bohemian Interior Specialists</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-earthy-brown rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800">Studio Hours</h4>
                  <p className="text-gray-600">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p className="text-gray-600">Sunday: 10:00 AM - 5:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-dusty-rose rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white text-xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-800">Connect With Us</h4>
                  <p className="text-gray-600">+91 98765 43210</p>
                  <p className="text-gray-600">hello@serenespaces.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="font-semibold text-lg text-gray-800 mb-4">Why Choose Serene Spaces?</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-sage w-5 h-5" />
                  <span className="text-gray-600">15+ Years of Experience</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-sage w-5 h-5" />
                  <span className="text-gray-600">Custom Design Solutions</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-sage w-5 h-5" />
                  <span className="text-gray-600">In-House Manufacturing</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-sage w-5 h-5" />
                  <span className="text-gray-600">Premium Quality Materials</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="text-sage w-5 h-5" />
                  <span className="text-gray-600">Timely Project Delivery</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Callback Request Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Request a Callback</h3>
            <p className="text-gray-600 mb-8">Fill out the form below and our design experts will contact you within 24 hours to discuss your project.</p>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="name" className="text-gray-700 text-sm font-semibold mb-2">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    required
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-gray-700 text-sm font-semibold mb-2">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Your phone number"
                    required
                    data-testid="input-phone"
                  />
                </div>
              </div>

              <div className="mb-6">
                <Label htmlFor="email" className="text-gray-700 text-sm font-semibold mb-2">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                  data-testid="input-email"
                />
              </div>

              <div className="mb-6">
                <Label htmlFor="service" className="text-gray-700 text-sm font-semibold mb-2">Service Interested In *</Label>
                <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                  <SelectTrigger data-testid="select-service">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kitchen">Kitchen Design</SelectItem>
                    <SelectItem value="bedroom">Bedroom Design</SelectItem>
                    <SelectItem value="drawing-room">Drawing Room Design</SelectItem>
                    <SelectItem value="foyer">Foyer & Entrance Design</SelectItem>
                    <SelectItem value="complete-home">Complete Home Interior</SelectItem>
                    <SelectItem value="commercial">Commercial Interior</SelectItem>
                    <SelectItem value="consultation">Design Consultation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="mb-6">
                <Label htmlFor="project-details" className="text-gray-700 text-sm font-semibold mb-2">Project Details</Label>
                <Textarea
                  id="project-details"
                  rows={4}
                  value={formData.projectDetails}
                  onChange={(e) => handleInputChange('projectDetails', e.target.value)}
                  placeholder="Tell us about your project, budget range, and timeline..."
                  data-testid="textarea-project-details"
                />
              </div>

              <div className="mb-6">
                <Label className="text-gray-700 text-sm font-semibold mb-2">Preferred Callback Time</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select value={formData.preferredDay} onValueChange={(value) => handleInputChange('preferredDay', value)}>
                    <SelectTrigger data-testid="select-preferred-day">
                      <SelectValue placeholder="Select day" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="tomorrow">Tomorrow</SelectItem>
                      <SelectItem value="this-week">This Week</SelectItem>
                      <SelectItem value="next-week">Next Week</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                    <SelectTrigger data-testid="select-preferred-time">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                      <SelectItem value="evening">Evening (5 PM - 7 PM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={submitMutation.isPending}
                className="w-full bg-gradient-to-r from-terracotta to-burnt-orange text-white py-4 text-lg font-semibold hover:from-burnt-orange hover:to-terracotta transition-all transform hover:scale-105 shadow-lg"
                data-testid="button-submit-callback-request"
              >
                {submitMutation.isPending ? 'Submitting...' : 'Start My Boho Journey →'}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-warm-cream rounded-lg">
              <p className="text-sm text-gray-600 flex items-center">
                <Shield className="text-sage-green mr-2 w-4 h-4" />
                Your information is secure and will only be used to contact you about your bohemian interior design journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
