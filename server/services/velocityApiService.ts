import { ApiCache, generateCacheKey } from '../models/ApiCache.js';

/**
 * Velocity API Service
 * Handles calling Velocity APIs with caching to minimize costs
 */

// Cache duration in hours (how long before we consider data stale)
const CACHE_DURATION_HOURS = 24;

// API Configuration - Velocity API endpoints
const VELOCITY_API_BASE = process.env.VELOCITY_API_BASE || 'https://velocity.netcorecloud.com';

export interface VelocityApiConfig {
  name: string;
  endpoint: string;  // Endpoint template with {domain} and {days} placeholders
}

// Define the APIs we'll be calling (2 endpoints from Velocity)
export const VELOCITY_APIS: VelocityApiConfig[] = [
  {
    name: 'isp-placement',
    endpoint: '/proxy/api/v1/proxy/isp-placement?domain={domain}&days={days}'
  },
  {
    name: 'domain-insights',
    endpoint: '/proxy/api/v1/proxy/domain-insights?domain={domain}&days={days}'
  }
];

/**
 * Fetch data from a Velocity API with caching
 * Returns cached data if available, otherwise calls the API and caches the response
 */
export async function fetchWithCache(
  apiName: string,
  domain: string,
  days: number
): Promise<{ data: Record<string, unknown>; fromCache: boolean }> {
  const cacheKey = generateCacheKey(apiName, domain, days);
  
  // Check cache first
  const cached = await ApiCache.findOne({ 
    cacheKey,
    expiresAt: { $gt: new Date() }  // Only valid if not expired
  });
  
  if (cached) {
    // Update hit count and last accessed
    await ApiCache.updateOne(
      { _id: cached._id },
      { 
        $inc: { hitCount: 1 },
        $set: { lastAccessedAt: new Date() }
      }
    );
    
    console.log(`[Cache HIT] ${apiName} for ${domain} (${days} days)`);
    return { data: cached.responseData, fromCache: true };
  }
  
  console.log(`[Cache MISS] ${apiName} for ${domain} (${days} days) - Calling API...`);
  
  // Find the API config
  const apiConfig = VELOCITY_APIS.find(api => api.name === apiName);
  if (!apiConfig) {
    throw new Error(`Unknown API: ${apiName}`);
  }
  
  // Build the URL
  const url = buildApiUrl(apiConfig.endpoint, domain, days);
  
  // Call the API
  const responseData = await callVelocityApi(url);
  
  // Store in cache
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + CACHE_DURATION_HOURS);
  
  await ApiCache.findOneAndUpdate(
    { cacheKey },
    {
      cacheKey,
      apiName,
      domain: domain.toLowerCase(),
      days,
      responseData,
      requestUrl: url,
      fetchedAt: new Date(),
      expiresAt,
      hitCount: 0,
      lastAccessedAt: new Date()
    },
    { upsert: true, new: true }
  );
  
  console.log(`[Cache STORED] ${apiName} for ${domain} (${days} days)`);
  return { data: responseData, fromCache: false };
}

/**
 * Fetch all required data for a report
 * Calls both Velocity APIs in parallel, using cache where available
 */
export async function fetchAllReportData(
  domain: string,
  days: number
): Promise<{
  ispPlacement?: Record<string, unknown>;
  domainInsights?: Record<string, unknown>;
  apiCallsMade: number;
  cacheHits: number;
}> {
  const results = await Promise.allSettled([
    fetchWithCache('isp-placement', domain, days),
    fetchWithCache('domain-insights', domain, days)
  ]);
  
  let apiCallsMade = 0;
  let cacheHits = 0;
  
  const data: Record<string, Record<string, unknown> | undefined> = {};
  
  const apiNames = ['isp-placement', 'domain-insights'];
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      data[apiNames[index]] = result.value.data;
      if (result.value.fromCache) {
        cacheHits++;
      } else {
        apiCallsMade++;
      }
    } else {
      console.error(`Failed to fetch ${apiNames[index]}:`, result.reason);
      data[apiNames[index]] = undefined;
    }
  });
  
  return {
    ispPlacement: data['isp-placement'],
    domainInsights: data['domain-insights'],
    apiCallsMade,
    cacheHits
  };
}

/**
 * Build the full API URL with domain and days substituted
 */
function buildApiUrl(endpointTemplate: string, domain: string, days: number): string {
  const endpoint = endpointTemplate
    .replace('{domain}', encodeURIComponent(domain))
    .replace('{days}', days.toString());
  
  return `${VELOCITY_API_BASE}${endpoint}`;
}

/**
 * Call the Velocity API
 * This is where the actual HTTP call happens
 */
