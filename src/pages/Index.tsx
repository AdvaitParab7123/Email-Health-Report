import { ReportHeader } from "@/components/report/ReportHeader";
import { MetricCard } from "@/components/report/MetricCard";
import { RealCampaignPerformanceChart, RealInboxPlacementChart } from "@/components/report/RealDataCharts";
import { SubjectLineAnalysis } from "@/components/report/SubjectLineAnalysis";
import { SendingPatternsChart } from "@/components/report/SendingPatternsChart";
import { DemographicsChart } from "@/components/report/DemographicsChart";
import { CampaignTypeAnalysis } from "@/components/report/CampaignTypeAnalysis";
import { ActionableInsights } from "@/components/report/ActionableInsights";
import { Mail, TrendingUp, Users, Target, Zap, CheckCircle } from "lucide-react";
import { calculateMetrics } from "@/data/travelokaData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Index = () => {
  const metrics = calculateMetrics();
  const summaryAnimation = useScrollAnimation();
  const campaignAnimation = useScrollAnimation();
  const typeAnalysisAnimation = useScrollAnimation();
  const deliverabilityAnimation = useScrollAnimation();
  const subjectSendingAnimation = useScrollAnimation();
  const demographicsAnimation = useScrollAnimation();
  const insightsAnimation = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      {/* Email Health Report */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ReportHeader brandName="Your Brand" reportPeriod="November 1 - November 30, 2025" />

          <div ref={summaryAnimation.ref} className={`mb-12 transition-all duration-700 ${summaryAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3 animate-fade-in">
              Executive Summary
              <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <MetricCard title="Total Emails Sent" value="108,600" change="+18.2%" changeType="positive" icon={Mail} iconColor="text-primary" />
              <MetricCard title="Delivery Rate" value={`${metrics.deliveryRate}%`} change="+0.8%" changeType="positive" icon={CheckCircle} iconColor="text-success" />
              <MetricCard title="Average Read Rate" value={`${metrics.avgReadRate}%`} change="+2.1%" changeType="positive" icon={TrendingUp} iconColor="text-secondary" />
              <MetricCard title="Average Delete Rate" value={`${metrics.avgDeleteRate}%`} change="-1.2%" changeType="positive" icon={Target} iconColor="text-warning" />
              <MetricCard title="Active Subscribers" value="285,400" change="+12.5%" changeType="positive" icon={Users} iconColor="text-info" />
              <MetricCard title="Gmail Inbox Rate" value={`${metrics.gmailInboxRate}%`} change="-15.4%" changeType="negative" icon={Zap} iconColor="text-destructive" />
            </div>
          </div>

          <div ref={campaignAnimation.ref} className={`mb-12 transition-all duration-700 ${campaignAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
              Campaign Performance
              <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
            </h2>
            <RealCampaignPerformanceChart />
          </div>

          <div ref={typeAnalysisAnimation.ref} className={`mb-12 transition-all duration-700 ${typeAnalysisAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
              Campaign Type Analysis
              <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
            </h2>
            <CampaignTypeAnalysis />
          </div>

          <div ref={deliverabilityAnimation.ref} className={`mb-12 transition-all duration-700 ${deliverabilityAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
              Email Deliverability
              <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
            </h2>
            <RealInboxPlacementChart />
          </div>

          <div ref={subjectSendingAnimation.ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 transition-all duration-700 ${subjectSendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                Subject Line Performance
                <span className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <SubjectLineAnalysis />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                Sending Patterns
                <span className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <SendingPatternsChart />
            </div>
          </div>

          <div ref={demographicsAnimation.ref} className={`mb-12 transition-all duration-700 ${demographicsAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
              Audience Demographics
              <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
            </h2>
            <DemographicsChart />
          </div>

          <div ref={insightsAnimation.ref} className={`mb-12 transition-all duration-700 ${insightsAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
              What You Can Do Next
              <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
            </h2>
            <ActionableInsights />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
