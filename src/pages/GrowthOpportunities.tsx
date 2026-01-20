import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Mail, TrendingUp, Zap, Calendar, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { RevenueGapAnalysis } from "@/components/growth/RevenueGapAnalysis";
import { AMPBenefits } from "@/components/growth/AMPBenefits";
import { PrimaryTabBenefits } from "@/components/growth/PrimaryTabBenefits";

const GrowthOpportunities = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold bg-gradient-to-r from-primary via-orange-500 to-primary bg-clip-text text-transparent">
            ← Back to Report
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 animate-fade-in">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-primary font-semibold">Unlock Your Email Growth Potential</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Your emails deserve better than Promotions.
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Add 2x to 3x in Email Revenue with Primary Placement & AMP Technology
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="gap-2 text-lg px-8 py-6 bg-primary hover:bg-primary/90">
              <Calendar className="w-5 h-5" />
              Book a Demo
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-lg px-8 py-6">
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">36 Hours</div>
              <div className="text-muted-foreground">Time to First Results</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">2-3x</div>
              <div className="text-muted-foreground">Increase in Click Rates</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">5x ROI</div>
              <div className="text-muted-foreground">Average Return</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Revenue Gap Analysis */}
      <RevenueGapAnalysis />

      {/* Primary Tab Benefits */}
      <PrimaryTabBenefits />

      {/* AMP Email Benefits */}
      <AMPBenefits />

      {/* The Problem Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Most brands think landing in the inbox is enough. It's not.
          </h2>
          <div className="bg-card/50 backdrop-blur border border-border/50 rounded-2xl p-12 shadow-2xl">
            <div className="text-7xl font-bold text-primary mb-4">70-80%</div>
            <p className="text-xl text-muted-foreground">
              of users rarely check their Promotions tab. The gap between delivery and placement is where revenue gets lost.
            </p>
          </div>
        </div>
      </section>

      {/* How We Deliver Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-16">
          How We Deliver Your Emails Where Customers Actually Look
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {[
            {
              step: "STEP 1",
              title: "Deep diagnosis first",
              description: "We audit where your emails actually land - not just delivery rates, but tab placement across Gmail, Yahoo, and other providers."
            },
            {
              step: "STEP 2",
              title: "Technical precision",
              description: "SPF, DKIM, DMARC, BIMI alignment. Sender reputation signals. Infrastructure optimization."
            },
            {
              step: "STEP 3",
              title: "AI that learns your patterns",
              description: "Our placement engine predicts how mailbox providers will treat your emails and adapts in real-time."
            },
            {
              step: "STEP 4",
              title: "Algorithmic placement intelligence",
              description: "Our proprietary algorithms analyze mailbox provider signals to engineer sustainable Primary placement."
            },
            {
              step: "STEP 5",
              title: "Ongoing monitoring and tuning",
              description: "We monitor every send and adjust so you stay in Primary, not slip back into Promotions."
            },
            {
              step: "CONTINUOUS",
              title: "Infrastructure-level optimization",
              description: "Breaking out of the Promotions tab requires infrastructure-level change that most ESPs don't handle."
            }
          ].map((item, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group">
              <CardContent className="p-6">
                <div className="text-sm font-bold text-primary mb-3">{item.step}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-16">
          Trusted by Industry Leaders
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { brand: "Adidas", industry: "Footwear", stat: "200%", metric: "increase in Click Rates" },
            { brand: "New York & Company", industry: "Fashion & Apparel", stat: "725%", metric: "increase in Click Rates" },
            { brand: "Ajio", industry: "Mass Merchant", stat: "100%", metric: "increase in Click Rates" },
            { brand: "BigBasket", industry: "Groceries", stat: "85%", metric: "increase in Open Rates" }
          ].map((item, index) => (
            <Card key={index} className="bg-gradient-to-br from-card to-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold mb-2">{item.brand}</div>
                <div className="text-sm text-muted-foreground mb-4">{item.industry}</div>
                <div className="text-4xl font-bold text-primary mb-2">{item.stat}</div>
                <div className="text-sm text-muted-foreground">{item.metric}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-16">
        <Card className="bg-gradient-to-br from-primary/10 via-orange-500/10 to-primary/10 border-primary/20 shadow-2xl shadow-primary/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Email Performance?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule a free consultation and see how we can help you land in Primary and boost revenue
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto mb-6">
              <input
                type="email"
                placeholder="Work Email *"
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="Company Name *"
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none"
              />
            </div>
            <Button size="lg" className="gap-2 text-lg px-8 py-6 bg-primary hover:bg-primary/90">
              <Calendar className="w-5 h-5" />
              Schedule Free Consultation
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Free 30-minute consultation with our email deliverability experts
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default GrowthOpportunities;
