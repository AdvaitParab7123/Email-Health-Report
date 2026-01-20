import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, ArrowRight } from "lucide-react";
import { calculateMetrics } from "@/data/travelokaData";

export const RevenueGapAnalysis = () => {
  const metrics = calculateMetrics();
  
  // E-commerce/Travel industry assumptions for Your Brand
  const totalEmails = metrics.totalVolume;
  const currentReadRate = parseFloat(metrics.avgReadRate); // ~9.4%
  const currentConversionRate = 1.5; // Industry standard for promotional emails
  const averageOrderValue = 200; // USD for travel bookings
  
  // Calculate current revenue
  const currentReaders = (totalEmails * currentReadRate) / 100;
  const currentConversions = (currentReaders * currentConversionRate) / 100;
  const currentRevenue = currentConversions * averageOrderValue;
  
  // With Primary Tab Placement (2x CTR improvement)
  const primaryTabReadRate = currentReadRate * 2;
  const primaryTabReaders = (totalEmails * primaryTabReadRate) / 100;
  const primaryTabConversions = (primaryTabReaders * currentConversionRate) / 100;
  const primaryTabRevenue = primaryTabConversions * averageOrderValue;
  
  // With AMP + Primary (additional 30% engagement boost)
  const ampReadRate = primaryTabReadRate * 1.3;
  const ampConversionRate = currentConversionRate * 1.25; // AMP improves conversion too
  const ampReaders = (totalEmails * ampReadRate) / 100;
  const ampConversions = (ampReaders * ampConversionRate) / 100;
  const ampRevenue = ampConversions * averageOrderValue;
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Your Revenue Growth Potential</h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Based on your November campaign data, here's what you're leaving on the table
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* Current State */}
        <Card className="bg-card/50 backdrop-blur border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-muted/20 to-transparent" />
          <CardHeader className="relative">
            <CardTitle className="text-2xl flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-muted-foreground" />
              Current Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Gmail Inbox Rate</div>
              <div className="text-3xl font-bold text-muted-foreground">{metrics.gmailInboxRate}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Avg. Read Rate</div>
              <div className="text-3xl font-bold text-muted-foreground">{currentReadRate.toFixed(1)}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Estimated Conversions</div>
              <div className="text-3xl font-bold text-muted-foreground">{Math.round(currentConversions)}</div>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground mb-1">Estimated Revenue</div>
              <div className="text-4xl font-bold text-muted-foreground">{formatCurrency(currentRevenue)}</div>
            </div>
          </CardContent>
        </Card>

        {/* With Primary Tab */}
        <Card className="bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/30 relative overflow-hidden shadow-xl shadow-primary/20">
          <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-primary-foreground text-sm font-bold rounded-bl-lg">
            +{Math.round(((primaryTabRevenue - currentRevenue) / currentRevenue) * 100)}% Revenue
          </div>
          <CardHeader className="relative">
            <CardTitle className="text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              With Primary Tab
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Gmail Inbox Rate</div>
              <div className="text-3xl font-bold text-primary">95%+</div>
              <div className="text-xs text-green-500">↑ {(95 - parseFloat(metrics.gmailInboxRate)).toFixed(0)}pp improvement</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Projected Read Rate</div>
              <div className="text-3xl font-bold text-primary">{primaryTabReadRate.toFixed(1)}%</div>
              <div className="text-xs text-green-500">↑ 2x increase</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Projected Conversions</div>
              <div className="text-3xl font-bold text-primary">{Math.round(primaryTabConversions)}</div>
              <div className="text-xs text-green-500">↑ {Math.round(primaryTabConversions - currentConversions)} more</div>
            </div>
            <div className="pt-4 border-t border-primary/30">
              <div className="text-sm text-muted-foreground mb-1">Projected Revenue</div>
              <div className="text-4xl font-bold text-primary">{formatCurrency(primaryTabRevenue)}</div>
              <div className="text-xs text-green-500">↑ {formatCurrency(primaryTabRevenue - currentRevenue)} uplift</div>
            </div>
          </CardContent>
        </Card>

        {/* With AMP + Primary */}
        <Card className="bg-gradient-to-br from-primary/20 to-orange-500/20 border-primary/50 relative overflow-hidden shadow-2xl shadow-primary/30 scale-105">
          <div className="absolute top-0 right-0 px-4 py-1 bg-gradient-to-r from-primary to-orange-500 text-primary-foreground text-sm font-bold rounded-bl-lg">
            +{Math.round(((ampRevenue - currentRevenue) / currentRevenue) * 100)}% Revenue
          </div>
          <div className="absolute top-0 left-0 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-br-lg">
            BEST OPTION
          </div>
          <CardHeader className="relative">
            <CardTitle className="text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              With AMP + Primary Tab
            </CardTitle>
          </CardHeader>
          <CardContent className="relative space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Gmail Inbox Rate</div>
              <div className="text-3xl font-bold text-primary">98%+</div>
              <div className="text-xs text-green-500">↑ {(98 - parseFloat(metrics.gmailInboxRate)).toFixed(0)}pp improvement</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Projected Read Rate</div>
              <div className="text-3xl font-bold text-primary">{ampReadRate.toFixed(1)}%</div>
              <div className="text-xs text-green-500">↑ 2.6x increase</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Projected Conversions</div>
              <div className="text-3xl font-bold text-primary">{Math.round(ampConversions)}</div>
              <div className="text-xs text-green-500">↑ {Math.round(ampConversions - currentConversions)} more</div>
            </div>
            <div className="pt-4 border-t border-primary/50">
              <div className="text-sm text-muted-foreground mb-1">Projected Revenue</div>
              <div className="text-4xl font-bold text-primary">{formatCurrency(ampRevenue)}</div>
              <div className="text-xs text-green-500">↑ {formatCurrency(ampRevenue - currentRevenue)} uplift</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Card className="bg-card/30 backdrop-blur border-border/50 max-w-4xl mx-auto">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Methodology:</span> Calculations based on November 2025 campaign data ({totalEmails.toLocaleString()} emails sent) with industry-standard conversion rates for E-commerce/Travel sector. 
              Assumes ${averageOrderValue} average order value and {currentConversionRate}% email-to-conversion rate. Primary tab placement typically delivers 2-3x CTR improvement, while AMP emails add an additional 20-30% engagement boost.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
