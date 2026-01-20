import { Request, Response, NextFunction } from 'express';

// Extend Express Request type to include apiKey
declare global {
  namespace Express {
    interface Request {
      apiKey?: string;
    }
  }
}

/**
 * API Key authentication middleware for Velocity requests
 * Validates the X-API-Key header against the configured API key
 */
export function authenticateApiKey(req: Request, res: Response, next: NextFunction) {
  const apiKey = req.headers['x-api-key'] as string;
  const validApiKey = process.env.VELOCITY_API_KEY;

  // Skip auth in development if no API key is configured
  if (!validApiKey && process.env.NODE_ENV !== 'production') {
    console.warn('Warning: No VELOCITY_API_KEY configured. Skipping authentication in development.');
    return next();
  }

  if (!apiKey) {
    return res.status(401).json({ 
      error: 'Unauthorized', 
      message: 'Missing X-API-Key header' 
    });
  }

  if (apiKey !== validApiKey) {
    return res.status(403).json({ 
      error: 'Forbidden', 
      message: 'Invalid API key' 
    });
  }

  req.apiKey = apiKey;
  next();
}

/**
 * Optional authentication - allows requests without API key but attaches it if present
 */
export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  const apiKey = req.headers['x-api-key'] as string;
  if (apiKey) {
    req.apiKey = apiKey;
  }
  next();
}
