import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
}

export const MetricCard = ({ 
  title, 
  value, 
  change, 
  changeType = "neutral",
  icon: Icon,
  iconColor = "text-primary"
}: MetricCardProps) => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group animate-fade-in relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
      <CardContent className="p-6 relative">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">{title}</p>
            <div className="flex items-baseline gap-3">
              <p className="text-4xl font-bold text-foreground tracking-tight">{value}</p>
              {change && (
                <span className={cn(
                  "text-xs font-bold px-2.5 py-1.5 rounded-full",
                  changeType === "positive" && "bg-success/20 text-success border border-success/30",
                  changeType === "negative" && "bg-destructive/20 text-destructive border border-destructive/30",
                  changeType === "neutral" && "bg-muted text-muted-foreground border border-border"
                )}>
                  {change}
                </span>
              )}
            </div>
          </div>
          <div className={cn("p-3.5 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:scale-110 transition-transform backdrop-blur border border-primary/20", iconColor)}>
            <Icon className="w-7 h-7" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
