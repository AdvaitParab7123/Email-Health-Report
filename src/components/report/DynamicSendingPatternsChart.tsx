import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { SendingPatterns } from "@/types/report";

interface DynamicSendingPatternsChartProps {
  sendingPatterns: SendingPatterns;
}

export const DynamicSendingPatternsChart = ({ sendingPatterns }: DynamicSendingPatternsChartProps) => {
  const dayData = sendingPatterns.byDay || [];
  const hourData = sendingPatterns.byHour || [];

  // Determine which chart to show primarily
  const showDayChart = dayData.length > 0;
  const showHourChart = hourData.length > 0;

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Sending Patterns</CardTitle>
        <p className="text-sm text-muted-foreground">
          {sendingPatterns.bestDay && `Best day: ${sendingPatterns.bestDay}`}
          {sendingPatterns.bestDay && sendingPatterns.bestHour && ' • '}
          {sendingPatterns.bestHour !== undefined && `Best hour: ${formatHour(sendingPatterns.bestHour)}`}
        </p>
      </CardHeader>
      <CardContent>
        {showDayChart && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-4">By Day of Week</h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={dayData}>
                <defs>
                  <linearGradient id="colorDay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.9}/>
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.5}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Bar dataKey="count" fill="url(#colorDay)" radius={[4, 4, 0, 0]} name="Campaigns" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {showHourChart && (
          <div>
            <h4 className="text-sm font-semibold mb-4">By Hour of Day</h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={hourData.map(h => ({ ...h, hourLabel: formatHour(h.hour) }))}>
                <defs>
                  <linearGradient id="colorHour" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity={0.9}/>
                    <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity={0.5}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="hourLabel" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  interval={2}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Bar dataKey="count" fill="url(#colorHour)" radius={[4, 4, 0, 0]} name="Emails Sent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {!showDayChart && !showHourChart && (
          <p className="text-muted-foreground text-center py-8">No sending pattern data available</p>
        )}
      </CardContent>
    </Card>
  );
};

function formatHour(hour: number): string {
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}
