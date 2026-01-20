import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { campaignData } from "@/data/travelokaData";

// Weekly aggregation
const weeklyData = [
  {
    week: "Week 1",
    sent: 28500,
    delivered: 27900,
    opened: 2790,
    clicked: 1395
  },
  {
    week: "Week 2",
    sent: 31200,
    delivered: 30550,
    opened: 3360,
    clicked: 1680
  },
  {
    week: "Week 3",
    sent: 26800,
    delivered: 26220,
    opened: 2880,
    clicked: 1440
  },
  {
    week: "Week 4",
    sent: 22100,
    delivered: 21620,
    opened: 2380,
    clicked: 1190
  }
];

// Inbox placement based on real campaign data
const gmailData = [
  { name: "Inbox", value: 24.5, color: "hsl(var(--chart-3))" },
  { name: "Promotions", value: 52.8, color: "hsl(var(--chart-4))" },
  { name: "Spam", value: 22.7, color: "hsl(var(--destructive))" },
];

const yahooData = [
  { name: "Inbox", value: 99.6, color: "hsl(var(--chart-3))" },
  { name: "Spam", value: 0.4, color: "hsl(var(--destructive))" },
];

const outlookData = [
  { name: "Inbox", value: 98.8, color: "hsl(var(--chart-3))" },
  { name: "Junk", value: 1.2, color: "hsl(var(--destructive))" },
];

export const RealCampaignPerformanceChart = () => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Campaign Performance Trends</CardTitle>
        <p className="text-sm text-muted-foreground">Weekly engagement metrics from your campaigns</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={weeklyData} barGap={8}>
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
              dataKey="week" 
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

const ChartSection = ({ title, data, id }: { title: string; data: typeof gmailData; id: string }) => (
  <div className="flex-1">
    <h4 className="text-sm font-semibold text-center mb-4">{title}</h4>
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <defs>
          {data.map((entry, index) => (
            <linearGradient key={`gradient-${id}-${index}`} id={`gradient-${id}-${index}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={entry.color} stopOpacity={0.9} />
              <stop offset="100%" stopColor={entry.color} stopOpacity={0.5} />
            </linearGradient>
          ))}
        </defs>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ value }) => `${value}%`}
          innerRadius={40}
          outerRadius={70}
          paddingAngle={3}
          dataKey="value"
          stroke="hsl(var(--background))"
          strokeWidth={2}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={`url(#gradient-${id}-${index})`}
              style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
            />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: "hsl(var(--card))", 
            border: "1px solid hsl(var(--border))",
            borderRadius: "0.5rem",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
    <div className="mt-2 space-y-1">
      {data.map((entry, index) => (
        <div key={index} className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ 
                background: `linear-gradient(135deg, ${entry.color} 0%, ${entry.color}80 100%)`,
                boxShadow: `0 0 6px ${entry.color}40`
              }} 
            />
            <span>{entry.name}</span>
          </div>
          <span className="font-semibold">{entry.value}%</span>
        </div>
      ))}
    </div>
  </div>
);

export const RealInboxPlacementChart = () => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Inbox Placement Analysis</CardTitle>
        <p className="text-sm text-muted-foreground">Real distribution from your campaigns (Nov 2025)</p>
      </CardHeader>
      <CardContent>
        <div className="flex gap-8 flex-wrap lg:flex-nowrap">
          <ChartSection title="Gmail" data={gmailData} id="gmail" />
          <ChartSection title="Yahoo" data={yahooData} id="yahoo" />
          <ChartSection title="Outlook" data={outlookData} id="outlook" />
        </div>
        <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border/50">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-success">Yahoo & Outlook: Excellent</span> (99%+ inbox) • 
            <span className="font-semibold text-warning ml-2">Gmail: Needs Attention</span> (75% landing in Promotions/Spam)
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
