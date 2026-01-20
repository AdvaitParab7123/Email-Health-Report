import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const ageData = [
  { range: "18-24", subscribers: 42500, engagement: 72 },
  { range: "25-34", subscribers: 98200, engagement: 78 },
  { range: "35-44", subscribers: 85600, engagement: 68 },
  { range: "45-54", subscribers: 42900, engagement: 58 },
  { range: "55+", subscribers: 16200, engagement: 52 },
];

const locationData = [
  { country: "Indonesia", percentage: 48 },
  { country: "Malaysia", percentage: 22 },
  { country: "Singapore", percentage: 15 },
  { country: "Thailand", percentage: 8 },
  { country: "Vietnam", percentage: 7 },
];

export const DemographicsChart = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Audience by Age Group</CardTitle>
          <p className="text-sm text-muted-foreground">Subscriber distribution and engagement rate</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="range" stroke="hsl(var(--foreground))" />
              <YAxis yAxisId="left" stroke="hsl(var(--foreground))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem"
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="subscribers" fill="hsl(var(--primary))" name="Subscribers" />
              <Bar yAxisId="right" dataKey="engagement" fill="hsl(var(--secondary))" name="Engagement %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Geographic Distribution</CardTitle>
          <p className="text-sm text-muted-foreground">Subscriber locations across Southeast Asia</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {locationData.map((location, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground/40 blur-[2px]">{location.country}</span>
                  <span className="text-muted-foreground">{location.percentage}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                    style={{ width: `${location.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm">
              <span className="font-semibold text-foreground">Total Subscribers:</span>{" "}
              <span className="text-lg font-bold text-primary">285,400</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
