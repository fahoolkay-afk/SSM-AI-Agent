export interface DashboardMetrics {
  activeCampaigns: number;
  generatedContent: number;
  qualifiedLeads: number;
  aiPerformance: number;
  totalImpressions: number;
  totalClicks: number;
  totalConversions: number;
  conversionRate: number;
}

export interface Campaign {
  id: string;
  userId: string;
  name: string;
  description?: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  targetAudience: 'clients' | 'candidates' | 'both';
  platforms: string[];
  startDate?: Date;
  endDate?: Date;
  budget?: number;
  conversionRate?: number;
  performanceScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Content {
  id: string;
  campaignId?: string;
  userId: string;
  platform: string;
  contentType: string;
  title?: string;
  body: string;
  hashtags: string[];
  visualConcept?: string;
  callToAction?: string;
  targetAudience: string;
  status: 'draft' | 'scheduled' | 'published' | 'archived';
  scheduledAt?: Date;
  publishedAt?: Date;
  performanceMetrics?: {
    impressions?: number;
    clicks?: number;
    engagements?: number;
    conversions?: number;
    reach?: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface ABTest {
  id: string;
  campaignId: string;
  name: string;
  description?: string;
  status: 'draft' | 'running' | 'completed' | 'paused';
  variantA: {
    content: string;
    visualConcept?: string;
    cta?: string;
  };
  variantB: {
    content: string;
    visualConcept?: string;
    cta?: string;
  };
  metricsA: {
    impressions: number;
    clicks: number;
    conversions: number;
    ctr: number;
  };
  metricsB: {
    impressions: number;
    clicks: number;
    conversions: number;
    ctr: number;
  };
  winnerVariant?: 'A' | 'B' | 'inconclusive';
  significance?: number;
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AutomationWorkflow {
  id: string;
  userId: string;
  name: string;
  description?: string;
  status: 'active' | 'paused' | 'draft';
  trigger: {
    type: string;
    conditions: any[];
  };
  actions: Array<{
    type: string;
    parameters: any;
    order: number;
  }>;
  executionCount: number;
  successRate?: number;
  lastExecuted?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PerformanceAnalytics {
  id: string;
  entityType: 'campaign' | 'content' | 'workflow';
  entityId: string;
  platform?: string;
  date: Date;
  metrics: {
    impressions?: number;
    clicks?: number;
    engagements?: number;
    conversions?: number;
    reach?: number;
    shares?: number;
    comments?: number;
    likes?: number;
    ctr?: number;
    conversionRate?: number;
    cost?: number;
    revenue?: number;
  };
  createdAt: Date;
}

export interface ResearchInsight {
  id: string;
  source: string;
  content: string;
  category: string;
  relevanceScore?: number;
  extractedAt: Date;
  createdAt: Date;
}

export interface PlatformIntegration {
  id: string;
  userId: string;
  platform: string;
  status: 'connected' | 'disconnected' | 'error' | 'rate_limited';
  credentials?: {
    accessToken?: string;
    refreshToken?: string;
    apiKey?: string;
    accountId?: string;
  };
  lastSync?: Date;
  rateLimitStatus?: {
    remaining: number;
    resetTime: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface ContentGenerationRequest {
  contentType: string;
  targetAudience: string;
  campaignTheme?: string;
  keyMessage?: string;
  platform: string;
  campaignId?: string;
  userId?: string;
}

export interface GeneratedContent {
  title?: string;
  body: string;
  hashtags: string[];
  visualConcept: string;
  callToAction: string;
  researchInsights?: string;
  brandInsights?: string;
}

export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp?: string;
}

export interface CalendarDay {
  date: number;
  hasContent: boolean;
  contentCount: number;
  isHighEngagement?: boolean;
  isEmpty?: boolean;
}

export interface BrandInsight {
  metric: string;
  score: number;
  status: 'excellent' | 'good' | 'needs_improvement';
  description: string;
}
