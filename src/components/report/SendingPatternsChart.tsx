import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { hour: "00:00", emails: 120 },
  { hour: "03:00", emails: 80 },
  { hour: "06:00", emails: 450 },
  { hour: "09:00", emails: 8200 },
  { hour: "12:00", emails: 12500 },
  { hour: "15:00", emails: 9800 },
  { hour: "18:00", emails: 6500 },
  { hour: "21:00", emails: 2100 },
];

export const SendingPatternsChart = () => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Sending Time Distribution</CardTitle>
        <p className="text-sm text-muted-foreground">Average daily email sending pattern</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="hsl(var(--chart-1))" />
                <stop offset="50%" stopColor="hsl(var(--chart-2))" />
                <stop offset="100%" stopColor="hsl(var(--chart-1))" />
              </linearGradient>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
                <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.3} />
            <XAxis 
              dataKey="hour" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))", 
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.75rem",
                boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)"
              }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <defs>
              <filter id="shadow" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                <feOffset dx="0" dy="4" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.3"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <Line 
              type="monotone" 
              dataKey="emails" 
              stroke="url(#lineGradient)"
              strokeWidth={3}
              name="Emails Sent"
              dot={{ fill: "hsl(var(--chart-1))", r: 5, strokeWidth: 2, stroke: "hsl(var(--card))" }}
              activeDot={{ r: 7, fill: "hsl(var(--primary))", stroke: "hsl(var(--card))", strokeWidth: 3 }}
              filter="url(#shadow)"
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border/50">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-primary">Peak sending time:</span> 12:00 - 15:00 CET
            <span className="mx-2">•</span>
            <span className="font-semibold text-success">Best engagement:</span> Morning hours (9:00 - 12:00)
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
