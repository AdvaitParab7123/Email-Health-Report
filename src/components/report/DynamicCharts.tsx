import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Campaign, Deliverability } from "@/types/report";

interface CampaignPerformanceProps {
  campaigns: Campaign[];
}

export const DynamicCampaignPerformanceChart = ({ campaigns }: CampaignPerformanceProps) => {
  // Aggregate campaigns into weekly data
  const weeklyData = aggregateToWeekly(campaigns);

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

function aggregateToWeekly(campaigns: Campaign[]) {
  // Sort campaigns by date
  const sorted = [...campaigns].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Group into weeks (roughly 7 days each)
  const weeksMap = new Map<string, { sent: number; delivered: number; opened: number; clicked: number }>();
  
  sorted.forEach((campaign, index) => {
    const weekNum = Math.floor(index / 3) + 1; // Roughly 3 campaigns per week
    const weekKey = `Week ${weekNum}`;
    
    const existing = weeksMap.get(weekKey) || { sent: 0, delivered: 0, opened: 0, clicked: 0 };
    const volume = campaign.volume || 0;
    const readRate = campaign.readRate || 0;
    
    existing.sent += volume;
    existing.delivered += Math.round(volume * 0.98); // ~98% delivery
    existing.opened += Math.round(volume * (readRate / 100));
    existing.clicked += Math.round(volume * (readRate / 200)); // ~half of opens click
    
    weeksMap.set(weekKey, existing);
  });
  
  return Array.from(weeksMap.entries()).map(([week, data]) => ({
    week,
    ...data
  }));
}

interface InboxPlacementProps {
  deliverability: Deliverability;
}

export const DynamicInboxPlacementChart = ({ deliverability }: InboxPlacementProps) => {
  const gmailData = deliverability.gmail ? [
    { name: "Inbox", value: deliverability.gmail.inbox, color: "hsl(var(--chart-3))" },
    { name: "Spam", value: deliverability.gmail.spam, color: "hsl(var(--destructive))" },
  ] : [];

  const yahooData = deliverability.yahoo ? [
    { name: "Inbox", value: deliverability.yahoo.inbox, color: "hsl(var(--chart-3))" },
    { name: "Spam", value: deliverability.yahoo.spam, color: "hsl(var(--destructive))" },
  ] : [];

  const outlookData = deliverability.outlook ? [
    { name: "Inbox", value: deliverability.outlook.inbox, color: "hsl(var(--chart-3))" },
    { name: "Junk", value: deliverability.outlook.spam, color: "hsl(var(--destructive))" },
  ] : [];

  // Determine status message
  const gmailInbox = deliverability.gmail?.inbox || 0;
  const yahooInbox = deliverability.yahoo?.inbox || 0;
  const outlookInbox = deliverability.outlook?.inbox || 0;

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Inbox Placement Analysis</CardTitle>
        <p className="text-sm text-muted-foreground">Distribution across major email providers</p>
      </CardHeader>
      <CardContent>
        <div className="flex gap-8 flex-wrap lg:flex-nowrap">
          {gmailData.length > 0 && <ChartSection title="Gmail" data={gmailData} id="gmail" />}
          {yahooData.length > 0 && <ChartSection title="Yahoo" data={yahooData} id="yahoo" />}
          {outlookData.length > 0 && <ChartSection title="Outlook" data={outlookData} id="outlook" />}
        </div>
        <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border/50">
          <p className="text-sm text-muted-foreground">
            {yahooInbox >= 95 && outlookInbox >= 95 && (
              <span className="font-semibold text-success">Yahoo & Outlook: Excellent</span>
            )}
            {gmailInbox < 50 && (
              <span className="font-semibold text-warning ml-2">Gmail: Needs Attention</span>
            )}
            {gmailInbox >= 50 && gmailInbox < 80 && (
              <span className="font-semibold text-info ml-2">Gmail: Good</span>
            )}
            {gmailInbox >= 80 && (
              <span className="font-semibold text-success ml-2">Gmail: Excellent</span>
            )}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

interface ChartData {
  name: string;
  value: number;
  color: string;
}

const ChartSection = ({ title, data, id }: { title: string; data: ChartData[]; id: string }) => (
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
          {data.map((_, index) => (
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
