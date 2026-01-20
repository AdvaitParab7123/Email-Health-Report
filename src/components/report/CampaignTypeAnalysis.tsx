import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, ShoppingBag, FileText, Gift, TrendingUp, Users } from "lucide-react";

const campaignTypes = [
  {
    type: "Flash Sales",
    icon: ShoppingBag,
    count: 15,
    performance: {
      sent: 42000,
      openRate: 12.8,
      clickRate: 6.5,
      conversionRate: 3.8,
      revenue: "$280K"
    },
    topSubjects: [
      { text: "12.12 Super Sale segera dimulai 📆", openRate: 3.7 },
      { text: "🚨 BLACK FRIDAY is calling!", openRate: 8.0 }
    ],
    trend: "up",
    color: "text-warning"
  },
  {
    type: "Promotional",
    icon: Mail,
    count: 22,
    performance: {
      sent: 58200,
      openRate: 10.2,
      clickRate: 5.8,
      conversionRate: 2.9,
      revenue: "$340K"
    },
    topSubjects: [
      { text: "Itching for a vacation? Try these offers!💥", openRate: 10.41 },
      { text: "🎉 Payday Power-Up: Score Up to 15% OFF Now!", openRate: 6.44 }
    ],
    trend: "up",
    color: "text-success"
  },
  {
    type: "Reminder",
    icon: FileText,
    count: 8,
    performance: {
      sent: 24500,
      openRate: 8.5,
      clickRate: 4.2,
      conversionRate: 2.1,
      revenue: "$120K"
    },
    topSubjects: [
      { text: "Ends Tomorrow – Grab AirAsia's Special Fares Now! ✈️⌛", openRate: 6.06 },
      { text: "Lagi pengen healing? Promo hotel dan tiket pesawat siap nemenin 🛏️✈️", openRate: 9.4 }
    ],
    trend: "neutral",
    color: "text-info"
  },
  {
    type: "Engagement",
    icon: Users,
    count: 5,
    performance: {
      sent: 18400,
      openRate: 14.3,
      clickRate: 5.1,
      conversionRate: 1.8,
      revenue: "$85K"
    },
    topSubjects: [
      { text: "[Riset Your Brand] Bantu kami mengenal Anda lebih dekat ✨", openRate: 14.29 },
      { text: "Saatnya jadi Top Spender di Gebyar Your Brand 🏆", openRate: 14.49 }
    ],
    trend: "up",
    color: "text-secondary"
  }
];

export const CampaignTypeAnalysis = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campaignTypes.map((campaign, index) => {
          const Icon = campaign.icon;
          return (
            <Card 
              key={index}
              className="border-border/50 bg-card/50 backdrop-blur shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full blur-2xl" />
              
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 ${campaign.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{campaign.type}</CardTitle>
                      <p className="text-sm text-muted-foreground">{campaign.count} campaigns sent</p>
                    </div>
                  </div>
                  <Badge 
                    variant={campaign.trend === "up" ? "default" : campaign.trend === "down" ? "destructive" : "secondary"}
                    className="font-semibold"
                  >
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {campaign.trend === "up" ? "Growing" : campaign.trend === "down" ? "Declining" : "Stable"}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <p className="text-xs text-muted-foreground mb-1">Open Rate</p>
                    <p className="text-2xl font-bold text-foreground">{campaign.performance.openRate}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <p className="text-xs text-muted-foreground mb-1">Click Rate</p>
                    <p className="text-2xl font-bold text-foreground">{campaign.performance.clickRate}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <p className="text-xs text-muted-foreground mb-1">Conversion</p>
                    <p className="text-2xl font-bold text-foreground">{campaign.performance.conversionRate}%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-gradient-to-br from-success/10 to-success/5 hover:from-success/15 hover:to-success/10 transition-colors">
                    <p className="text-xs text-muted-foreground mb-1">Revenue</p>
                    <p className="text-2xl font-bold text-success">{campaign.performance.revenue}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm font-semibold mb-3 text-foreground">Top Performing Subjects:</p>
                  <div className="space-y-2">
                    {campaign.topSubjects.map((subject, idx) => (
                      <div 
                        key={idx}
                        className="p-3 rounded-lg bg-card border border-border/30 hover:border-primary/30 hover:bg-muted/30 transition-all group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs text-foreground/40 flex-1 blur-[2px] select-none">
                            {subject.text}
                          </p>
                          <Badge variant="outline" className="text-xs whitespace-nowrap">
                            {subject.openRate}% open
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-border/30">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Total Sent</span>
                    <span className="font-semibold text-foreground">{campaign.performance.sent.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <Gift className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-lg mb-2">Campaign Type Insights</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• <span className="font-medium text-foreground">Engagement campaigns</span> show highest read rates (14.3%) - loyalty is strong</p>
                <p>• <span className="font-medium text-foreground">Gmail deliverability</span> is critical issue - 75% landing in Promotions/Spam</p>
                <p>• <span className="font-medium text-foreground">Yahoo & Outlook performance</span> is excellent (99%+ inbox placement)</p>
                <p>• <span className="font-medium text-foreground">Emoji usage</span> in subjects correlates with higher engagement across all campaign types</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
