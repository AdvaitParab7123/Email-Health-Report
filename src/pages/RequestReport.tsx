import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Loader2, Mail, Calendar, ArrowRight, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import netcoreLogo from "@/assets/netcore-logo.png";

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const RequestReport = () => {
  const [domain, setDomain] = useState("");
  const [days, setDays] = useState("30");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate domain
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
    if (!domainRegex.test(domain)) {
      setError("Please enter a valid domain (e.g., example.com)");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          domain: domain.toLowerCase().trim(),
          days: parseInt(days),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to request report');
      }

      toast({
        title: "Report Requested!",
        description: "Your email health report is being generated.",
      });

      // Navigate to the report page
      navigate(`/report/${data.reportId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : 'Failed to request report',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src={netcoreLogo} alt="Netcore" className="h-10 mx-auto mb-4" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Email Health Report
          </h1>
          <p className="text-muted-foreground mt-2">
            Get a comprehensive analysis of your email deliverability
          </p>
        </div>

        <Card className="border-border/50 bg-card/80 backdrop-blur shadow-2xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl">Request Your Report</CardTitle>
            <CardDescription>
              Enter your domain to analyze your email health
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Domain Input */}
              <div className="space-y-2">
                <Label htmlFor="domain" className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Domain
                </Label>
                <Input
                  id="domain"
                  type="text"
                  placeholder="example.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="h-12 text-lg"
                  disabled={isLoading}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Enter the domain you send emails from
                </p>
              </div>

              {/* Days Selection */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  Report Period
                </Label>
                <RadioGroup
                  value={days}
                  onValueChange={setDays}
                  className="grid grid-cols-3 gap-4"
                  disabled={isLoading}
                >
                  {[
                    { value: "30", label: "30 Days" },
                    { value: "60", label: "60 Days" },
                    { value: "90", label: "90 Days" },
                  ].map((option) => (
                    <div key={option.value}>
                      <RadioGroupItem
                        value={option.value}
                        id={`days-${option.value}`}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`days-${option.value}`}
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 cursor-pointer transition-all"
                      >
                        <span className="text-2xl font-bold">{option.value}</span>
                        <span className="text-xs text-muted-foreground">days</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                <p className="text-xs text-muted-foreground">
                  Select how many days of email data to analyze
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 text-lg gap-2"
                disabled={isLoading || !domain}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Report...
                  </>
                ) : (
                  <>
                    Get My Report
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>

            {/* Features List */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm font-semibold text-muted-foreground mb-3">
                Your report will include:
              </p>
              <ul className="space-y-2">
                {[
                  "Inbox placement analysis (Gmail, Yahoo, Outlook)",
                  "Deliverability metrics and trends",
                  "AI-powered recommendations",
                  "Campaign performance insights",
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Powered by Netcore Email Intelligence Platform
        </p>
      </div>
    </div>
  );
};

export default RequestReport;
