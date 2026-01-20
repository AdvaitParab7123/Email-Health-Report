import { Card, CardContent } from "@/components/ui/card";
import { Mail, Eye, MousePointer, TrendingUp, Shield, Zap } from "lucide-react";

export const PrimaryTabBenefits = () => {
  return (
    <section className="container mx-auto px-6 py-16 bg-gradient-to-b from-transparent to-muted/20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Why Gmail Primary Tab Matters</h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          The difference between Promotions and Primary isn't just visibility—it's revenue
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">10x Higher Visibility</h3>
            <p className="text-muted-foreground mb-4">
              Primary tab emails get checked 10x more frequently than Promotions. Your customers actually see what you send.
            </p>
            <div className="text-3xl font-bold text-primary">10x</div>
            <div className="text-sm text-muted-foreground">more likely to be opened</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <MousePointer className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">2-3x Click Rates</h3>
            <p className="text-muted-foreground mb-4">
              When customers see your emails in Primary, they're 2-3x more likely to click through to your site.
            </p>
            <div className="text-3xl font-bold text-primary">200-300%</div>
            <div className="text-sm text-muted-foreground">increase in CTR</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Higher Conversion Rates</h3>
            <p className="text-muted-foreground mb-4">
              Primary tab placement signals trust and relevance, leading to significantly higher conversion rates.
            </p>
            <div className="text-3xl font-bold text-primary">2.5x</div>
            <div className="text-sm text-muted-foreground">average conversion uplift</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Better Sender Reputation</h3>
            <p className="text-muted-foreground mb-4">
              Primary placement improves your sender reputation, creating a positive feedback loop for future sends.
            </p>
            <div className="text-3xl font-bold text-primary">95%+</div>
            <div className="text-sm text-muted-foreground">sustained inbox rate</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Fast Implementation</h3>
            <p className="text-muted-foreground mb-4">
              See results in as little as 36 hours with our proven methodology and AI-powered optimization.
            </p>
            <div className="text-3xl font-bold text-primary">36hrs</div>
            <div className="text-sm text-muted-foreground">to first results</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3">Sustainable Results</h3>
            <p className="text-muted-foreground mb-4">
              Our continuous monitoring and optimization ensures you stay in Primary, not slip back to Promotions.
            </p>
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">monitoring & tuning</div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison Visual */}
      <div className="mt-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Promotions Tab */}
          <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="text-2xl font-bold text-red-500 mb-2">Promotions Tab</div>
                <div className="text-sm text-muted-foreground">Where most emails end up</div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Checked Daily</span>
                  <span className="font-bold text-red-500">5-10%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Average Open Rate</span>
                  <span className="font-bold text-red-500">2-5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Average CTR</span>
                  <span className="font-bold text-red-500">0.1-0.3%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">User Perception</span>
                  <span className="font-bold text-red-500">Low Priority</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Primary Tab */}
          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20 shadow-xl shadow-green-500/10">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="text-2xl font-bold text-green-500 mb-2">Primary Tab</div>
                <div className="text-sm text-muted-foreground">Where you want to be</div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Checked Daily</span>
                  <span className="font-bold text-green-500">90%+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Average Open Rate</span>
                  <span className="font-bold text-green-500">20-30%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Average CTR</span>
                  <span className="font-bold text-green-500">2-5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">User Perception</span>
                  <span className="font-bold text-green-500">High Priority</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
