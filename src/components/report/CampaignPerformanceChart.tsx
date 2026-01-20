import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Week 1", sent: 45000, delivered: 44100, opened: 13230, clicked: 3969 },
  { name: "Week 2", sent: 52000, delivered: 50960, opened: 15288, clicked: 4586 },
  { name: "Week 3", sent: 48000, delivered: 47040, opened: 14112, clicked: 4234 },
  { name: "Week 4", sent: 55000, delivered: 53900, opened: 16170, clicked: 4851 },
];

export const CampaignPerformanceChart = () => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Campaign Performance Trends</CardTitle>
        <p className="text-sm text-muted-foreground">Weekly engagement metrics overview</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data} barGap={8}>
            <defs>
              <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.9}/>
                <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0.6}/>
              </linearGradient>
              <linearGradient id="colorDelivered" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={0.9}/>
                <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0.6}/>
              </linearGradient>
              <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-3))" stopOpacity={0.9}/>
                <stop offset="100%" stopColor="hsl(var(--chart-3))" stopOpacity={0.6}/>
              </linearGradient>
              <linearGradient id="colorClicked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-4))" stopOpacity={0.9}/>
                <stop offset="100%" stopColor="hsl(var(--chart-4))" stopOpacity={0.6}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.3} />
            <XAxis 
              dataKey="name" 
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
              cursor={{ fill: 'hsl(var(--muted))', opacity: 0.2 }}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar dataKey="sent" fill="url(#colorSent)" name="Sent" radius={[8, 8, 0, 0]} />
            <Bar dataKey="delivered" fill="url(#colorDelivered)" name="Delivered" radius={[8, 8, 0, 0]} />
            <Bar dataKey="opened" fill="url(#colorOpened)" name="Opened" radius={[8, 8, 0, 0]} />
            <Bar dataKey="clicked" fill="url(#colorClicked)" name="Clicked" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
