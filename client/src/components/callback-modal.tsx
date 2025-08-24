import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-800">
            Quick Callback Request
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="modal-name" className="text-gray-700 text-sm font-semibold">Name *</Label>
            <Input
              id="modal-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Your name"
              required
              data-testid="modal-input-name"
            />
          </div>
          <div>
            <Label htmlFor="modal-phone" className="text-gray-700 text-sm font-semibold">Phone *</Label>
            <Input
              id="modal-phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="Your phone number"
              required
              data-testid="modal-input-phone"
            />
          </div>
          <div>
            <Label htmlFor="modal-service" className="text-gray-700 text-sm font-semibold">Service Interest</Label>
            <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
              <SelectTrigger data-testid="modal-select-service">
                <SelectValue placeholder="Select service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kitchen">Kitchen Design</SelectItem>
                <SelectItem value="bedroom">Bedroom Design</SelectItem>
                <SelectItem value="drawing-room">Drawing Room</SelectItem>
                <SelectItem value="foyer">Foyer Design</SelectItem>
                <SelectItem value="complete">Complete Home</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {quizResult && (
            <div className="p-3 bg-warm-beige rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Quiz Result:</strong> {quizResult}
              </p>
            </div>
          )}
          <Button 
            type="submit"
            disabled={submitMutation.isPending}
            className="w-full bg-warm-gold text-white hover:bg-yellow-500 transition-colors"
            data-testid="modal-button-submit"
          >
            {submitMutation.isPending ? 'Submitting...' : 'Request Callback'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
