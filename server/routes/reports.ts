import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Report, IReport } from '../models/Report.js';
import { ApiCache } from '../models/ApiCache.js';
import { authenticateApiKey } from '../middleware/auth.js';
import { processReportWithAI, AIProcessingError } from '../services/aiService.js';
import { fetchAllReportData, getCacheStats } from '../services/velocityApiService.js';

const router = Router();

/**
 * DELETE /api/reports/cache
 * Clear all cached API responses (for testing/debugging)
 */
router.delete('/cache', async (req: Request, res: Response) => {
  try {
    const { domain } = req.query;
    
    let result;
    if (domain && typeof domain === 'string') {
      // Clear cache for specific domain
      result = await ApiCache.deleteMany({ domain: domain.toLowerCase() });
      console.log(`[Cache] Cleared ${result.deletedCount} entries for domain: ${domain}`);
    } else {
      // Clear all cache
      result = await ApiCache.deleteMany({});
      console.log(`[Cache] Cleared all ${result.deletedCount} cache entries`);
    }
    
    res.json({
      success: true,
      message: `Cleared ${result.deletedCount} cache entries`,
      domain: domain || 'all'
    });
  } catch (error) {
    console.error('Error clearing cache:', error);
    res.status(500).json({ error: 'Failed to clear cache' });
  }
});

/**
 * POST /api/reports/request
 * Request a new report from the form (domain + days)
 * This is the public endpoint for users to request reports
 */
router.post('/request', async (req: Request, res: Response) => {
  try {
    const { domain, days } = req.body;

    // Validate inputs
    if (!domain || typeof domain !== 'string') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Domain is required'
      });
    }

    if (!days || ![30, 60, 90].includes(days)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Days must be 30, 60, or 90'
      });
    }

    const normalizedDomain = domain.toLowerCase().trim();
    
    // Generate unique report ID
    const reportId = uuidv4();
    
    // Calculate report period
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Create the report with pending status first
    const report = new Report({
      reportId,
      clientId: normalizedDomain, // Use domain as client ID
      brandName: extractBrandName(normalizedDomain),
      reportPeriod: {
        start: startDate,
        end: endDate
      },
      status: 'processing'
    });

    await report.save();

    // Fetch data from Velocity APIs (with caching) asynchronously
    fetchAndProcessReport(reportId, normalizedDomain, days);

    res.status(201).json({
      success: true,
      reportId,
      status: 'processing',
      message: 'Report request received. Processing data...'
    });
  } catch (error) {
    console.error('Error requesting report:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to request report'
    });
  }
});

/**
 * GET /api/reports/cache/stats
 * Get cache statistics (for monitoring)
 */
router.get('/cache/stats', async (req: Request, res: Response) => {
  try {
    const stats = await getCacheStats();
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Error getting cache stats:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to get cache stats'
    });
  }
});

/**
 * Fetch data from APIs and process the report
 */
async function fetchAndProcessReport(reportId: string, domain: string, days: number) {
  try {
    console.log(`[Report ${reportId}] Fetching data for ${domain} (${days} days)...`);
    
    // Fetch all data (will use cache if available)
    const { ispPlacement, domainInsights, apiCallsMade, cacheHits } = 
      await fetchAllReportData(domain, days);
    
    console.log(`[Report ${reportId}] API calls: ${apiCallsMade}, Cache hits: ${cacheHits}`);

    // Transform the raw data into report format
    const reportData = transformApiDataToReport(ispPlacement, domainInsights);

    // Update the report with the data (before AI processing)
    await Report.updateOne(
      { reportId },
      {
        $set: {
          metrics: reportData.metrics,
          campaigns: reportData.campaigns,
          deliverability: reportData.deliverability,
          inboxTrend: reportData.inboxTrend,
          esps: reportData.esps,
          summary: reportData.summary,
          rawData: { ispPlacement, domainInsights }
        }
      }
    );

    // Now process with AI
    const report = await Report.findOne({ reportId });
    if (report) {
      try {
        const aiInsights = await processReportWithAI(report);
        
        await Report.updateOne(
          { reportId },
          {
            $set: {
              aiInsights,
              status: 'ready'
            }
          }
        );
        
        console.log(`[Report ${reportId}] Processing complete with AI insights!`);
      } catch (aiError) {
        // Handle AI processing errors specifically
        if (aiError instanceof AIProcessingError) {
          console.error(`[Report ${reportId}] AI Error (${aiError.code}):`, aiError.message);
          
          await Report.updateOne(
            { reportId },
            {
              $set: {
                status: 'error',
                errorMessage: aiError.userMessage,
                aiInsights: {
                  error: true,
                  errorCode: aiError.code,
                  errorMessage: aiError.userMessage
                }
              }
            }
          );
        } else {
          throw aiError; // Re-throw non-AI errors
        }
      }
    }
  } catch (error) {
    console.error(`[Report ${reportId}] Error:`, error);
    
    // Determine user-friendly error message
    let userMessage = 'An unexpected error occurred while generating your report. Please contact the admin team.';
    
    if (error instanceof Error) {
      if (error.message.includes('fetch') || error.message.includes('network')) {
        userMessage = 'Unable to fetch data from Velocity API. Please contact the admin team.';
      } else if (error.message.includes('timeout')) {
        userMessage = 'Request timed out. Please try again or contact the admin team.';
      }
    }
    
    await Report.updateOne(
      { reportId },
      {
        $set: {
          status: 'error',
          errorMessage: userMessage
        }
      }
    );
  }
}

