import { Calendar } from "lucide-react";
import netcoreLogo from "@/assets/netcore-logo.png";

interface ReportHeaderProps {
  brandName: string;
  reportPeriod: string;
}

export const ReportHeader = ({ brandName, reportPeriod }: ReportHeaderProps) => {
  return (
    <div className="relative bg-gradient-to-br from-card via-card to-muted px-10 py-14 rounded-3xl mb-10 overflow-hidden animate-fade-in border border-primary/20 shadow-[0_0_50px_rgba(255,107,53,0.15)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,107,53,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,174,239,0.08),transparent_50%)]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="relative flex items-center justify-between">
        <div className="animate-scale-in">
          <div className="text-xs font-semibold text-primary mb-3 tracking-widest uppercase">Email Health Report</div>
          <h1 className="text-6xl font-bold mb-3 tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">{brandName}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{reportPeriod}</span>
          </div>
        </div>
        <div className="text-right animate-scale-in" style={{ animationDelay: "100ms" }}>
          <img src={netcoreLogo} alt="Netcore" className="h-10 mb-2 ml-auto" />
          <div className="text-sm text-muted-foreground font-medium">Email Intelligence Platform</div>
        </div>
      </div>
    </div>
  );
};
