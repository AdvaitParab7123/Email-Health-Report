import mongoose, { Schema, Document } from 'mongoose';

/**
 * API Cache Model
 * Stores responses from external APIs (Velocity) to avoid duplicate calls
 * Each cache entry is keyed by: apiName + domain + days
 */

export interface IApiCache extends Document {
  cacheKey: string;           // Unique key: `${apiName}:${domain}:${days}`
  apiName: string;            // Name of the API (e.g., 'deliverability', 'campaigns', 'metrics')
  domain: string;             // Client domain
  days: number;               // Report period (30, 60, 90)
  responseData: Record<string, unknown>;  // Raw API response
  requestUrl: string;         // The URL that was called
  fetchedAt: Date;            // When the API was called
  expiresAt: Date;            // When this cache should be considered stale
  hitCount: number;           // How many times this cache was used
  lastAccessedAt: Date;       // Last time this cache was accessed
}

const ApiCacheSchema = new Schema<IApiCache>({
  cacheKey: { 
    type: String, 
    required: true, 
    unique: true, 
    index: true 
  },
  apiName: { 
    type: String, 
    required: true,
    index: true 
  },
  domain: { 
    type: String, 
    required: true,
    index: true 
  },
  days: { 
    type: Number, 
    required: true,
    enum: [30, 60, 90]
  },
  responseData: { 
    type: Schema.Types.Mixed, 
    required: true 
  },
  requestUrl: { 
    type: String, 
    required: true 
  },
  fetchedAt: { 
    type: Date, 
    required: true,
    default: Date.now 
  },
  expiresAt: { 
    type: Date, 
    required: true,
    index: true 
  },
  hitCount: { 
    type: Number, 
    default: 0 
  },
  lastAccessedAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  timestamps: true
});

// Compound index for efficient lookups
ApiCacheSchema.index({ apiName: 1, domain: 1, days: 1 });

// Static method to generate cache key
ApiCacheSchema.statics.generateCacheKey = function(
  apiName: string, 
  domain: string, 
  days: number
): string {
  return `${apiName}:${domain.toLowerCase()}:${days}`;
};

export const ApiCache = mongoose.model<IApiCache>('ApiCache', ApiCacheSchema);

/**
 * Helper function to generate cache key
 */
export function generateCacheKey(apiName: string, domain: string, days: number): string {
  return `${apiName}:${domain.toLowerCase()}:${days}`;
}
