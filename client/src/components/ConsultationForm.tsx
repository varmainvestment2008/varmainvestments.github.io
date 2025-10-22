import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, CheckCircle2, Clock, UserCheck } from "lucide-react";

export default function ConsultationForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    investmentType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Consultation form submitted:", formData);
    toast({
      title: "Request Submitted!",
      description: "We'll contact you within 24 hours to schedule your free consultation.",
    });
    setFormData({ name: "", email: "", phone: "", investmentType: "", message: "" });
  };

  return (
    <section id="consultation" className="py-16 md:py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-consultation-title">
            Schedule Your Free Consultation
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Get expert investment advice tailored to your financial goals. No obligation, no hidden fees.
          </p>
        </div>

        <Card className="p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  required
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
                  data-testid="input-email"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  required
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="investmentType">Preferred Investment Type *</Label>
                <Select
                  value={formData.investmentType}
                  onValueChange={(value) => setFormData({ ...formData, investmentType: value })}
                  required
                >
                  <SelectTrigger id="investmentType" data-testid="select-investment-type">
                    <SelectValue placeholder="Select investment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="shares">Shares</SelectItem>
                    <SelectItem value="mutual-funds">Mutual Funds</SelectItem>
                    <SelectItem value="bonds">Bonds</SelectItem>
                    <SelectItem value="mixed">Mixed Portfolio</SelectItem>
                    <SelectItem value="not-sure">Not Sure - Need Guidance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your investment goals..."
                rows={4}
                data-testid="input-message"
              />
            </div>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full md:w-auto"
              data-testid="button-submit-consultation"
            >
              Request Free Consultation
              <Send className="ml-2 h-5 w-5" />
            </Button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t">
            <div className="flex items-start gap-3 text-sm">
              <CheckCircle2 className="h-5 w-5 text-ring shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">No Obligation</span>
                <span className="text-muted-foreground">Free consultation with no commitment</span>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="h-5 w-5 text-ring shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">30-Min Session</span>
                <span className="text-muted-foreground">Personalized investment guidance</span>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <UserCheck className="h-5 w-5 text-ring shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">Expert Advisors</span>
                <span className="text-muted-foreground">SEBI certified professionals</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