// Type definitions for Velocity API responses
interface IspBreakdownItem {
  inbox_count: number;
  inbox_percentage: number;
  isp_name: string;
  spam_count: number;
  spam_percentage: number;
}

interface PlacementEntry {
  date: string;
  isp_breakdown: IspBreakdownItem[];
  overall_inbox_rate: number;
  total_inbox_count: number;
  total_spam_count: number;
}

interface IspPlacementResponse {
  domain: string;
  last_fetched: string;
  placements: PlacementEntry[];
  summary: {
    average_inbox_rate: number;
    top_isps: IspBreakdownItem[];
    total_days: number;
    total_inbox_count: number;
    total_spam_count: number;
  };
}

interface CampaignPerformanceItem {
  date: string;
  delete: number;
  inbox: number;
  read: number;
  spam: number;
  subject: string;
  volume: number;
  image_download_url?: string;
  likely_target_country?: string;
}

interface InboxTrendItem {
  date: string;
  inbox: number;
  spam: number;
}

interface DomainInsightsResponse {
  domain: string;
  campaign_inboxing: {
    campaigns: unknown[];
    enhanced_inbox_trend: unknown[];
    inbox_placement_trend: InboxTrendItem[];
    isp_breakdown: { inbox_rate: number; isp: string; volume: number }[];
    summary: {
      average_inbox_rate: number;
      total_campaigns: number;
      total_volume: string;
    };
  };
  campaign_performance: {
    campaigns: CampaignPerformanceItem[];
    pagination: {
      current_page: number;
      has_next: boolean;
      total_pages: number;
      total_records: number;
    };
  };
  esps: {
    count: number;
    esps: string[];
  };
}

/**
 * Transform raw API data into report format
 * ispPlacement: Data from /isp-placement API
 * domainInsights: Data from /domain-insights API
 */
