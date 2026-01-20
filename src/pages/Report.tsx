import { useParams } from "react-router-dom";
import { ReportHeader } from "@/components/report/ReportHeader";
import { MetricCard } from "@/components/report/MetricCard";
import { DynamicCampaignPerformanceChart, DynamicInboxPlacementChart } from "@/components/report/DynamicCharts";
import { DynamicSubjectLineAnalysis } from "@/components/report/DynamicSubjectLineAnalysis";
import { DynamicSendingPatternsChart } from "@/components/report/DynamicSendingPatternsChart";
import { DynamicDemographicsChart } from "@/components/report/DynamicDemographicsChart";
import { DynamicCampaignTypeAnalysis } from "@/components/report/DynamicCampaignTypeAnalysis";
import { DynamicActionableInsights } from "@/components/report/DynamicActionableInsights";
import { Mail, TrendingUp, Users, Target, Zap, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { useReport, hasData, formatReportPeriod } from "@/hooks/useReport";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Report = () => {
  const { reportId } = useParams<{ reportId: string }>();
  const { report, isLoading, error, refetch } = useReport(reportId);

  const summaryAnimation = useScrollAnimation();
  const campaignAnimation = useScrollAnimation();
  const typeAnalysisAnimation = useScrollAnimation();
  const deliverabilityAnimation = useScrollAnimation();
  const subjectSendingAnimation = useScrollAnimation();
  const demographicsAnimation = useScrollAnimation();
  const insightsAnimation = useScrollAnimation();

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md w-full mx-4">
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <h2 className="text-xl font-semibold">Loading Report...</h2>
            <p className="text-muted-foreground text-center">
              {report?.status === 'processing' 
                ? 'Your report is being processed with AI insights. This may take a moment.'
                : 'Fetching your email health report data.'}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error state
  if (error || !report) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md w-full mx-4">
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <AlertCircle className="w-12 h-12 text-destructive" />
            <h2 className="text-xl font-semibold">Report Not Found</h2>
            <p className="text-muted-foreground text-center">
              {error || 'The requested report could not be found.'}
            </p>
            <Button onClick={refetch} variant="outline">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Processing state
  if (report.status === 'processing') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md w-full mx-4">
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <h2 className="text-xl font-semibold">Processing Report...</h2>
            <p className="text-muted-foreground text-center">
              Your report is being enhanced with AI-powered insights. This typically takes 10-30 seconds.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Format the report period
  const reportPeriodStr = formatReportPeriod(report.reportPeriod.start, report.reportPeriod.end);

  // Check which sections have data
  const hasMetrics = hasData(report.metrics);
  const hasCampaigns = hasData(report.campaigns);
  const hasCampaignTypes = hasData(report.campaignTypes);
  const hasDeliverability = hasData(report.deliverability);
  const hasSubjectLines = hasData(report.subjectLines);
  const hasSendingPatterns = hasData(report.sendingPatterns);
  const hasDemographics = hasData(report.demographics);
  const hasInsights = hasData(report.aiInsights);

  return (
    <div className="min-h-screen bg-background">
      {/* Email Health Report */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ReportHeader brandName={report.brandName} reportPeriod={reportPeriodStr} />

          {/* Executive Summary - Metrics */}
          {hasMetrics && (
            <div ref={summaryAnimation.ref} className={`mb-12 transition-all duration-700 ${summaryAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3 animate-fade-in">
                Executive Summary
                <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {report.metrics?.totalEmailsSent && (
                  <MetricCard 
                    title="Total Emails Sent" 
                    value={report.metrics.totalEmailsSent.value.toLocaleString()} 
                    change={report.metrics.totalEmailsSent.change?.value}
                    changeType={report.metrics.totalEmailsSent.change?.type || 'neutral'}
                    icon={Mail} 
                    iconColor="text-primary" 
                  />
                )}
                {report.metrics?.deliveryRate && (
                  <MetricCard 
                    title="Delivery Rate" 
                    value={`${report.metrics.deliveryRate.value}%`}
                    change={report.metrics.deliveryRate.change?.value}
                    changeType={report.metrics.deliveryRate.change?.type || 'neutral'}
                    icon={CheckCircle} 
                    iconColor="text-success" 
                  />
                )}
                {report.metrics?.avgReadRate && (
                  <MetricCard 
                    title="Average Read Rate" 
                    value={`${report.metrics.avgReadRate.value}%`}
                    change={report.metrics.avgReadRate.change?.value}
                    changeType={report.metrics.avgReadRate.change?.type || 'neutral'}
                    icon={TrendingUp} 
                    iconColor="text-secondary" 
                  />
                )}
                {report.metrics?.avgDeleteRate && (
                  <MetricCard 
                    title="Average Delete Rate" 
                    value={`${report.metrics.avgDeleteRate.value}%`}
                    change={report.metrics.avgDeleteRate.change?.value}
                    changeType={report.metrics.avgDeleteRate.change?.type || 'neutral'}
                    icon={Target} 
                    iconColor="text-warning" 
                  />
                )}
                {report.metrics?.activeSubscribers && (
                  <MetricCard 
                    title="Active Subscribers" 
                    value={report.metrics.activeSubscribers.value.toLocaleString()}
                    change={report.metrics.activeSubscribers.change?.value}
                    changeType={report.metrics.activeSubscribers.change?.type || 'neutral'}
                    icon={Users} 
                    iconColor="text-info" 
                  />
                )}
                {report.metrics?.gmailInboxRate && (
                  <MetricCard 
                    title="Gmail Inbox Rate" 
                    value={`${report.metrics.gmailInboxRate.value}%`}
                    change={report.metrics.gmailInboxRate.change?.value}
                    changeType={report.metrics.gmailInboxRate.change?.type || 'neutral'}
                    icon={Zap} 
                    iconColor="text-destructive" 
                  />
                )}
              </div>
            </div>
          )}

          {/* Campaign Performance */}
          {hasCampaigns && (
            <div ref={campaignAnimation.ref} className={`mb-12 transition-all duration-700 ${campaignAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                Campaign Performance
                <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <DynamicCampaignPerformanceChart campaigns={report.campaigns!} />
            </div>
          )}

          {/* Campaign Type Analysis */}
          {hasCampaignTypes && (
            <div ref={typeAnalysisAnimation.ref} className={`mb-12 transition-all duration-700 ${typeAnalysisAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                Campaign Type Analysis
                <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <DynamicCampaignTypeAnalysis campaignTypes={report.campaignTypes!} />
            </div>
          )}

          {/* Email Deliverability */}
          {hasDeliverability && (
            <div ref={deliverabilityAnimation.ref} className={`mb-12 transition-all duration-700 ${deliverabilityAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                Email Deliverability
                <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <DynamicInboxPlacementChart deliverability={report.deliverability!} />
            </div>
          )}

          {/* Subject Line & Sending Patterns */}
          {(hasSubjectLines || hasSendingPatterns) && (
            <div ref={subjectSendingAnimation.ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 transition-all duration-700 ${subjectSendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {hasSubjectLines && (
                <div>
                  <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                    Subject Line Performance
                    <span className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
                  </h2>
                  <DynamicSubjectLineAnalysis subjectLines={report.subjectLines!} />
                </div>
              )}
              {hasSendingPatterns && (
                <div>
                  <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                    Sending Patterns
                    <span className="h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
                  </h2>
                  <DynamicSendingPatternsChart sendingPatterns={report.sendingPatterns!} />
                </div>
              )}
            </div>
          )}

          {/* Audience Demographics */}
          {hasDemographics && (
            <div ref={demographicsAnimation.ref} className={`mb-12 transition-all duration-700 ${demographicsAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                Audience Demographics
                <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <DynamicDemographicsChart demographics={report.demographics!} />
            </div>
          )}

          {/* AI Insights / What You Can Do Next */}
          {hasInsights && (
            <div ref={insightsAnimation.ref} className={`mb-12 transition-all duration-700 ${insightsAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                What You Can Do Next
                <span className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
              </h2>
              <DynamicActionableInsights insights={report.aiInsights!} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Report;
