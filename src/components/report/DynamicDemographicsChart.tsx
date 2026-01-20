import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Demographics } from "@/types/report";

interface DynamicDemographicsChartProps {
  demographics: Demographics;
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export const DynamicDemographicsChart = ({ demographics }: DynamicDemographicsChartProps) => {
  const hasCountry = demographics.byCountry && demographics.byCountry.length > 0;
  const hasDevice = demographics.byDevice && demographics.byDevice.length > 0;
  const hasEmailClient = demographics.byEmailClient && demographics.byEmailClient.length > 0;

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Audience Demographics</CardTitle>
        <p className="text-sm text-muted-foreground">Breakdown of your subscriber base</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hasCountry && (
            <div>
              <h4 className="text-sm font-semibold text-center mb-4">By Country</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={demographics.byCountry}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ country, percentage }) => `${country}: ${percentage}%`}
                    outerRadius={70}
                    dataKey="percentage"
                    nameKey="country"
                  >
                    {demographics.byCountry!.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
                {demographics.byCountry!.slice(0, 5).map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span>{item.country}</span>
                    </div>
                    <span className="font-semibold">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {hasDevice && (
            <div>
              <h4 className="text-sm font-semibold text-center mb-4">By Device</h4>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={demographics.byDevice} layout="vertical">
                  <defs>
                    <linearGradient id="colorDevice" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.9}/>
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.5}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} opacity={0.3} />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} />
                  <YAxis 
                    type="category" 
                    dataKey="device" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={11}
                    tickLine={false}
                    width={80}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value) => [`${value}%`, 'Percentage']}
                  />
                  <Bar dataKey="percentage" fill="url(#colorDevice)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {hasEmailClient && (
            <div>
              <h4 className="text-sm font-semibold text-center mb-4">By Email Client</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={demographics.byEmailClient}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="percentage"
                    nameKey="client"
                    paddingAngle={2}
                  >
                    {demographics.byEmailClient!.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
                {demographics.byEmailClient!.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span>{item.client}</span>
                    </div>
                    <span className="font-semibold">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {!hasCountry && !hasDevice && !hasEmailClient && (
          <p className="text-muted-foreground text-center py-8">No demographics data available</p>
        )}
      </CardContent>
    </Card>
  );
};
