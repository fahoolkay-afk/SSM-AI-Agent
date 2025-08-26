import {
  users,
  campaigns,
  content,
  abTests,
  automationWorkflows,
  performanceAnalytics,
  researchInsights,
  platformIntegrations,
  type User,
  type UpsertUser,
  type Campaign,
  type InsertCampaign,
  type Content,
  type InsertContent,
  type ABTest,
  type InsertABTest,
  type AutomationWorkflow,
  type InsertAutomationWorkflow,
  type PerformanceAnalytics,
  type InsertPerformanceAnalytics,
  type ResearchInsight,
  type InsertResearchInsight,
  type PlatformIntegration,
  type InsertPlatformIntegration,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Campaign operations
  getCampaigns(userId: string): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, updates: Partial<InsertCampaign>): Promise<Campaign>;
  deleteCampaign(id: string): Promise<void>;

  // Content operations
  getContent(campaignId?: string, userId?: string): Promise<Content[]>;
  getContentById(id: string): Promise<Content | undefined>;
  createContent(content: InsertContent): Promise<Content>;
  updateContent(id: string, updates: Partial<InsertContent>): Promise<Content>;
  deleteContent(id: string): Promise<void>;

  // A/B Testing operations
  getABTests(campaignId?: string): Promise<ABTest[]>;
  getABTest(id: string): Promise<ABTest | undefined>;
  createABTest(abTest: InsertABTest): Promise<ABTest>;
  updateABTest(id: string, updates: Partial<InsertABTest>): Promise<ABTest>;

  // Automation Workflow operations
  getAutomationWorkflows(userId: string): Promise<AutomationWorkflow[]>;
  getAutomationWorkflow(id: string): Promise<AutomationWorkflow | undefined>;
  createAutomationWorkflow(workflow: InsertAutomationWorkflow): Promise<AutomationWorkflow>;
  updateAutomationWorkflow(id: string, updates: Partial<InsertAutomationWorkflow>): Promise<AutomationWorkflow>;

  // Performance Analytics operations
  getPerformanceAnalytics(entityType: string, entityId: string, startDate?: Date, endDate?: Date): Promise<PerformanceAnalytics[]>;
  createPerformanceAnalytics(analytics: InsertPerformanceAnalytics): Promise<PerformanceAnalytics>;

  // Research Insights operations
  getResearchInsights(limit?: number): Promise<ResearchInsight[]>;
  createResearchInsight(insight: InsertResearchInsight): Promise<ResearchInsight>;

  // Platform Integration operations
  getPlatformIntegrations(userId: string): Promise<PlatformIntegration[]>;
  getPlatformIntegration(userId: string, platform: string): Promise<PlatformIntegration | undefined>;
  upsertPlatformIntegration(integration: InsertPlatformIntegration): Promise<PlatformIntegration>;

  // Dashboard analytics
  getDashboardMetrics(userId: string): Promise<{
    activeCampaigns: number;
    generatedContent: number;
    qualifiedLeads: number;
    aiPerformance: number;
    totalImpressions: number;
    totalClicks: number;
    totalConversions: number;
    conversionRate: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Campaign operations
  async getCampaigns(userId: string): Promise<Campaign[]> {
    return await db
      .select()
      .from(campaigns)
      .where(eq(campaigns.userId, userId))
      .orderBy(desc(campaigns.createdAt));
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign || undefined;
  }

  async createCampaign(campaign: InsertCampaign): Promise<Campaign> {
    const [newCampaign] = await db.insert(campaigns).values(campaign).returning();
    return newCampaign;
  }

  async updateCampaign(id: string, updates: Partial<InsertCampaign>): Promise<Campaign> {
    const [updatedCampaign] = await db
      .update(campaigns)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(campaigns.id, id))
      .returning();
    return updatedCampaign;
  }

  async deleteCampaign(id: string): Promise<void> {
    await db.delete(campaigns).where(eq(campaigns.id, id));
  }

  // Content operations
  async getContent(campaignId?: string, userId?: string): Promise<Content[]> {
    let query = db.select().from(content);
    
    if (campaignId && userId) {
      query = query.where(and(eq(content.campaignId, campaignId), eq(content.userId, userId)));
    } else if (campaignId) {
      query = query.where(eq(content.campaignId, campaignId));
    } else if (userId) {
      query = query.where(eq(content.userId, userId));
    }
    
    return await query.orderBy(desc(content.createdAt));
  }

  async getContentById(id: string): Promise<Content | undefined> {
    const [contentItem] = await db.select().from(content).where(eq(content.id, id));
    return contentItem || undefined;
  }

  async createContent(contentData: InsertContent): Promise<Content> {
    const [newContent] = await db.insert(content).values(contentData).returning();
    return newContent;
  }

  async updateContent(id: string, updates: Partial<InsertContent>): Promise<Content> {
    const [updatedContent] = await db
      .update(content)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(content.id, id))
      .returning();
    return updatedContent;
  }

  async deleteContent(id: string): Promise<void> {
    await db.delete(content).where(eq(content.id, id));
  }

  // A/B Testing operations
  async getABTests(campaignId?: string): Promise<ABTest[]> {
    let query = db.select().from(abTests);
    
    if (campaignId) {
      query = query.where(eq(abTests.campaignId, campaignId));
    }
    
    return await query.orderBy(desc(abTests.createdAt));
  }

  async getABTest(id: string): Promise<ABTest | undefined> {
    const [abTest] = await db.select().from(abTests).where(eq(abTests.id, id));
    return abTest || undefined;
  }

  async createABTest(abTestData: InsertABTest): Promise<ABTest> {
    const [newABTest] = await db.insert(abTests).values(abTestData).returning();
    return newABTest;
  }

  async updateABTest(id: string, updates: Partial<InsertABTest>): Promise<ABTest> {
    const [updatedABTest] = await db
      .update(abTests)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(abTests.id, id))
      .returning();
    return updatedABTest;
  }

  // Automation Workflow operations
  async getAutomationWorkflows(userId: string): Promise<AutomationWorkflow[]> {
    return await db
      .select()
      .from(automationWorkflows)
      .where(eq(automationWorkflows.userId, userId))
      .orderBy(desc(automationWorkflows.createdAt));
  }

  async getAutomationWorkflow(id: string): Promise<AutomationWorkflow | undefined> {
    const [workflow] = await db.select().from(automationWorkflows).where(eq(automationWorkflows.id, id));
    return workflow || undefined;
  }

  async createAutomationWorkflow(workflowData: InsertAutomationWorkflow): Promise<AutomationWorkflow> {
    const [newWorkflow] = await db.insert(automationWorkflows).values(workflowData).returning();
    return newWorkflow;
  }

  async updateAutomationWorkflow(id: string, updates: Partial<InsertAutomationWorkflow>): Promise<AutomationWorkflow> {
    const [updatedWorkflow] = await db
      .update(automationWorkflows)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(automationWorkflows.id, id))
      .returning();
    return updatedWorkflow;
  }

  // Performance Analytics operations
  async getPerformanceAnalytics(entityType: string, entityId: string, startDate?: Date, endDate?: Date): Promise<PerformanceAnalytics[]> {
    let query = db
      .select()
      .from(performanceAnalytics)
      .where(and(eq(performanceAnalytics.entityType, entityType), eq(performanceAnalytics.entityId, entityId)));

    if (startDate && endDate) {
      query = query.where(
        and(
          eq(performanceAnalytics.entityType, entityType),
          eq(performanceAnalytics.entityId, entityId),
          gte(performanceAnalytics.date, startDate),
          lte(performanceAnalytics.date, endDate)
        )
      );
    }

    return await query.orderBy(desc(performanceAnalytics.date));
  }

  async createPerformanceAnalytics(analyticsData: InsertPerformanceAnalytics): Promise<PerformanceAnalytics> {
    const [newAnalytics] = await db.insert(performanceAnalytics).values(analyticsData).returning();
    return newAnalytics;
  }

  // Research Insights operations
  async getResearchInsights(limit: number = 10): Promise<ResearchInsight[]> {
    return await db
      .select()
      .from(researchInsights)
      .orderBy(desc(researchInsights.extractedAt))
      .limit(limit);
  }

  async createResearchInsight(insightData: InsertResearchInsight): Promise<ResearchInsight> {
    const [newInsight] = await db.insert(researchInsights).values(insightData).returning();
    return newInsight;
  }

  // Platform Integration operations
  async getPlatformIntegrations(userId: string): Promise<PlatformIntegration[]> {
    return await db
      .select()
      .from(platformIntegrations)
      .where(eq(platformIntegrations.userId, userId))
      .orderBy(desc(platformIntegrations.updatedAt));
  }

  async getPlatformIntegration(userId: string, platform: string): Promise<PlatformIntegration | undefined> {
    const [integration] = await db
      .select()
      .from(platformIntegrations)
      .where(and(eq(platformIntegrations.userId, userId), eq(platformIntegrations.platform, platform)));
    return integration || undefined;
  }

  async upsertPlatformIntegration(integrationData: InsertPlatformIntegration): Promise<PlatformIntegration> {
    const [integration] = await db
      .insert(platformIntegrations)
      .values(integrationData)
      .onConflictDoUpdate({
        target: [platformIntegrations.userId, platformIntegrations.platform],
        set: {
          ...integrationData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return integration;
  }

  // Dashboard analytics
  async getDashboardMetrics(userId: string): Promise<{
    activeCampaigns: number;
    generatedContent: number;
    qualifiedLeads: number;
    aiPerformance: number;
    totalImpressions: number;
    totalClicks: number;
    totalConversions: number;
    conversionRate: number;
  }> {
    const [activeCampaignsResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(campaigns)
      .where(and(eq(campaigns.userId, userId), eq(campaigns.status, "active")));

    const [generatedContentResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(content)
      .where(eq(content.userId, userId));

    // Calculate performance metrics from recent analytics
    const recentAnalytics = await db
      .select()
      .from(performanceAnalytics)
      .where(gte(performanceAnalytics.date, new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))) // Last 30 days
      .orderBy(desc(performanceAnalytics.date));

    let totalImpressions = 0;
    let totalClicks = 0;
    let totalConversions = 0;

    recentAnalytics.forEach(analytics => {
      totalImpressions += analytics.metrics.impressions || 0;
      totalClicks += analytics.metrics.clicks || 0;
      totalConversions += analytics.metrics.conversions || 0;
    });

    const conversionRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;

    return {
      activeCampaigns: activeCampaignsResult?.count || 0,
      generatedContent: generatedContentResult?.count || 0,
      qualifiedLeads: totalConversions,
      aiPerformance: 94.7, // This would be calculated based on actual AI performance metrics
      totalImpressions,
      totalClicks,
      totalConversions,
      conversionRate,
    };
  }
}

export const storage = new DatabaseStorage();
