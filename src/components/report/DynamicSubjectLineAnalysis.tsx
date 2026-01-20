import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { SubjectLine } from "@/types/report";

interface DynamicSubjectLineAnalysisProps {
  subjectLines: SubjectLine[];
}

export const DynamicSubjectLineAnalysis = ({ subjectLines }: DynamicSubjectLineAnalysisProps) => {
  // Sort by open rate descending
  const sortedLines = [...subjectLines].sort((a, b) => b.openRate - a.openRate);
  const avgOpenRate = subjectLines.reduce((sum, s) => sum + s.openRate, 0) / subjectLines.length;

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Top Performing Subject Lines</CardTitle>
        <p className="text-sm text-muted-foreground">Ranked by open rate performance</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedLines.slice(0, 5).map((line, index) => {
            const isAboveAvg = line.openRate > avgOpenRate;
            
            return (
              <div key={index} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <p className="font-medium text-sm flex-1 text-foreground/40 blur-[2px]">{line.subject}</p>
                  <Badge 
                    variant={
                      line.performance === "excellent" ? "default" : 
                      line.performance === "good" ? "secondary" : 
                      "outline"
                    }
                    className="ml-2"
                  >
                    {line.performance}
                  </Badge>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Open Rate:</span>
                    <span className="font-semibold flex items-center gap-1">
                      {line.openRate}%
                      {isAboveAvg && <TrendingUp className="w-3 h-3 text-success" />}
                      {!isAboveAvg && <TrendingDown className="w-3 h-3 text-destructive" />}
                    </span>
                  </div>
                  {line.clickRate && (
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Click Rate:</span>
                      <span className="font-semibold">{line.clickRate}%</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
