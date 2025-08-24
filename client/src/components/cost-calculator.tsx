import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Calculator, Home, DollarSign, CheckCircle, Info } from "lucide-react";

export default function CostCalculator() {
  const [formData, setFormData] = useState({
    roomType: "",
    roomSize: "",
    designStyle: "boho",
    budget: "",
    services: [] as string[],
    timeline: "",
    customizations: [] as string[]
  });

  const [estimate, setEstimate] = useState<{
    basePrice: number;
    servicesCost: number;
    customizationsCost: number;
    totalCost: number;
    breakdown: { item: string; cost: number }[];
  } | null>(null);

  const roomTypes = [
    { id: "kitchen", name: "Kitchen", basePrice: 80000 },
    { id: "bedroom", name: "Bedroom", basePrice: 60000 },
    { id: "living-room", name: "Living Room", basePrice: 75000 },
    { id: "dining-room", name: "Dining Room", basePrice: 50000 },
    { id: "bathroom", name: "Bathroom", basePrice: 45000 },
    { id: "home-office", name: "Home Office", basePrice: 40000 },
    { id: "balcony", name: "Balcony/Terrace", basePrice: 30000 },
    { id: "complete-home", name: "Complete Home", basePrice: 300000 }
  ];

  const services = [
    { id: "consultation", name: "Design Consultation", price: 0 },
    { id: "3d-design", name: "3D Design & Visualization", price: 15000 },
    { id: "furniture", name: "Custom Furniture", price: 50000 },
    { id: "lighting", name: "Lighting Design", price: 20000 },
    { id: "textiles", name: "Boho Textiles & Fabrics", price: 25000 },
    { id: "plants", name: "Indoor Plant Styling", price: 8000 },
    { id: "artwork", name: "Wall Art & Decor", price: 15000 },
    { id: "installation", name: "Complete Installation", price: 30000 }
  ];

  const customizations = [
    { id: "premium-materials", name: "Premium Natural Materials", price: 25000 },
    { id: "handcrafted", name: "Handcrafted Elements", price: 35000 },
    { id: "vintage", name: "Vintage & Antique Pieces", price: 40000 },
    { id: "smart-home", name: "Smart Home Integration", price: 30000 },
    { id: "sustainable", name: "Eco-Sustainable Options", price: 15000 },
    { id: "custom-storage", name: "Custom Storage Solutions", price: 20000 }
  ];

  const calculateEstimate = () => {
    const selectedRoom = roomTypes.find(room => room.id === formData.roomType);
    if (!selectedRoom || !formData.roomSize) return;

    const roomSizeMultiplier = parseInt(formData.roomSize) / 100; // per 100 sq ft
    const basePrice = selectedRoom.basePrice * Math.max(roomSizeMultiplier, 1);

    const servicesCost = formData.services.reduce((total, serviceId) => {
      const service = services.find(s => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);

    const customizationsCost = formData.customizations.reduce((total, customId) => {
      const custom = customizations.find(c => c.id === customId);
      return total + (custom?.price || 0);
    }, 0);

    const totalCost = basePrice + servicesCost + customizationsCost;

    const breakdown = [
      { item: `${selectedRoom.name} Base Design`, cost: basePrice },
      ...formData.services.map(serviceId => {
        const service = services.find(s => s.id === serviceId);
        return { item: service?.name || "", cost: service?.price || 0 };
      }),
      ...formData.customizations.map(customId => {
        const custom = customizations.find(c => c.id === customId);
        return { item: custom?.name || "", cost: custom?.price || 0 };
      })
    ].filter(item => item.cost > 0);

    setEstimate({
      basePrice,
      servicesCost,
      customizationsCost,
      totalCost,
      breakdown
    });
  };

  const handleServiceChange = (serviceId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      services: checked 
        ? [...prev.services, serviceId]
        : prev.services.filter(id => id !== serviceId)
    }));
  };

  const handleCustomizationChange = (customId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      customizations: checked 
        ? [...prev.customizations, customId]
        : prev.customizations.filter(id => id !== customId)
    }));
  };

  return (
    <section id="cost-calculator" className="py-20 bg-warm-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">
            Boho Design Cost Calculator
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get an instant estimate for your bohemian interior design project. Customize your requirements to see detailed pricing.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <Calculator className="text-terracotta w-6 h-6 mr-3" />
              <h3 className="text-2xl font-bold text-earthy-brown">Project Details</h3>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="room-type" className="text-earthy-brown font-semibold mb-2">Room Type *</Label>
                <Select 
                  value={formData.roomType} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, roomType: value }))}
                >
                  <SelectTrigger data-testid="calculator-select-room-type">
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map(room => (
                      <SelectItem key={room.id} value={room.id}>
                        {room.name} (Starting from ₹{room.basePrice.toLocaleString()})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="room-size" className="text-earthy-brown font-semibold mb-2">Room Size (sq ft) *</Label>
                <Input
                  id="room-size"
                  type="number"
                  value={formData.roomSize}
                  onChange={(e) => setFormData(prev => ({ ...prev, roomSize: e.target.value }))}
                  placeholder="Enter room size in square feet"
                  data-testid="calculator-input-room-size"
                />
              </div>

              <div>
                <Label htmlFor="timeline" className="text-earthy-brown font-semibold mb-2">Project Timeline</Label>
                <Select 
                  value={formData.timeline} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, timeline: value }))}
                >
                  <SelectTrigger data-testid="calculator-select-timeline">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (2-3 weeks) +20%</SelectItem>
                    <SelectItem value="normal">Normal (4-6 weeks)</SelectItem>
                    <SelectItem value="flexible">Flexible (6+ weeks) -10%</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-earthy-brown font-semibold mb-3 block">Services Required</Label>
                <div className="space-y-3">
                  {services.map(service => (
                    <div key={service.id} className="flex items-center space-x-3">
                      <Checkbox
                        id={service.id}
                        checked={formData.services.includes(service.id)}
                        onCheckedChange={(checked) => handleServiceChange(service.id, checked as boolean)}
                        data-testid={`calculator-checkbox-service-${service.id}`}
                      />
                      <label htmlFor={service.id} className="flex-1 cursor-pointer">
                        <span className="text-gray-700">{service.name}</span>
                        <span className="text-sage-green font-semibold ml-2">
                          {service.price === 0 ? "Free" : `+₹${service.price.toLocaleString()}`}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-earthy-brown font-semibold mb-3 block">Premium Customizations</Label>
                <div className="space-y-3">
                  {customizations.map(custom => (
                    <div key={custom.id} className="flex items-center space-x-3">
                      <Checkbox
                        id={custom.id}
                        checked={formData.customizations.includes(custom.id)}
                        onCheckedChange={(checked) => handleCustomizationChange(custom.id, checked as boolean)}
                        data-testid={`calculator-checkbox-custom-${custom.id}`}
                      />
                      <label htmlFor={custom.id} className="flex-1 cursor-pointer">
                        <span className="text-gray-700">{custom.name}</span>
                        <span className="text-burnt-orange font-semibold ml-2">
                          +₹{custom.price.toLocaleString()}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={calculateEstimate}
                disabled={!formData.roomType || !formData.roomSize}
                className="w-full bg-gradient-to-r from-terracotta to-burnt-orange text-white py-4 text-lg font-semibold hover:from-burnt-orange hover:to-terracotta transition-all"
                data-testid="button-calculate-cost"
              >
                Calculate Estimate
              </Button>
            </div>
          </div>

          {/* Estimate Results */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <DollarSign className="text-sage-green w-6 h-6 mr-3" />
              <h3 className="text-2xl font-bold text-earthy-brown">Cost Estimate</h3>
            </div>

            {estimate ? (
              <div className="space-y-6">
                <div className="bg-soft-beige rounded-xl p-6">
                  <h4 className="text-3xl font-bold text-earthy-brown mb-2">
                    ₹{estimate.totalCost.toLocaleString()}
                  </h4>
                  <p className="text-gray-600">Total Project Cost</p>
                </div>

                <div className="space-y-4">
                  <h5 className="font-semibold text-earthy-brown">Cost Breakdown:</h5>
                  {estimate.breakdown.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">{item.item}</span>
                      <span className="font-semibold text-sage-green">
                        ₹{item.cost.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-warm-cream rounded-lg p-4">
                  <div className="flex items-start">
                    <Info className="text-sage-green w-5 h-5 mr-2 mt-0.5" />
                    <div className="text-sm text-gray-600">
                      <p className="font-semibold mb-1">Please Note:</p>
                      <ul className="space-y-1">
                        <li>• Prices may vary based on material selection</li>
                        <li>• Final quote provided after site measurement</li>
                        <li>• Installation and transportation included</li>
                        <li>• 2-year warranty on all custom work</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => {
                    const consultationElement = document.getElementById('consultation');
                    if (consultationElement) {
                      consultationElement.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full bg-gradient-to-r from-sage-green to-deep-forest text-white py-3 font-semibold hover:from-deep-forest hover:to-sage-green transition-all"
                  data-testid="button-get-detailed-quote"
                >
                  Get Detailed Quote
                </Button>
              </div>
            ) : (
              <div className="text-center py-12">
                <Home className="text-gray-300 w-16 h-16 mx-auto mb-4" />
                <p className="text-gray-500">
                  Fill in your project details to see the estimated cost for your boho interior design.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 text-center">
            <CheckCircle className="text-sage-green w-8 h-8 mx-auto mb-3" />
            <h4 className="font-semibold text-earthy-brown mb-2">Free Consultation</h4>
            <p className="text-sm text-gray-600">
              Get expert advice on your boho design project at no cost.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center">
            <CheckCircle className="text-sage-green w-8 h-8 mx-auto mb-3" />
            <h4 className="font-semibold text-earthy-brown mb-2">Transparent Pricing</h4>
            <p className="text-sm text-gray-600">
              No hidden costs. What you see is what you pay.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center">
            <CheckCircle className="text-sage-green w-8 h-8 mx-auto mb-3" />
            <h4 className="font-semibold text-earthy-brown mb-2">Quality Guarantee</h4>
            <p className="text-sm text-gray-600">
              2-year warranty on all custom furniture and installations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}