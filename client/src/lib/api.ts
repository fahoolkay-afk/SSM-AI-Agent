import { apiRequest } from "./queryClient";
import type {
  Campaign,
  Content,
  ABTest,
  AutomationWorkflow,
  PerformanceAnalytics,
  ResearchInsight,
  PlatformIntegration,
  ContentGenerationRequest,
  GeneratedContent,
  DashboardMetrics
} from "@/types";

export const api = {
  // Dashboard
  getDashboardMetrics: (userId: string): Promise<DashboardMetrics> =>
    fetch(`/api/dashboard/metrics?userId=${userId}`).then(res => res.json()),

  // Campaigns
  getCampaigns: (userId: string): Promise<Campaign[]> =>
    fetch(`/api/campaigns?userId=${userId}`).then(res => res.json()),

  createCampaign: (data: Partial<Campaign>): Promise<Campaign> =>
    apiRequest("POST", "/api/campaigns", data).then(res => res.json()),

  updateCampaign: (id: string, data: Partial<Campaign>): Promise<Campaign> =>
    apiRequest("PUT", `/api/campaigns/${id}`, data).then(res => res.json()),

  // Content
  getContent: (campaignId?: string, userId?: string): Promise<Content[]> => {
    const params = new URLSearchParams();
    if (campaignId) params.append('campaignId', campaignId);
    if (userId) params.append('userId', userId);
    return fetch(`/api/content?${params}`).then(res => res.json());
  },

  createContent: (data: Partial<Content>): Promise<Content> =>
    apiRequest("POST", "/api/content", data).then(res => res.json()),

  generateContent: (data: ContentGenerationRequest): Promise<GeneratedContent> =>
    apiRequest("POST", "/api/content/generate", data).then(res => res.json()),

  // A/B Tests
  getABTests: (campaignId?: string): Promise<ABTest[]> => {
    const params = campaignId ? `?campaignId=${campaignId}` : '';
    return fetch(`/api/ab-tests${params}`).then(res => res.json());
  },

  createABTest: (data: Partial<ABTest>): Promise<ABTest> =>
    apiRequest("POST", "/api/ab-tests", data).then(res => res.json()),

  // Automation Workflows
  getAutomationWorkflows: (userId: string): Promise<AutomationWorkflow[]> =>
    fetch(`/api/automation/workflows?userId=${userId}`).then(res => res.json()),

  createAutomationWorkflow: (data: Partial<AutomationWorkflow>): Promise<AutomationWorkflow> =>
    apiRequest("POST", "/api/automation/workflows", data).then(res => res.json()),

  // Performance Analytics
  getPerformanceAnalytics: (
    entityType: string, 
    entityId: string, 
    startDate?: Date, 
    endDate?: Date
  ): Promise<PerformanceAnalytics[]> => {
    const params = new URLSearchParams({
      entityType,
      entityId
    });
    if (startDate) params.append('startDate', startDate.toISOString());
    if (endDate) params.append('endDate', endDate.toISOString());
    return fetch(`/api/analytics/performance?${params}`).then(res => res.json());
  },

  // Research Insights
  getResearchInsights: (limit?: number): Promise<ResearchInsight[]> => {
    const params = limit ? `?limit=${limit}` : '';
    return fetch(`/api/research/insights${params}`).then(res => res.json());
  },

  // Platform Integrations
  getPlatformIntegrations: (userId: string): Promise<PlatformIntegration[]> =>
    fetch(`/api/integrations?userId=${userId}`).then(res => res.json()),

  // Webhooks
  triggerWebhook: (data: { campaignId: string; action: string; data: any }): Promise<{ success: boolean; message: string }> =>
    apiRequest("POST", "/api/webhooks/campaign-trigger", data).then(res => res.json()),

  // System Status
  getStatus: (): Promise<{ status: string; timestamp: string; version: string; integrations: any }> =>
    fetch("/api/status").then(res => res.json()),
};
