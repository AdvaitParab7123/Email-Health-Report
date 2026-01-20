import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";

const subjectLines = [
  { 
    subject: "Saatnya jadi Top Spender di Gebyar Your Brand 🏆",
    openRate: 14.49, 
    clickRate: 7.36,
    trend: "up",
    performance: "excellent"
  },
  { 
    subject: "Staycation Hemat setiap Rabu & Kamis 📅", 
    openRate: 12.47, 
    clickRate: 6.71,
    trend: "up",
    performance: "excellent"
  },
  { 
    subject: "Biar weekend nggak biasa-biasa aja, cek promo liburannya! 🌟", 
    openRate: 11.86, 
    clickRate: 5.67,
    trend: "up",
    performance: "good"
  },
  { 
    subject: "Final Day! Flat Prices from RM11, 50% OFF Hotels & More! 😏", 
    openRate: 11.08, 
    clickRate: 6.22,
    trend: "up",
    performance: "good"
  },
];

export const SubjectLineAnalysis = () => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Top Performing Subject Lines</CardTitle>
        <p className="text-sm text-muted-foreground">Real campaigns from November 2025</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {subjectLines.map((line, index) => (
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
                    {line.trend === "up" && <TrendingUp className="w-3 h-3 text-success" />}
                    {line.trend === "down" && <TrendingDown className="w-3 h-3 text-destructive" />}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Click Rate:</span>
                  <span className="font-semibold">{line.clickRate}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
