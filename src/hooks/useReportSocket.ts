import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { SectionStatus } from "@/types/report.types";

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || "";

export interface SectionState {
  status: SectionStatus;
  data: any | null;
  error?: string;
}

export interface ReportSocketState {
  overallStatus: 'DISCONNECTED' | 'CONNECTING' | 'PROCESSING' | 'DONE' | 'FAILED';
  sections: Record<string, SectionState>;
  completedCount: number;
  totalCount: number;
  message: string;
}

export function useReportSocket(reportId?: string) {
  const [state, setState] = useState<ReportSocketState>({
    overallStatus: 'DISCONNECTED',
    sections: {},
    completedCount: 0,
    totalCount: 30, // Default to 30 until we get meta
    message: 'Initializing...',
  });

  // Fetch initial completed sections on mount (for instant resume)
  useEffect(() => {
    if (!reportId) return;

    let mounted = true;

    async function fetchInitialState() {
      try {
        const response = await apiClient(`/api/v1/reports/${reportId}/sections`);
        if (mounted && response) {
          const sectionsObj: Record<string, SectionState> = {};
          
          // Populate completed sections
          Object.keys(response.sections || {}).forEach(secId => {
            sectionsObj[secId] = { status: 'completed', data: response.sections[secId] };
          });
          
          // Mark failed sections
          (response.failedSections || []).forEach((secId: string) => {
            if (!sectionsObj[secId]) {
              sectionsObj[secId] = { status: 'failed', data: null, error: 'Failed during generation' };
            }
          });

          setState(prev => ({
            ...prev,
            overallStatus: response.status === 'DONE' ? 'DONE' : response.status === 'FAILED' ? 'FAILED' : 'PROCESSING',
            sections: sectionsObj,
            completedCount: response.completedCount || 0,
            totalCount: response.totalCount || 30,
            message: response.status === 'DONE' ? 'Report complete' : 'Loading progress...',
          }));
        }
      } catch (err) {
        console.error("Failed to fetch initial report sections", err);
      }
    }

    fetchInitialState();

    return () => {
      mounted = false;
    };
  }, [reportId]);

  // Socket connection and events replaced with simple HTTP polling
  useEffect(() => {
    if (!reportId) return;

    let mounted = true;
    let pollInterval: any;

    async function checkStatus() {
      if (!mounted) return;
      try {
        const response = await apiClient(`/api/v1/reports/${reportId}/sections`);
        if (!mounted) return;
        
        const sectionsObj: Record<string, SectionState> = {};
        
        // Populate completed sections
        Object.keys(response.sections || {}).forEach(secId => {
          sectionsObj[secId] = { status: 'completed', data: response.sections[secId] };
        });
        
        // Mark failed sections
        (response.failedSections || []).forEach((secId: string) => {
          if (!sectionsObj[secId]) {
            sectionsObj[secId] = { status: 'failed', data: null, error: 'Failed during generation' };
          }
        });

        setState(prev => ({
          ...prev,
          overallStatus: response.status === 'DONE' ? 'DONE' : response.status === 'FAILED' ? 'FAILED' : 'PROCESSING',
          sections: sectionsObj,
          completedCount: response.completedCount || 0,
          totalCount: response.totalCount || 30,
          message: response.status === 'DONE' ? 'Report complete' : 'Loading progress...',
        }));

        if (response.status === 'DONE' || response.status === 'FAILED') {
          clearInterval(pollInterval);
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    }

    // Initial check
    checkStatus();

    // Poll every 3 seconds if not done
    pollInterval = setInterval(checkStatus, 3000);

    return () => {
      mounted = false;
      clearInterval(pollInterval);
    };
  }, [reportId]);

  return { ...state };
}
