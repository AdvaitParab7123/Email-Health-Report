import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const gmailData = [
  { name: "Primary Inbox", value: 68, color: "hsl(var(--success))" },
  { name: "Promotions", value: 24, color: "hsl(var(--warning))" },
  { name: "Spam", value: 8, color: "hsl(var(--destructive))" },
];

const yahooData = [
  { name: "Inbox", value: 72, color: "hsl(var(--success))" },
  { name: "Spam", value: 28, color: "hsl(var(--destructive))" },
];

const outlookData = [
  { name: "Inbox", value: 81, color: "hsl(var(--success))" },
  { name: "Junk", value: 15, color: "hsl(var(--destructive))" },
  { name: "Other", value: 4, color: "hsl(var(--muted-foreground))" },
];

const ChartSection = ({ title, data }: { title: string; data: typeof gmailData }) => (
  <div className="flex-1">
    <h4 className="text-sm font-semibold text-center mb-4">{title}</h4>
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${value}%`}
          outerRadius={70}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
    <div className="mt-2 space-y-1">
      {data.map((entry, index) => (
        <div key={index} className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
            <span>{entry.name}</span>
          </div>
          <span className="font-semibold">{entry.value}%</span>
        </div>
      ))}
    </div>
  </div>
);

export const InboxPlacementChart = () => {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Inbox Placement Analysis</CardTitle>
        <p className="text-sm text-muted-foreground">Distribution across major email providers</p>
      </CardHeader>
      <CardContent>
        <div className="flex gap-8 flex-wrap lg:flex-nowrap">
          <ChartSection title="Gmail" data={gmailData} />
          <ChartSection title="Yahoo" data={yahooData} />
          <ChartSection title="Outlook" data={outlookData} />
        </div>
      </CardContent>
    </Card>
  );
};