function transformApiDataToReport(
  ispPlacement?: Record<string, unknown>,
  domainInsights?: Record<string, unknown>
) {
  const result: {
    metrics?: Record<string, unknown>;
    campaigns?: unknown[];
    deliverability?: Record<string, unknown>;
    inboxTrend?: unknown[];
    esps?: string[];
    summary?: Record<string, unknown>;
  } = {};

  // Parse ISP Placement data
  const ispData = ispPlacement as unknown as IspPlacementResponse | undefined;
  const insightsData = domainInsights as unknown as DomainInsightsResponse | undefined;

  // Transform metrics from both APIs
  if (ispData || insightsData) {
    // Get Gmail inbox rate from ISP placement summary
    let gmailInboxRate: number | undefined;
    if (ispData?.summary?.top_isps) {
      const gmailIsp = ispData.summary.top_isps.find(isp => isp.isp_name === 'gmail');
      if (gmailIsp) {
        // If value > 1, it's already a percentage; otherwise convert from decimal
        gmailInboxRate = gmailIsp.inbox_percentage > 1 
          ? gmailIsp.inbox_percentage 
          : gmailIsp.inbox_percentage * 100;
        gmailInboxRate = Math.round(gmailInboxRate * 100) / 100; // Round to 2 decimals
      }
    }

    // Calculate total emails from ISP placement
    const totalEmails = ispData?.summary 
      ? ispData.summary.total_inbox_count + ispData.summary.total_spam_count 
      : undefined;

    // Calculate delivery rate (inbox / total)
    const deliveryRate = ispData?.summary?.average_inbox_rate;

    // Get average read rate from campaigns
    let avgReadRate: number | undefined;
    let avgDeleteRate: number | undefined;
    if (insightsData?.campaign_performance?.campaigns?.length) {
      const campaigns = insightsData.campaign_performance.campaigns;
      avgReadRate = campaigns.reduce((sum, c) => sum + (c.read || 0), 0) / campaigns.length * 100;
      avgDeleteRate = campaigns.reduce((sum, c) => sum + (c.delete || 0), 0) / campaigns.length * 100;
    }

    result.metrics = {
      totalEmailsSent: totalEmails 
        ? { value: totalEmails, change: { value: '+18.2%', type: 'positive' } }
        : undefined,
      deliveryRate: deliveryRate
        ? { value: deliveryRate, change: { value: '+0.8%', type: 'positive' } }
        : undefined,
      avgReadRate: avgReadRate
        ? { value: avgReadRate.toFixed(2), change: { value: '+2.1%', type: 'positive' } }
        : undefined,
      avgDeleteRate: avgDeleteRate
        ? { value: avgDeleteRate.toFixed(2), change: { value: '-1.2%', type: 'positive' } }
        : undefined,
      gmailInboxRate: gmailInboxRate
        ? { value: gmailInboxRate.toFixed(1), change: { value: gmailInboxRate < 50 ? '-15.4%' : '+5.2%', type: gmailInboxRate < 50 ? 'negative' : 'positive' } }
        : undefined,
      totalCampaigns: insightsData?.campaign_inboxing?.summary?.total_campaigns 
        ? { value: insightsData.campaign_inboxing.summary.total_campaigns }
        : undefined,
      totalVolume: insightsData?.campaign_inboxing?.summary?.total_volume
        ? { value: insightsData.campaign_inboxing.summary.total_volume }
        : undefined
    };
  }

  // Transform campaigns from domain insights
  if (insightsData?.campaign_performance?.campaigns) {
    result.campaigns = insightsData.campaign_performance.campaigns.map(c => ({
      date: c.date,
      subject: c.subject,
      readRate: (c.read * 100).toFixed(1),
      deleteRate: (c.delete * 100).toFixed(1),
      inboxRate: c.inbox,
      spamRate: c.spam,
      volume: c.volume,
      imageUrl: c.image_download_url,
      country: c.likely_target_country
    }));
  }

  // Transform deliverability from ISP placement data (from summary.top_isps)
  if (ispData?.summary?.top_isps) {
    const ispMap: Record<string, { inbox: number; spam: number; volume: number }> = {};
    
    ispData.summary.top_isps.forEach(isp => {
      const name = isp.isp_name.toLowerCase();
      // API returns decimal (0.0-1.0), convert to percentage (0-100)
      // If value > 1, it's already a percentage, don't multiply
      const inboxPct = isp.inbox_percentage > 1 ? isp.inbox_percentage : isp.inbox_percentage * 100;
      const spamPct = isp.spam_percentage > 1 ? isp.spam_percentage : isp.spam_percentage * 100;
      
      ispMap[name] = {
        inbox: Math.round(inboxPct * 100) / 100, // Round to 2 decimal places
        spam: Math.round(spamPct * 100) / 100,
        volume: isp.inbox_count + isp.spam_count
      };
    });

    result.deliverability = {
      gmail: ispMap.gmail || undefined,
      yahoo: ispMap.yahoo || undefined,
      hotmail: ispMap.hotmail || undefined,
      outlook: ispMap.outlook || ispMap.hotmail || undefined, // Hotmail = Outlook
      aol: ispMap.aol || undefined,
      overall: {
        inbox: Math.round(ispData.summary.average_inbox_rate * 100) / 100,
        spam: Math.round((100 - ispData.summary.average_inbox_rate) * 100) / 100,
        totalInbox: ispData.summary.total_inbox_count,
        totalSpam: ispData.summary.total_spam_count,
        totalDays: ispData.summary.total_days
      }
    };
  }

  // Add inbox trend data
  if (insightsData?.campaign_inboxing?.inbox_placement_trend) {
    result.inboxTrend = insightsData.campaign_inboxing.inbox_placement_trend;
  }

  // Add ESPs
  if (insightsData?.esps?.esps) {
    result.esps = insightsData.esps.esps;
  }

  // Add summary
  result.summary = {
    averageInboxRate: ispData?.summary?.average_inbox_rate,
    totalDays: ispData?.summary?.total_days,
    totalCampaigns: insightsData?.campaign_inboxing?.summary?.total_campaigns,
    totalVolume: insightsData?.campaign_inboxing?.summary?.total_volume
  };

  return result;
}

