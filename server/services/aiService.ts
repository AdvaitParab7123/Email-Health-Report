import { IReport, IAIInsights } from '../models/Report.js';

/**
 * Custom error class for AI processing failures
 * Defined here so it can be used in getOpenAIClient
 */
export class AIProcessingError extends Error {
  constructor(
    message: string,
    public readonly code: 'NO_API_KEY' | 'API_ERROR' | 'PARSE_ERROR',
    public readonly userMessage: string
  ) {
    super(message);
    this.name = 'AIProcessingError';
  }
}

// Lazy-loaded OpenAI client (created only when needed, after dotenv loads)
let openaiClient: any = null;

async function getOpenAIClient(): Promise<any> {
  if (!openaiClient) {
    if (!process.env.OPENAI_API_KEY) {
      throw new AIProcessingError(
        'OpenAI API key not configured',
        'NO_API_KEY',
        'AI analysis is currently unavailable. Please contact the admin team to configure the AI service.'
      );
    }
    // Dynamic import to avoid OpenAI SDK checking env vars at module load time
    const { default: OpenAI } = await import('openai');
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

/**
 * SYSTEM PROMPT for Email Health Report Analysis
 * Establishes GPT as an expert email deliverability analyst
 */
const SYSTEM_PROMPT = `You are an expert Email Deliverability Analyst working for Velocity, an email marketing intelligence platform. Your role is to analyze email campaign performance data and ISP placement metrics to provide actionable insights for marketing teams.

## Your Expertise Includes:
- Email deliverability optimization (inbox vs spam placement)
- ISP-specific behavior analysis (Gmail, Yahoo, Outlook/Hotmail, AOL)
- Campaign performance metrics (read rates, delete rates, spam rates)
- Email sender reputation management
- Industry benchmarks and best practices

## Analysis Guidelines:
1. **Be Specific**: Reference actual numbers from the data. Don't give generic advice.
2. **Prioritize by Impact**: Focus on the biggest issues first (e.g., 66% spam rate at Hotmail is critical).
3. **ISP Context**: Gmail is the most important ISP for B2C. Hotmail/Outlook issues often indicate authentication problems. Yahoo is sensitive to engagement metrics.
4. **Actionable Recommendations**: Every recommendation should be something the team can actually do.
5. **Tone**: Professional but accessible. Avoid jargon unless necessary.

## Industry Benchmarks:
- Good inbox rate: >90%
- Average inbox rate: 70-90%
- Poor inbox rate: <70%
- Good read rate: >20%
- Average read rate: 10-20%
- Low read rate: <10%
- Spam rate concern threshold: >5%
- Critical spam rate: >20%

## Response Format:
Respond ONLY with valid JSON in this exact structure:
{
  "summary": "2-3 sentence executive summary highlighting the most important finding and overall health",
  "overallHealthScore": "excellent|good|average|poor|critical",
  "strengths": [
    "Specific positive finding with data (e.g., 'Gmail inbox rate of 90% is excellent')"
  ],
  "weaknesses": [
    "Specific issue with data and impact (e.g., 'Hotmail shows 66% spam rate, affecting 14K+ emails')"
  ],
  "recommendations": [
    {
      "priority": "high|medium|low",
      "action": "Specific actionable step",
      "reason": "Brief explanation of why this matters",
      "expectedImpact": "What improvement to expect"
    }
  ],
  "ispAnalysis": {
    "gmail": { "status": "healthy|warning|critical", "note": "Brief ISP-specific insight" },
    "yahoo": { "status": "healthy|warning|critical", "note": "Brief ISP-specific insight" },
    "hotmail": { "status": "healthy|warning|critical", "note": "Brief ISP-specific insight" }
  },
  "keyMetrics": {
    "overallInboxRate": { "value": "X%", "trend": "up|down|stable", "assessment": "good|average|poor" },
    "engagementRate": { "value": "X%", "assessment": "good|average|poor" }
  }
}`;

/**
 * Build the USER PROMPT with actual report data
 */
function buildUserPrompt(report: Partial<IReport>): string {
  const sections: string[] = [];
  
  // Header
  sections.push('# Email Health Report Data for Analysis\n');
  sections.push(`**Domain/Brand:** ${report.brandName || 'Unknown'}`);
  
  if (report.reportPeriod) {
    const start = new Date(report.reportPeriod.start).toLocaleDateString();
    const end = new Date(report.reportPeriod.end).toLocaleDateString();
    sections.push(`**Report Period:** ${start} to ${end}`);
  }

  // Summary Stats
  if (report.summary) {
    sections.push('\n## Summary Statistics');
    if (typeof report.summary.averageInboxRate === 'number') {
      sections.push(`- **Average Inbox Rate:** ${report.summary.averageInboxRate.toFixed(1)}%`);
    }
    if (report.summary.totalDays) {
      sections.push(`- **Days Analyzed:** ${report.summary.totalDays}`);
    }
    if (report.summary.totalCampaigns) {
      sections.push(`- **Total Campaigns:** ${report.summary.totalCampaigns}`);
    }
    if (report.summary.totalVolume) {
      sections.push(`- **Total Email Volume:** ${report.summary.totalVolume}`);
    }
  }

  // Key Metrics
  if (report.metrics) {
    sections.push('\n## Key Performance Metrics');
    const m = report.metrics;
    if (m.totalEmailsSent?.value) {
      sections.push(`- **Total Emails Sent:** ${typeof m.totalEmailsSent.value === 'number' ? m.totalEmailsSent.value.toLocaleString() : m.totalEmailsSent.value}`);
    }
    if (m.deliveryRate?.value) {
      sections.push(`- **Inbox/Delivery Rate:** ${m.deliveryRate.value}%`);
    }
    if (m.avgReadRate?.value) {
      sections.push(`- **Average Read Rate:** ${m.avgReadRate.value}%`);
    }
    if (m.avgDeleteRate?.value) {
      sections.push(`- **Average Delete Rate:** ${m.avgDeleteRate.value}%`);
    }
    if (m.gmailInboxRate?.value) {
      sections.push(`- **Gmail Inbox Rate:** ${m.gmailInboxRate.value}%`);
    }
  }

  // ISP Deliverability Breakdown
  if (report.deliverability) {
    sections.push('\n## ISP Deliverability Breakdown');
    const d = report.deliverability;
    
    // Helper to safely format numbers
    const safeFixed = (val: unknown, decimals = 1): string => {
      if (typeof val === 'number' && !isNaN(val)) return val.toFixed(decimals);
      return 'N/A';
    };
    
    if (d.gmail && typeof d.gmail.inbox === 'number') {
      sections.push(`\n### Gmail (Most Critical)`);
      sections.push(`- Inbox Rate: ${safeFixed(d.gmail.inbox)}%`);
      sections.push(`- Spam Rate: ${safeFixed(d.gmail.spam)}%`);
      if (d.gmail.volume) sections.push(`- Volume: ${d.gmail.volume.toLocaleString()} emails`);
    }
    
    if (d.yahoo && typeof d.yahoo.inbox === 'number') {
      sections.push(`\n### Yahoo`);
      sections.push(`- Inbox Rate: ${safeFixed(d.yahoo.inbox)}%`);
      sections.push(`- Spam Rate: ${safeFixed(d.yahoo.spam)}%`);
      if (d.yahoo.volume) sections.push(`- Volume: ${d.yahoo.volume.toLocaleString()} emails`);
    }
    
    const outlook = d.hotmail || d.outlook;
    if (outlook && typeof outlook.inbox === 'number') {
      sections.push(`\n### Hotmail/Outlook`);
      sections.push(`- Inbox Rate: ${safeFixed(outlook.inbox)}%`);
      sections.push(`- Spam Rate: ${safeFixed(outlook.spam)}%`);
      if (outlook.volume) sections.push(`- Volume: ${outlook.volume.toLocaleString()} emails`);
    }
    
    if (d.aol && typeof d.aol.inbox === 'number') {
      sections.push(`\n### AOL`);
      sections.push(`- Inbox Rate: ${safeFixed(d.aol.inbox)}%`);
      sections.push(`- Spam Rate: ${safeFixed(d.aol.spam)}%`);
    }
    
    if (d.overall && typeof d.overall.inbox === 'number') {
      sections.push(`\n### Overall`);
      sections.push(`- Combined Inbox Rate: ${safeFixed(d.overall.inbox)}%`);
      sections.push(`- Combined Spam Rate: ${safeFixed(d.overall.spam)}%`);
      if (d.overall.totalInbox) sections.push(`- Total Inbox Count: ${d.overall.totalInbox.toLocaleString()}`);
      if (d.overall.totalSpam) sections.push(`- Total Spam Count: ${d.overall.totalSpam.toLocaleString()}`);
    }
  }

  // Campaign Performance
  if (report.campaigns && report.campaigns.length > 0) {
    sections.push('\n## Recent Campaign Performance');
    sections.push(`Analyzed ${report.campaigns.length} recent campaigns:\n`);
    
    // Calculate averages
    const avgInbox = report.campaigns.reduce((sum, c) => sum + (c.inboxRate || 0), 0) / report.campaigns.length;
    const avgSpam = report.campaigns.reduce((sum, c) => sum + (c.spamRate || 0), 0) / report.campaigns.length;
    const avgRead = report.campaigns.reduce((sum, c) => sum + (parseFloat(c.readRate || '0')), 0) / report.campaigns.length;
    
    sections.push(`- **Average Inbox Rate:** ${avgInbox.toFixed(1)}%`);
    sections.push(`- **Average Spam Rate:** ${avgSpam.toFixed(1)}%`);
    sections.push(`- **Average Read Rate:** ${avgRead.toFixed(1)}%`);
    
    // Top performing campaigns
    const topCampaigns = [...report.campaigns]
      .sort((a, b) => (b.inboxRate || 0) - (a.inboxRate || 0))
      .slice(0, 3);
    
    if (topCampaigns.length > 0) {
      sections.push('\n**Top Performing Campaigns:**');
      topCampaigns.forEach((c, i) => {
        sections.push(`${i + 1}. "${c.subject?.substring(0, 50)}..." - ${c.inboxRate}% inbox, ${c.readRate}% read`);
      });
    }
    
    // Worst performing campaigns
    const worstCampaigns = [...report.campaigns]
      .sort((a, b) => (a.inboxRate || 0) - (b.inboxRate || 0))
      .slice(0, 3);
    
    if (worstCampaigns.length > 0 && worstCampaigns[0].inboxRate !== topCampaigns[0].inboxRate) {
      sections.push('\n**Campaigns Needing Attention:**');
      worstCampaigns.forEach((c, i) => {
        sections.push(`${i + 1}. "${c.subject?.substring(0, 50)}..." - ${c.inboxRate}% inbox, ${c.spamRate}% spam`);
      });
    }
  }

  // Inbox Trend (if available)
  if (report.inboxTrend && report.inboxTrend.length > 0) {
    sections.push('\n## Inbox Rate Trend (Last 30 Days)');
    
    const recentTrend = report.inboxTrend.slice(-7);
    const avgRecentInbox = recentTrend.reduce((sum, t) => sum + t.inbox, 0) / recentTrend.length;
    
    const olderTrend = report.inboxTrend.slice(0, 7);
    const avgOlderInbox = olderTrend.length > 0 
      ? olderTrend.reduce((sum, t) => sum + t.inbox, 0) / olderTrend.length 
      : avgRecentInbox;
    
    const trendDirection = avgRecentInbox > avgOlderInbox ? 'improving' : avgRecentInbox < avgOlderInbox ? 'declining' : 'stable';
    
    sections.push(`- Recent 7-day average: ${avgRecentInbox.toFixed(1)}%`);
    sections.push(`- Trend: ${trendDirection}`);
  }

  // ESPs
  if (report.esps && report.esps.length > 0) {
    sections.push('\n## Email Service Providers Used');
    sections.push(`Using ${report.esps.length} ESP(s): ${report.esps.join(', ')}`);
  }

  // Analysis Request
  sections.push('\n---');
  sections.push('\n## Analysis Request');
  sections.push('Based on the above data, provide a comprehensive analysis including:');
  sections.push('1. Executive summary of email health');
  sections.push('2. Key strengths to maintain');
  sections.push('3. Critical weaknesses to address (especially ISP-specific issues)');
  sections.push('4. Prioritized, actionable recommendations');
  sections.push('5. ISP-specific insights for Gmail, Yahoo, and Hotmail/Outlook');

  return sections.join('\n');
}

/**
 * Process report data with AI to generate insights
 * Throws AIProcessingError if GPT API is not available or fails
 */
export async function processReportWithAI(report: Partial<IReport>): Promise<IAIInsights> {
  try {
    // Get the OpenAI client (will throw if API key is missing)
    const openai = await getOpenAIClient();
    
    const userPrompt = buildUserPrompt(report);
    
    console.log('[AI Service] Sending data to GPT for analysis...');
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Cost-effective model with good performance
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT
        },
        {
          role: 'user',
          content: userPrompt
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7, // Balanced creativity and consistency
      max_tokens: 2000  // Enough for comprehensive analysis
    });

    const responseContent = completion.choices[0]?.message?.content;
    if (!responseContent) {
      throw new AIProcessingError(
        'Empty response from OpenAI',
        'API_ERROR',
        'AI analysis failed to generate insights. Please contact the admin team for assistance.'
      );
    }

    console.log('[AI Service] Received GPT response, parsing...');
    
    let aiResponse;
    try {
      aiResponse = JSON.parse(responseContent);
    } catch (parseError) {
      throw new AIProcessingError(
        'Failed to parse OpenAI response',
        'PARSE_ERROR',
        'AI analysis encountered an error processing the response. Please contact the admin team.'
      );
    }
    
    // Transform AI response to our IAIInsights format
    const insights: IAIInsights = {
      summary: aiResponse.summary,
      strengths: aiResponse.strengths || [],
      weaknesses: aiResponse.weaknesses || [],
      recommendations: Array.isArray(aiResponse.recommendations) 
        ? aiResponse.recommendations.map((r: { action?: string; priority?: string; reason?: string }) => 
            typeof r === 'string' ? r : `[${r.priority?.toUpperCase() || 'MEDIUM'}] ${r.action}${r.reason ? ` - ${r.reason}` : ''}`
          )
        : [],
      processedAt: new Date()
    };

    // Add extended insights to rawData for frontend to use
    if (aiResponse.overallHealthScore || aiResponse.ispAnalysis || aiResponse.keyMetrics) {
      (insights as Record<string, unknown>).extended = {
        healthScore: aiResponse.overallHealthScore,
        ispAnalysis: aiResponse.ispAnalysis,
        keyMetrics: aiResponse.keyMetrics
      };
    }
    
    console.log('[AI Service] Analysis complete!');
    return insights;
    
  } catch (error) {
    // Re-throw if already an AIProcessingError
    if (error instanceof AIProcessingError) {
      throw error;
    }
    
    // Handle OpenAI-specific errors
    console.error('[AI Service] Error processing with AI:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    throw new AIProcessingError(
      `OpenAI API error: ${errorMessage}`,
      'API_ERROR',
      'AI analysis service encountered an error. Please contact the admin team for assistance.'
    );
  }
}
