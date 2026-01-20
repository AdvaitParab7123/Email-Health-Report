import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, ShoppingCart, Calendar, Image, MessageSquare, CheckCircle2, TrendingUp } from "lucide-react";

export const AMPBenefits = () => {
  return (
    <section className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Supercharge Engagement with AMP Emails</h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Turn static emails into interactive experiences that drive action—right from the inbox
        </p>
      </div>

      {/* What is AMP */}
      <div className="max-w-4xl mx-auto mb-16">
        <Card className="bg-gradient-to-br from-primary/10 via-orange-500/10 to-primary/10 border-primary/20 shadow-xl">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">What are AMP Emails?</h3>
                <p className="text-muted-foreground mb-4">
                  AMP (Accelerated Mobile Pages) for Email brings the power of dynamic web pages into the inbox. 
                  Recipients can browse products, fill forms, schedule appointments, and complete purchases—all without leaving Gmail.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">20-30%</div>
                    <div className="text-xs text-muted-foreground">Higher Engagement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">15-25%</div>
                    <div className="text-xs text-muted-foreground">More Conversions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">40%</div>
                    <div className="text-xs text-muted-foreground">Faster Checkout</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">3x</div>
                    <div className="text-xs text-muted-foreground">Better UX</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AMP Use Cases */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Interactive Shopping</h3>
            <p className="text-muted-foreground mb-4">
              Let customers browse products, view real-time inventory, select variants, and add to cart—directly from the email.
            </p>
            <ul className="space-y-2">
              {["Product carousels", "Size & color selection", "Add to cart", "Real-time pricing"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Booking & Reservations</h3>
            <p className="text-muted-foreground mb-4">
              Enable customers to check availability, select dates, and complete bookings without leaving their inbox.
            </p>
            <ul className="space-y-2">
              {["Real-time availability", "Date selection", "Instant booking", "Calendar integration"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Surveys & Feedback</h3>
            <p className="text-muted-foreground mb-4">
              Collect valuable feedback with interactive forms that customers can complete right in their inbox.
            </p>
            <ul className="space-y-2">
              {["One-click responses", "Multi-step forms", "Rating systems", "Instant submission"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <Image className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Dynamic Content</h3>
            <p className="text-muted-foreground mb-4">
              Show personalized, up-to-date content that refreshes when the email is opened—always relevant, never stale.
            </p>
            <ul className="space-y-2">
              {["Live pricing", "Stock levels", "Countdown timers", "Personalized offers"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Account Updates</h3>
            <p className="text-muted-foreground mb-4">
              Let users update preferences, manage subscriptions, or take account actions without visiting your website.
            </p>
            <ul className="space-y-2">
              {["Preference updates", "Subscription management", "Profile editing", "Quick actions"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardContent className="p-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Abandoned Cart Recovery</h3>
            <p className="text-muted-foreground mb-4">
              Show exact cart contents with current pricing and enable one-click purchase completion—perfect for your brand.
            </p>
            <ul className="space-y-2">
              {["Cart preview", "Current pricing", "Quick checkout", "25%+ recovery rate"].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Why AMP for Your Brand */}
      <div className="max-w-5xl mx-auto">
        <Card className="bg-gradient-to-br from-card to-card/50 backdrop-blur border-border/50 shadow-xl">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Perfect for Travel & E-commerce</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-3 text-lg">For Your Campaigns:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Flash Sales</div>
                      <div className="text-sm text-muted-foreground">Live countdown timers and real-time inventory</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Flight & Hotel Bookings</div>
                      <div className="text-sm text-muted-foreground">Check availability and book directly from email</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Personalized Recommendations</div>
                      <div className="text-sm text-muted-foreground">Dynamic content based on user preferences</div>
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-3 text-lg">Expected Impact:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">30% Higher Engagement</div>
                      <div className="text-sm text-muted-foreground">Interactive elements keep users engaged longer</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">20% More Conversions</div>
                      <div className="text-sm text-muted-foreground">Reduce friction in the booking journey</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">40% Faster Checkout</div>
                      <div className="text-sm text-muted-foreground">Complete purchase without leaving inbox</div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
