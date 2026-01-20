import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";
import { AIInsights } from "@/types/report";

interface DynamicActionableInsightsProps {
  insights: AIInsights;
}

export const DynamicActionableInsights = ({ insights }: DynamicActionableInsightsProps) => {
  const hasStrengths = insights.strengths && insights.strengths.length > 0;
  const hasWeaknesses = insights.weaknesses && insights.weaknesses.length > 0;
  const hasRecommendations = insights.recommendations && insights.recommendations.length > 0;

  return (
    <div className="space-y-6">
      {/* AI Summary */}
      {insights.summary && (
        <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              AI Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{insights.summary}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        {hasStrengths && (
          <Card className="border-success/30 bg-success/5 backdrop-blur shadow-xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2 text-success">
                <TrendingUp className="w-5 h-5" />
                What's Working Well
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {insights.strengths!.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground/80">{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Weaknesses */}
        {hasWeaknesses && (
          <Card className="border-warning/30 bg-warning/5 backdrop-blur shadow-xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2 text-warning">
                <AlertTriangle className="w-5 h-5" />
                Areas for Improvement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {insights.weaknesses!.map((weakness, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-4 h-4 rounded-full bg-warning/30 flex items-center justify-center text-xs font-bold text-warning mt-0.5 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-sm text-foreground/80">{weakness}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Recommendations */}
      {hasRecommendations && (
        <Card className="border-primary/30 bg-primary/5 backdrop-blur shadow-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2 text-primary">
              <Lightbulb className="w-5 h-5" />
              Recommended Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.recommendations!.map((recommendation, index) => (
                <div 
                  key={index} 
                  className="p-4 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-sm">{recommendation}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Processing timestamp */}
      {insights.processedAt && (
        <p className="text-xs text-muted-foreground text-center">
          Insights generated on {new Date(insights.processedAt).toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      )}
    </div>
  );
};
