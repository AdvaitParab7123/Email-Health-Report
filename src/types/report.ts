// Report data types matching the backend schema

export interface MetricChange {
  value: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface MetricValue {
  value: number;
  change?: MetricChange;
}

export interface ReportMetrics {
  totalEmailsSent?: MetricValue;
  deliveryRate?: MetricValue;
  avgReadRate?: MetricValue;
  avgDeleteRate?: MetricValue;
  activeSubscribers?: MetricValue;
  gmailInboxRate?: MetricValue;
}

export interface Campaign {
  date: string;
  subject: string;
  googleInbox?: number;
  googleSpam?: number;
  yahooInbox?: number;
  yahooSpam?: number;
  outlookInbox?: number;
  outlookSpam?: number;
  readRate?: number;
  deleteRate?: number;
  volume?: number;
  country?: string;
}

export interface CampaignType {
  type: string;
  count: number;
  avgOpenRate?: number;
  avgClickRate?: number;
  subjects?: string[];
}

export interface Deliverability {
  gmail?: { inbox: number; spam: number };
  yahoo?: { inbox: number; spam: number };
  outlook?: { inbox: number; spam: number };
}

export interface SubjectLine {
  subject: string;
  openRate: number;
  clickRate?: number;
  performance: 'excellent' | 'good' | 'average' | 'poor';
}

export interface SendingPatterns {
  byDay?: { day: string; count: number }[];
  byHour?: { hour: number; count: number }[];
  bestDay?: string;
  bestHour?: number;
}

export interface Demographics {
  byCountry?: { country: string; percentage: number }[];
  byDevice?: { device: string; percentage: number }[];
  byEmailClient?: { client: string; percentage: number }[];
}

export interface AIInsights {
  summary?: string;
  strengths?: string[];
  weaknesses?: string[];
  recommendations?: string[];
  processedAt?: string;
}

export interface ReportData {
  reportId: string;
  clientId: string;
  brandName: string;
  reportPeriod: {
    start: string;
    end: string;
  };
  metrics?: ReportMetrics;
  campaigns?: Campaign[];
  campaignTypes?: CampaignType[];
  deliverability?: Deliverability;
  subjectLines?: SubjectLine[];
  sendingPatterns?: SendingPatterns;
  demographics?: Demographics;
  aiInsights?: AIInsights;
  status: 'pending' | 'processing' | 'ready' | 'error';
  createdAt: string;
  updatedAt: string;
}

export interface ReportResponse {
  success: boolean;
  report: ReportData;
}

export interface ReportStatusResponse {
  success: boolean;
  reportId: string;
  status: string;
  errorMessage?: string;
  updatedAt: string;
}