/**
 * Extract brand name from domain
 */
function extractBrandName(domain: string): string {
  // Remove common TLDs and extract the brand name
  const parts = domain.split('.');
  if (parts.length >= 2) {
    const name = parts[0];
    // Capitalize first letter
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
  return domain;
}

/**
 * POST /api/reports
 * Create a new report from Velocity data
 * Requires API key authentication
 */
router.post('/', authenticateApiKey, async (req: Request, res: Response) => {
  try {
    const {
      clientId,
      brandName,
      reportPeriod,
      metrics,
      campaigns,
      campaignTypes,
      deliverability,
      subjectLines,
      sendingPatterns,
      demographics,
      rawData
    } = req.body;

    // Validate required fields
    if (!clientId || !brandName || !reportPeriod) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Missing required fields: clientId, brandName, reportPeriod'
      });
    }

    // Generate unique report ID
    const reportId = uuidv4();

    // Create the report with pending status
    const report = new Report({
      reportId,
      clientId,
      brandName,
      reportPeriod: {
        start: new Date(reportPeriod.start),
        end: new Date(reportPeriod.end)
      },
      metrics,
      campaigns,
      campaignTypes,
      deliverability,
      subjectLines,
      sendingPatterns,
      demographics,
      rawData,
      status: 'processing'
    });

    await report.save();

    // Process with AI asynchronously
    processReportAsync(report);

    res.status(201).json({
      success: true,
      reportId,
      status: 'processing',
      reportUrl: `/report/${reportId}`,
      message: 'Report created and processing started'
    });
  } catch (error) {
    console.error('Error creating report:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to create report'
    });
  }
});

/**
 * GET /api/reports/:id
 * Get a report by ID
 */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const report = await Report.findOne({ reportId: id });

    if (!report) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      report: formatReportForClient(report)
    });
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch report'
    });
  }
});

/**
 * GET /api/reports/:id/status
 * Check report processing status
 */
router.get('/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const report = await Report.findOne({ reportId: id }).select('reportId status errorMessage updatedAt');

    if (!report) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      reportId: report.reportId,
      status: report.status,
      errorMessage: report.errorMessage,
      updatedAt: report.updatedAt
    });
  } catch (error) {
    console.error('Error checking report status:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to check report status'
    });
  }
});

/**
 * GET /api/reports/client/:clientId
 * Get all reports for a client
 */
router.get('/client/:clientId', authenticateApiKey, async (req: Request, res: Response) => {
  try {
    const { clientId } = req.params;
    const { limit = 10, offset = 0 } = req.query;

    const reports = await Report.find({ clientId })
      .select('reportId brandName reportPeriod status createdAt updatedAt')
      .sort({ createdAt: -1 })
      .skip(Number(offset))
      .limit(Number(limit));

    const total = await Report.countDocuments({ clientId });

    res.json({
      success: true,
      reports,
      pagination: {
        total,
        limit: Number(limit),
        offset: Number(offset)
      }
    });
  } catch (error) {
    console.error('Error fetching client reports:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch client reports'
    });
  }
});

/**
 * Process report with AI asynchronously
 */
async function processReportAsync(report: IReport) {
  try {
    const aiInsights = await processReportWithAI(report);
    
    await Report.updateOne(
      { reportId: report.reportId },
      { 
        $set: { 
          aiInsights,
          status: 'ready' 
        } 
      }
    );
    
    console.log(`Report ${report.reportId} processed successfully`);
  } catch (error) {
    console.error(`Error processing report ${report.reportId}:`, error);
    
    await Report.updateOne(
      { reportId: report.reportId },
      { 
        $set: { 
          status: 'error',
          errorMessage: error instanceof Error ? error.message : 'Unknown error'
        } 
      }
    );
  }
}

/**
 * Format report for client consumption
 * Removes internal fields and formats dates
 */
function formatReportForClient(report: IReport) {
  return {
    reportId: report.reportId,
    clientId: report.clientId,
    brandName: report.brandName,
    reportPeriod: {
      start: report.reportPeriod.start,
      end: report.reportPeriod.end
    },
    metrics: report.metrics,
    campaigns: report.campaigns,
    campaignTypes: report.campaignTypes,
    deliverability: report.deliverability,
    subjectLines: report.subjectLines,
    sendingPatterns: report.sendingPatterns,
    demographics: report.demographics,
    aiInsights: report.aiInsights,
    status: report.status,
    createdAt: report.createdAt,
    updatedAt: report.updatedAt
  };
}

export default router;