async function callVelocityApi(url: string): Promise<Record<string, unknown>> {
  // For development without real API, return mock data
  const useMockData = process.env.USE_MOCK_DATA === 'true';
  if (useMockData) {
    console.warn('[Velocity API] USE_MOCK_DATA enabled. Returning mock data.');
    return generateMockData(url);
  }
  
  console.log(`[Velocity API] Calling: ${url}`);
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    
    console.log(`[Velocity API] Response status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Velocity API] Error response body: ${errorText}`);
      throw new Error(`Velocity API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log(`[Velocity API] SUCCESS - Got ${JSON.stringify(data).length} bytes of data`);
    return data;
  } catch (error) {
    console.error('[Velocity API] Error calling API:', error);
    // DO NOT fall back to mock data - throw the error instead
    throw new Error(`Failed to fetch from Velocity API: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Generate mock data for development/testing
 * Structure matches actual Velocity API responses
 * Note: inbox_percentage and spam_percentage are decimals (0.0 to 1.0)
 */
function generateMockData(url: string): Record<string, unknown> {
  // ISP Placement API mock data - matches real structure
  if (url.includes('isp-placement')) {
    return {
      domain: "example.com",
      last_fetched: new Date().toISOString(),
      placements: [
        {
          date: "2025-12-27T00:00:00+05:30",
          isp_breakdown: [
            { inbox_count: 113, inbox_percentage: 0.95, isp_name: "gmail", spam_count: 6, spam_percentage: 0.05 },
            { inbox_count: 9, inbox_percentage: 0.35, isp_name: "hotmail", spam_count: 17, spam_percentage: 0.65 },
            { inbox_count: 67, inbox_percentage: 0.64, isp_name: "yahoo", spam_count: 37, spam_percentage: 0.36 }
          ],
          overall_inbox_rate: 83.63,
          total_inbox_count: 189,
          total_spam_count: 60
        }
      ],
      summary: {
        average_inbox_rate: 75.72,
        top_isps: [
          { inbox_count: 137531, inbox_percentage: 0.9004, isp_name: "gmail", spam_count: 15205, spam_percentage: 0.0996 },
          { inbox_count: 7222, inbox_percentage: 0.3351, isp_name: "hotmail", spam_count: 14330, spam_percentage: 0.6649 },
          { inbox_count: 69760, inbox_percentage: 0.6388, isp_name: "yahoo", spam_count: 39450, spam_percentage: 0.3612 }
        ],
        total_days: 30,
        total_inbox_count: 215198,
        total_spam_count: 69008
      }
    };
  }
  
  // Domain Insights API mock data - matches real structure
  if (url.includes('domain-insights')) {
    return {
      domain: "example.com",
      campaign_inboxing: {
        campaigns: [],
        enhanced_inbox_trend: [
          {
            date: "2025-12-14",
            providers: [
              { inbox_percentage: 0.94, provider: "gmail", volume: 1514 },
              { inbox_percentage: 0.30, provider: "hotmail", volume: 66 },
              { inbox_percentage: 0.55, provider: "yahoo", volume: 1681 }
            ]
          }
        ],
        inbox_placement_trend: [
          { date: "2025-12-14", inbox: 71.43, spam: 28.57 },
          { date: "2025-12-15", inbox: 80.19, spam: 19.81 },
          { date: "2025-12-16", inbox: 64.74, spam: 35.26 }
        ],
        isp_breakdown: [
          { inbox_rate: 0.0049, isp: "netCORE", volume: 302390112 },
          { inbox_rate: 0.0062, isp: "SendGrid", volume: 56828600 }
        ],
        summary: {
          average_inbox_rate: 65.91,
          total_campaigns: 176,
          total_volume: "370.9M"
        }
      },
      campaign_performance: {
        campaigns: [
          {
            date: "Jan 11, 2026",
            delete: 0,
            inbox: 50,
            read: 0.33,
            spam: 50,
            subject: "Your order item has been shipped",
            volume: 78678
          },
          {
            date: "Jan 11, 2026",
            delete: 0.14,
            inbox: 100,
            read: 0.29,
            spam: 0,
            subject: "Your exchange request confirmation",
            volume: 91791
          }
        ],
        pagination: {
          current_page: 1,
          has_next: true,
          total_pages: 16,
          total_records: 160
        }
      },
      esps: {
        count: 2,
        esps: ["SendGrid", "netCORE"]
      }
    };
  }
  
  return { message: 'Mock data' };
}

/**
 * Clear expired cache entries
 * Should be called periodically (e.g., via cron job)
 */
export async function clearExpiredCache(): Promise<number> {
  const result = await ApiCache.deleteMany({
    expiresAt: { $lt: new Date() }
  });
  
  console.log(`Cleared ${result.deletedCount} expired cache entries`);
  return result.deletedCount;
}

/**
 * Get cache statistics
 */
export async function getCacheStats(): Promise<{
  totalEntries: number;
  byApi: Record<string, number>;
  totalHits: number;
}> {
  const stats = await ApiCache.aggregate([
    {
      $group: {
        _id: '$apiName',
        count: { $sum: 1 },
        totalHits: { $sum: '$hitCount' }
      }
    }
  ]);
  
  const byApi: Record<string, number> = {};
  let totalHits = 0;
  
  stats.forEach(s => {
    byApi[s._id] = s.count;
    totalHits += s.totalHits;
  });
  
  const totalEntries = await ApiCache.countDocuments();
  
  return { totalEntries, byApi, totalHits };
}
