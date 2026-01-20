import { useState, useEffect, useCallback } from 'react';
import { ReportData, ReportResponse } from '@/types/report';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

interface UseReportResult {
  report: ReportData | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useReport(reportId: string | undefined): UseReportResult {
  const [report, setReport] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = useCallback(async () => {
    if (!reportId) {
      setIsLoading(false);
      setError('No report ID provided');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/${reportId}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Report not found');
        }
        throw new Error(`Failed to fetch report: ${response.statusText}`);
      }

      const data: ReportResponse = await response.json();
      
      if (data.success && data.report) {
        setReport(data.report);
        
        // If report is still processing, poll for updates
        if (data.report.status === 'processing') {
          setTimeout(() => fetchReport(), 3000);
        }
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setReport(null);
    } finally {
      setIsLoading(false);
    }
  }, [reportId]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  return { report, isLoading, error, refetch: fetchReport };
}

/**
 * Check if a section has meaningful data to display
 * Recursively checks nested objects/arrays for actual content
 */
export function hasData(data: unknown): boolean {
  if (data === null || data === undefined) return false;
  
  // Empty strings don't count as data
  if (typeof data === 'string') return data.trim().length > 0;
  
  // Numbers and booleans are valid data
  if (typeof data === 'number' || typeof data === 'boolean') return true;
  
  // Arrays must have at least one element with data
  if (Array.isArray(data)) {
    return data.length > 0 && data.some(item => hasData(item));
  }
  
  // Objects must have at least one property with meaningful data
  if (typeof data === 'object') {
    const values = Object.values(data);
    if (values.length === 0) return false;
    // At least one value must have data
    return values.some(value => hasData(value));
  }
  
  return true;
}

/**
 * Format report period for display
 */
export function formatReportPeriod(start: string, end: string): string {
  const startDate = new Date(start);
  const endDate = new Date(end);
  
  const options: Intl.DateTimeFormatOptions = { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  };
  
  return `${startDate.toLocaleDateString('en-US', options)} - ${endDate.toLocaleDateString('en-US', options)}`;
}
