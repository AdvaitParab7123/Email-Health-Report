import { useState } from "react";
import { Card } from "@/components/ui/card";
import { AlertCircle, TrendingUp, Target, Zap, Mail, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
export const ActionableInsights = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const insights = [{
    priority: "Critical",
    icon: AlertCircle,
    iconColor: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
    title: "Fix Gmail Deliverability Issues",
    problem: "Only 24.5% of emails reach Gmail inbox, with 64% landing in Promotions tab",
    impact: "You're losing 75% potential engagement from Gmail users",
    actions: ["Implement BIMI (Brand Indicators for Message Identification)", "Audit email authentication (SPF, DKIM, DMARC)", "Reduce promotional language and improve content quality"],
    expectedGain: "2-3x improvement in Gmail engagement rates"
  }, {
    priority: "High",
    icon: TrendingUp,
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    title: "Optimize Subject Lines for Higher Open Rates",
    problem: "Read rates vary significantly (6.2% to 20.4%) across campaigns",
    impact: "Inconsistent engagement leaving revenue on the table",
    actions: ["A/B test emoji usage - your best performers use strategic emojis", "Keep subject lines under 50 characters for mobile", "Personalize with destination names and preferences"],
    expectedGain: "15-25% increase in open rates"
  }, {
    priority: "High",
    icon: Target,
    iconColor: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/30",
    title: "Implement Advanced Segmentation",
    problem: "One-size-fits-all approach to 285K+ subscribers",
    impact: "Missing opportunities for personalized engagement",
    actions: ["Segment by travel preferences (beach, adventure, luxury)", "Create RFM (Recency, Frequency, Monetary) segments", "Build win-back campaigns for inactive subscribers"],
    expectedGain: "30-40% boost in conversion rates"
  }, {
    priority: "Medium",
    icon: Zap,
    iconColor: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
    title: "Implement AMP for Interactive Emails",
    problem: "Static emails requiring users to click through to website",
    impact: "High friction in booking journey reducing conversions",
    actions: ["Add interactive booking widgets directly in emails", "Enable real-time price updates without leaving inbox", "Add interactive carousels for destination exploration"],
    expectedGain: "2x increase in email-to-booking conversion"
  }, {
    priority: "Medium",
    icon: Mail,
    iconColor: "text-info",
    bgColor: "bg-info/10",
    borderColor: "border-info/30",
    title: "Optimize Send Time & Frequency",
    problem: "Uneven sending patterns throughout the week",
    impact: "Not capitalizing on optimal engagement windows",
    actions: ["Test send times: early morning vs. evening", "Implement timezone-based sending for international audience", "Use predictive sending based on engagement patterns"],
    expectedGain: "10-20% improvement in engagement"
  }, {
    priority: "Low",
    icon: Users,
    iconColor: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/30",
    title: "Reduce List Fatigue & Improve List Health",
    problem: "11.5% average delete rate indicates subscriber fatigue",
    impact: "Declining sender reputation and engagement over time",
    actions: ["Implement sunset policies for inactive subscribers (90+ days)", "Add preference center for frequency control", "Regularly clean bounced and invalid addresses"],
    expectedGain: "Improve sender reputation and deliverability"
  }];
  const priorityOrder = {
    Critical: 0,
    High: 1,
    Medium: 2,
    Low: 3
  };
  const sortedInsights = insights.sort((a, b) => priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder]);
  const goToPrevious = () => {
    setCurrentIndex(prev => prev === 0 ? sortedInsights.length - 1 : prev - 1);
  };
  const goToNext = () => {
    setCurrentIndex(prev => prev === sortedInsights.length - 1 ? 0 : prev + 1);
  };
  const currentInsight = sortedInsights[currentIndex];
  const Icon = currentInsight.icon;
  return <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          Priority ranked by potential impact
        </p>
        <Link to="/growth">
          <Button variant="outline" size="sm" className="gap-2">
            View Revenue Impact
            <TrendingUp className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        <Card className={`p-6 ${currentInsight.bgColor} border ${currentInsight.borderColor} transition-all duration-300 min-h-[320px]`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl ${currentInsight.bgColor} border ${currentInsight.borderColor}`}>
              <Icon className={`w-6 h-6 ${currentInsight.iconColor}`} />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="text-xl font-bold">{currentInsight.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${currentInsight.bgColor} ${currentInsight.iconColor}`}>
                    {currentInsight.priority} Priority
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Problem:</span> {currentInsight.problem}
                </p>
                <p className="text-sm font-semibold text-destructive mt-1">
                  💡 Impact: {currentInsight.impact}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Recommended Actions:</h4>
                <ul className="space-y-1.5">
                  {currentInsight.actions.map((action, actionIndex) => <li key={actionIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary font-bold mt-0.5">→</span>
                      <span>{action}</span>
                    </li>)}
                </ul>
              </div>

              <div className="pt-2 border-t border-border/50">
                <p className="text-sm font-semibold text-success">
                  📈 Expected Gain: {currentInsight.expectedGain}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Navigation Buttons */}
        <Button variant="outline" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-card shadow-lg hover:bg-muted z-10" onClick={goToPrevious}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-card shadow-lg hover:bg-muted z-10" onClick={goToNext}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Dots Navigation */}
      <div className="flex items-center justify-center gap-2">
        {sortedInsights.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-primary w-6' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'}`} />)}
      </div>

      {/* CTA */}
      
    </div>;
};