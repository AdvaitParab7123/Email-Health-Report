import mongoose, { Schema, Document } from 'mongoose';

// TypeScript interfaces for the report structure
export interface IMetricChange {
  value: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface IMetrics {
  totalEmailsSent?: { value: number; change?: IMetricChange };
  deliveryRate?: { value: number; change?: IMetricChange };
  avgReadRate?: { value: number | string; change?: IMetricChange };
  avgDeleteRate?: { value: number | string; change?: IMetricChange };
  activeSubscribers?: { value: number; change?: IMetricChange };
  gmailInboxRate?: { value: number | string; change?: IMetricChange };
  totalCampaigns?: { value: number };
  totalVolume?: { value: string };
}

export interface ICampaign {
  date: string;
  subject: string;
  readRate?: string;
  deleteRate?: string;
  inboxRate?: number;
  spamRate?: number;
  volume?: number;
  country?: string;
  imageUrl?: string;
}

export interface IInboxTrend {
  date: string;
  inbox: number;
  spam: number;
}

export interface IReportSummary {
  averageInboxRate?: number;
  totalDays?: number;
  totalCampaigns?: number;
  totalVolume?: string;
}

export interface ICampaignType {
  type: string;
  count: number;
  avgOpenRate?: number;
  avgClickRate?: number;
  subjects?: string[];
}

export interface IDeliverability {
  gmail?: { inbox: number; spam: number; volume?: number };
  yahoo?: { inbox: number; spam: number; volume?: number };
  outlook?: { inbox: number; spam: number; volume?: number };
  hotmail?: { inbox: number; spam: number; volume?: number };
  aol?: { inbox: number; spam: number; volume?: number };
  overall?: { 
    inbox: number; 
    spam: number; 
    totalInbox?: number;
    totalSpam?: number;
    totalDays?: number;
  };
}

export interface ISubjectLine {
  subject: string;
  openRate: number;
  clickRate?: number;
  performance: 'excellent' | 'good' | 'average' | 'poor';
}

export interface ISendingPatterns {
  byDay?: { day: string; count: number }[];
  byHour?: { hour: number; count: number }[];
  bestDay?: string;
  bestHour?: number;
}

export interface IDemographics {
  byCountry?: { country: string; percentage: number }[];
  byDevice?: { device: string; percentage: number }[];
  byEmailClient?: { client: string; percentage: number }[];
}

export interface IAIInsights {
  summary?: string;
  strengths?: string[];
  weaknesses?: string[];
  recommendations?: string[];
  processedAt?: Date;
  // Error fields (when AI processing fails)
  error?: boolean;
  errorCode?: 'NO_API_KEY' | 'API_ERROR' | 'PARSE_ERROR';
  errorMessage?: string;
}

export interface IReport extends Document {
  reportId: string;
  clientId: string;
  brandName: string;
  reportPeriod: {
    start: Date;
    end: Date;
  };
  metrics?: IMetrics;
  campaigns?: ICampaign[];
  campaignTypes?: ICampaignType[];
  deliverability?: IDeliverability;
  subjectLines?: ISubjectLine[];
  sendingPatterns?: ISendingPatterns;
  demographics?: IDemographics;
  aiInsights?: IAIInsights;
  inboxTrend?: IInboxTrend[];
  esps?: string[];
  summary?: IReportSummary;
  rawData?: Record<string, unknown>;
  status: 'pending' | 'processing' | 'ready' | 'error';
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const MetricChangeSchema = new Schema({
  value: String,
  type: { type: String, enum: ['positive', 'negative', 'neutral'] }
}, { _id: false });

const MetricValueSchema = new Schema({
  value: Schema.Types.Mixed, // Can be Number or String
  change: MetricChangeSchema
}, { _id: false });

const ReportSchema = new Schema<IReport>({
  reportId: { type: String, required: true, unique: true, index: true },
  clientId: { type: String, required: true, index: true },
  brandName: { type: String, required: true },
  reportPeriod: {
    start: { type: Date, required: true },
    end: { type: Date, required: true }
  },
  metrics: {
    totalEmailsSent: MetricValueSchema,
    deliveryRate: MetricValueSchema,
    avgReadRate: MetricValueSchema,
    avgDeleteRate: MetricValueSchema,
    activeSubscribers: MetricValueSchema,
    gmailInboxRate: MetricValueSchema,
    totalCampaigns: { value: Number },
    totalVolume: { value: String }
  },
  campaigns: [{
    date: String,
    subject: String,
    readRate: String,
    deleteRate: String,
    inboxRate: Number,
    spamRate: Number,
    volume: Number,
    country: String,
    imageUrl: String
  }],
  campaignTypes: [{
    type: { type: String },
    count: Number,
    avgOpenRate: Number,
    avgClickRate: Number,
    subjects: [String]
  }],
  deliverability: {
    gmail: { inbox: Number, spam: Number, volume: Number },
    yahoo: { inbox: Number, spam: Number, volume: Number },
    outlook: { inbox: Number, spam: Number, volume: Number },
    hotmail: { inbox: Number, spam: Number, volume: Number },
    aol: { inbox: Number, spam: Number, volume: Number },
    overall: { inbox: Number, spam: Number, totalInbox: Number, totalSpam: Number, totalDays: Number }
  },
  subjectLines: [{
    subject: String,
    openRate: Number,
    clickRate: Number,
    performance: { type: String, enum: ['excellent', 'good', 'average', 'poor'] }
  }],
  sendingPatterns: {
    byDay: [{ day: String, count: Number }],
    byHour: [{ hour: Number, count: Number }],
    bestDay: String,
    bestHour: Number
  },
  demographics: {
    byCountry: [{ country: String, percentage: Number }],
    byDevice: [{ device: String, percentage: Number }],
    byEmailClient: [{ client: String, percentage: Number }]
  },
  aiInsights: {
    summary: String,
    strengths: [String],
    weaknesses: [String],
    recommendations: [String],
    processedAt: Date,
    // Error fields
    error: Boolean,
    errorCode: { type: String, enum: ['NO_API_KEY', 'API_ERROR', 'PARSE_ERROR'] },
    errorMessage: String
  },
  inboxTrend: [{
    date: String,
    inbox: Number,
    spam: Number
  }],
  esps: [String],
  summary: {
    averageInboxRate: Number,
    totalDays: Number,
    totalCampaigns: Number,
    totalVolume: String
  },
  rawData: Schema.Types.Mixed,
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'ready', 'error'], 
    default: 'pending' 
  },
  errorMessage: String
}, {
  timestamps: true
});

export const Report = mongoose.model<IReport>('Report', ReportSchema);
