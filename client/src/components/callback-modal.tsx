import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Phone, User, Home, Sparkles, CheckCircle, Heart, Zap } from "lucide-react";

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
  quizResult?: string;
}

export default function CallbackModal({ isOpen, onClose, category, quizResult }: CallbackModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: category || "",
    quizResult: quizResult || ""
  });

  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('POST', '/api/callback-requests', data);
    },
    onSuccess: () => {
      toast({
        title: "Request submitted successfully!",
        description: "We'll contact you within 24 hours.",
      });
      setFormData({ name: "", phone: "", service: category || "", quizResult: quizResult || "" });
      onClose();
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
    if (!formData.name || !formData.phone) {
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden bg-gradient-to-br from-warm-cream via-white to-soft-beige border-2 border-sage-green/20">
        <div className="relative">
          {/* Decorative Header with Gradient */}
          <div className="bg-gradient-to-r from-terracotta via-burnt-orange to-dusty-rose p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-lg"></div>
            
            <DialogHeader className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-3xl font-bold text-white leading-tight">
                    Let's Transform Your Space! ✨
                  </DialogTitle>
                  <p className="text-white/90 text-lg font-medium mt-1">
                    Get your free design consultation in 24 hours
                  </p>
                </div>
              </div>
            </DialogHeader>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-sage-green/10 rounded-xl border border-sage-green/20">
                <CheckCircle className="w-6 h-6 text-sage-green mx-auto mb-2" />
                <p className="text-sm font-semibold text-earthy-brown">Free Consultation</p>
              </div>
              <div className="text-center p-4 bg-terracotta/10 rounded-xl border border-terracotta/20">
                <Heart className="w-6 h-6 text-terracotta mx-auto mb-2" />
                <p className="text-sm font-semibold text-earthy-brown">500+ Happy Clients</p>
              </div>
              <div className="text-center p-4 bg-dusty-rose/10 rounded-xl border border-dusty-rose/20">
                <Zap className="w-6 h-6 text-dusty-rose mx-auto mb-2" />
                <p className="text-sm font-semibold text-earthy-brown">24 Hour Response</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-3">
                <Label htmlFor="modal-name" className="text-earthy-brown text-base font-semibold flex items-center">
                  <User className="w-4 h-4 mr-2 text-terracotta" />
                  What should we call you? *
                </Label>
                <Input
                  id="modal-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="h-12 text-lg border-2 border-sage-green/20 focus:border-terracotta rounded-xl bg-white/80 backdrop-blur-sm transition-all duration-300 hover:shadow-lg focus:shadow-xl"
                  data-testid="modal-input-name"
                />
              </div>

              {/* Phone Field */}
              <div className="space-y-3">
                <Label htmlFor="modal-phone" className="text-earthy-brown text-base font-semibold flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-terracotta" />
                  How can we reach you? *
                </Label>
                <Input
                  id="modal-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="h-12 text-lg border-2 border-sage-green/20 focus:border-terracotta rounded-xl bg-white/80 backdrop-blur-sm transition-all duration-300 hover:shadow-lg focus:shadow-xl"
                  data-testid="modal-input-phone"
                />
              </div>

              {/* Service Selection */}
              <div className="space-y-3">
                <Label htmlFor="modal-service" className="text-earthy-brown text-base font-semibold flex items-center">
                  <Home className="w-4 h-4 mr-2 text-terracotta" />
                  What space are you dreaming of?
                </Label>
                <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                  <SelectTrigger 
                    className="h-12 text-lg border-2 border-sage-green/20 focus:border-terracotta rounded-xl bg-white/80 backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
                    data-testid="modal-select-service"
                  >
                    <SelectValue placeholder="Choose your dream space..." />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-2 border-sage-green/20 rounded-xl shadow-2xl">
                    <SelectItem value="kitchen" className="text-lg py-3 hover:bg-terracotta/10">🍳 Kitchen Design</SelectItem>
                    <SelectItem value="bedroom" className="text-lg py-3 hover:bg-terracotta/10">🛏️ Bedroom Design</SelectItem>
                    <SelectItem value="drawing-room" className="text-lg py-3 hover:bg-terracotta/10">🛋️ Living Room</SelectItem>
                    <SelectItem value="foyer" className="text-lg py-3 hover:bg-terracotta/10">🚪 Foyer Design</SelectItem>
                    <SelectItem value="complete" className="text-lg py-3 hover:bg-terracotta/10">🏠 Complete Home</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Quiz Result Display */}
              {quizResult && (
                <div className="p-5 bg-gradient-to-r from-sage-green/10 to-terracotta/10 rounded-xl border-2 border-sage-green/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-terracotta/10 rounded-full blur-xl"></div>
                  <div className="relative z-10">
                    <p className="text-earthy-brown font-semibold text-lg mb-2 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2 text-terracotta" />
                      Your Design Style Match
                    </p>
                    <p className="text-terracotta font-bold text-xl">
                      {quizResult}
                    </p>
                    <p className="text-gray-600 text-sm mt-1">
                      We'll create a personalized design plan based on your style preferences!
                    </p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button 
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full h-14 text-xl font-bold bg-gradient-to-r from-terracotta to-burnt-orange text-white hover:from-burnt-orange hover:to-terracotta transition-all duration-300 transform hover:scale-105 hover:shadow-2xl rounded-xl relative overflow-hidden group"
                data-testid="modal-button-submit"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center justify-center">
                  {submitMutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                      Creating Magic...
                    </>
                  ) : (
                    <>
                      🎯 Get My Free Design Consultation
                      <Sparkles className="w-6 h-6 ml-2" />
                    </>
                  )}
                </span>
              </Button>

              {/* Trust Message */}
              <div className="text-center mt-6 p-4 bg-white/60 rounded-lg border border-sage-green/20">
                <p className="text-sm text-gray-600 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-sage-green" />
                  <span className="font-medium">100% Free • No Obligation • Quick Response</span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
