import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CampaignType } from "@/types/report";

interface DynamicCampaignTypeAnalysisProps {
  campaignTypes: CampaignType[];
}

export const DynamicCampaignTypeAnalysis = ({ campaignTypes }: DynamicCampaignTypeAnalysisProps) => {
  // Prepare data for chart
  const chartData = campaignTypes.map(ct => ({
    type: ct.type,
    count: ct.count,
    openRate: ct.avgOpenRate || 0,
    clickRate: ct.avgClickRate || 0,
  }));

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Campaign Type Analysis</CardTitle>
        <p className="text-sm text-muted-foreground">Performance breakdown by campaign type</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bar Chart */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Campaign Count & Performance</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.9}/>
                    <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0.5}/>
                  </linearGradient>
                  <linearGradient id="colorOpenRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--chart-3))" stopOpacity={0.9}/>
                    <stop offset="100%" stopColor="hsl(var(--chart-3))" stopOpacity={0.5}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="type" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  angle={-20}
                  textAnchor="end"
                  height={60}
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
                <Legend />
                <Bar dataKey="count" fill="url(#colorCount)" name="Campaign Count" radius={[4, 4, 0, 0]} />
                <Bar dataKey="openRate" fill="url(#colorOpenRate)" name="Avg Open Rate %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Details List */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Type Details</h4>
            <div className="space-y-4">
              {campaignTypes.map((ct, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold">{ct.type}</h5>
                    <span className="text-sm text-muted-foreground">{ct.count} campaigns</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {ct.avgOpenRate !== undefined && (
                      <div>
                        <span className="text-muted-foreground">Avg Open Rate:</span>
                        <span className="font-semibold ml-2">{ct.avgOpenRate}%</span>
                      </div>
                    )}
                    {ct.avgClickRate !== undefined && (
                      <div>
                        <span className="text-muted-foreground">Avg Click Rate:</span>
                        <span className="font-semibold ml-2">{ct.avgClickRate}%</span>
                      </div>
                    )}
                  </div>
                  {ct.subjects && ct.subjects.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-1">Example subjects:</p>
                      <ul className="text-xs space-y-1">
                        {ct.subjects.slice(0, 2).map((subject, i) => (
                          <li key={i} className="truncate text-foreground/60">• {subject}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
