import { useEffect, useRef } from "react";

const brands = [
  { name: "Swiggy", logo: "🍴" },
  { name: "Myntra", logo: "👗" },
  { name: "Dream11", logo: "🏏" },
  { name: "PhonePe", logo: "💳" },
  { name: "HDFC Bank", logo: "🏦" },
  { name: "Flipkart", logo: "🛒" },
  { name: "Zerodha", logo: "📈" },
  { name: "PolicyBazaar", logo: "🛡️" },
  { name: "OYO", logo: "🏨" },
  { name: "Lenskart", logo: "👓" },
];

export const TrustLogos = () => {
  return (
    <div className="relative bg-gradient-to-b from-muted/30 to-transparent py-12 overflow-hidden">
      <div className="text-center mb-8">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Trusted by leading brands worldwide
        </p>
      </div>
      
      {/* Marquee Container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        {/* Scrolling logos */}
        <div className="flex animate-marquee">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 flex items-center gap-3 px-6 py-3 bg-card/50 border border-border/30 rounded-xl backdrop-blur-sm hover:bg-card/80 transition-colors"
            >
              <span className="text-2xl">{brand.logo}</span>
              <span className="text-sm font-semibold text-muted-foreground whitespace-nowrap">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-4xl mx-auto mt-12 px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <p className="text-3xl font-bold text-primary">6,500+</p>
            <p className="text-xs text-muted-foreground">Global Brands</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold text-primary">500B+</p>
            <p className="text-xs text-muted-foreground">Emails Sent/Year</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold text-primary">99.6%</p>
            <p className="text-xs text-muted-foreground">Delivery Rate</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold text-primary">35%</p>
            <p className="text-xs text-muted-foreground">Avg. Revenue Lift</p>
          </div>
        </div>
      </div>
    </div>
  );
};
