import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Building2, ArrowRight, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
interface LeadCaptureFormProps {
  variant?: "hero" | "footer";
}
export const LeadCaptureForm = ({
  variant = "hero"
}: LeadCaptureFormProps) => {
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    toast
  } = useToast();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !companyName) {
      toast({
        title: "Missing Information",
        description: "Please provide both your email and company name.",
        variant: "destructive"
      });
      return;
    }
    setIsSubmitting(true);

    try {
      await fetch("https://n8n.netcoresmartech.com:5678/webhook/d494122b-7f80-4ab9-b099-041164206fb1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          email,
          companyName,
          timestamp: new Date().toISOString(),
          source: window.location.origin,
        }),
      });

      toast({
        title: "You're All Set!",
        description: `Your personalized Email Health Report will be delivered to ${email} within the next 24 hours.`
      });
      setEmail("");
      setCompanyName("");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  if (variant === "hero") {
    return <div className="relative bg-gradient-to-br from-background via-card to-muted py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,107,53,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(0,174,239,0.1),transparent_50%)]" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Trusted by 6,500+ Global Brands</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-fade-in leading-tight">
            <span className="text-foreground">Your Emails Are Losing </span>
            <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">$2.3M+ in Revenue.</span>
            <br />
            
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-3xl mx-auto animate-fade-in leading-relaxed" style={{
          animationDelay: "100ms"
        }}>Our AI-powered Email Health Report reveals exactly where you're bleeding revenue and how to recover it in 30 days.</p>
          
          {/* Value Props */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 animate-fade-in" style={{
          animationDelay: "150ms"
        }}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>Inbox Placement Analysis</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>Revenue Gap Calculator</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>Actionable Fixes</span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto animate-scale-in" style={{
          animationDelay: "200ms"
        }}>
            <div className="bg-card/80 backdrop-blur-md border border-border/50 rounded-2xl p-6 shadow-2xl shadow-black/20">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2 text-left">
                  <Label htmlFor="company-hero" className="text-sm font-medium flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    Company Name
                  </Label>
                  <Input id="company-hero" type="text" placeholder="Your Company" value={companyName} onChange={e => setCompanyName(e.target.value)} className="h-12 bg-background/50 border-border/50 focus:border-primary" />
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="email-hero" className="text-sm font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    Work Email
                  </Label>
                  <Input id="email-hero" type="email" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} className="h-12 bg-background/50 border-border/50 focus:border-primary" />
                </div>
              </div>
              <Button type="submit" size="lg" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base" disabled={isSubmitting}>
                {isSubmitting ? "Generating Your Report..." : "Get My Free Email Health Report"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
          </form>
        </div>
      </div>;
  }

  // Footer variant
  return <div className="relative bg-gradient-to-t from-card via-background to-transparent py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,107,53,0.1),transparent_50%)]" />
      
      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          Ready to Transform Your Email Strategy?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get your personalized Email Health Report and start improving your email performance today.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <Input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} className="h-12 bg-card border-border/50 focus:border-primary" />
            </div>
            <div className="flex-1">
              <Input type="email" placeholder="Work Email" value={email} onChange={e => setEmail(e.target.value)} className="h-12 bg-card border-border/50 focus:border-primary" />
            </div>
            <Button type="submit" size="lg" className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Get Report"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </form>
      </div>
    </div>;
};