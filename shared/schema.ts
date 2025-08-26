import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  timestamp,
  integer,
  decimal,
  boolean,
  jsonb,
  uuid,
  index,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Campaigns table
export const campaigns = pgTable("campaigns", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  status: varchar("status", { enum: ["draft", "active", "paused", "completed"] }).default("draft"),
  targetAudience: varchar("target_audience", { enum: ["clients", "candidates", "both"] }).notNull(),
  platforms: jsonb("platforms").$type<string[]>().default([]),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  budget: decimal("budget", { precision: 10, scale: 2 }),
  conversionRate: decimal("conversion_rate", { precision: 5, scale: 2 }),
  performanceScore: decimal("performance_score", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Content table
export const content = pgTable("content", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignId: uuid("campaign_id").references(() => campaigns.id),
  userId: varchar("user_id").references(() => users.id),
  platform: varchar("platform").notNull(),
  contentType: varchar("content_type").notNull(),
  title: text("title"),
  body: text("body").notNull(),
  hashtags: jsonb("hashtags").$type<string[]>().default([]),
  visualConcept: text("visual_concept"),
  callToAction: text("call_to_action"),
  targetAudience: varchar("target_audience").notNull(),
  status: varchar("status", { enum: ["draft", "scheduled", "published", "archived"] }).default("draft"),
  scheduledAt: timestamp("scheduled_at"),
  publishedAt: timestamp("published_at"),
  performanceMetrics: jsonb("performance_metrics").$type<{
    impressions?: number;
    clicks?: number;
    engagements?: number;
    conversions?: number;
    reach?: number;
  }>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// AB Tests table
export const abTests = pgTable("ab_tests", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignId: uuid("campaign_id").references(() => campaigns.id),
  name: text("name").notNull(),
  description: text("description"),
  status: varchar("status", { enum: ["draft", "running", "completed", "paused"] }).default("draft"),
  variantA: jsonb("variant_a").$type<{
    content: string;
    visualConcept?: string;
    cta?: string;
  }>().notNull(),
  variantB: jsonb("variant_b").$type<{
    content: string;
    visualConcept?: string;
    cta?: string;
  }>().notNull(),
  metricsA: jsonb("metrics_a").$type<{
    impressions: number;
    clicks: number;
    conversions: number;
    ctr: number;
  }>().default({ impressions: 0, clicks: 0, conversions: 0, ctr: 0 }),
  metricsB: jsonb("metrics_b").$type<{
    impressions: number;
    clicks: number;
    conversions: number;
    ctr: number;
  }>().default({ impressions: 0, clicks: 0, conversions: 0, ctr: 0 }),
  winnerVariant: varchar("winner_variant", { enum: ["A", "B", "inconclusive"] }),
  significance: decimal("significance", { precision: 5, scale: 2 }),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Automation Workflows table
export const automationWorkflows = pgTable("automation_workflows", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  status: varchar("status", { enum: ["active", "paused", "draft"] }).default("draft"),
  trigger: jsonb("trigger").$type<{
    type: string;
    conditions: any[];
  }>().notNull(),
  actions: jsonb("actions").$type<Array<{
    type: string;
    parameters: any;
    order: number;
  }>>().default([]),
  executionCount: integer("execution_count").default(0),
  successRate: decimal("success_rate", { precision: 5, scale: 2 }),
  lastExecuted: timestamp("last_executed"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Performance Analytics table
export const performanceAnalytics = pgTable("performance_analytics", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  entityType: varchar("entity_type", { enum: ["campaign", "content", "workflow"] }).notNull(),
  entityId: uuid("entity_id").notNull(),
  platform: varchar("platform"),
  date: timestamp("date").notNull(),
  metrics: jsonb("metrics").$type<{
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
  }>().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Research Insights table
export const researchInsights = pgTable("research_insights", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  source: text("source").notNull(),
  content: text("content").notNull(),
  category: varchar("category").notNull(),
  relevanceScore: decimal("relevance_score", { precision: 3, scale: 2 }),
  extractedAt: timestamp("extracted_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Platform Integrations table
export const platformIntegrations = pgTable("platform_integrations", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  platform: varchar("platform").notNull(),
  status: varchar("status", { enum: ["connected", "disconnected", "error", "rate_limited"] }).default("disconnected"),
  credentials: jsonb("credentials").$type<{
    accessToken?: string;
    refreshToken?: string;
    apiKey?: string;
    accountId?: string;
  }>(),
  lastSync: timestamp("last_sync"),
  rateLimitStatus: jsonb("rate_limit_status").$type<{
    remaining: number;
    resetTime: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const campaignsRelations = relations(campaigns, ({ one, many }) => ({
  user: one(users, {
    fields: [campaigns.userId],
    references: [users.id],
  }),
  content: many(content),
  abTests: many(abTests),
}));

export const contentRelations = relations(content, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [content.campaignId],
    references: [campaigns.id],
  }),
  user: one(users, {
    fields: [content.userId],
    references: [users.id],
  }),
}));

export const abTestsRelations = relations(abTests, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [abTests.campaignId],
    references: [campaigns.id],
  }),
}));

export const automationWorkflowsRelations = relations(automationWorkflows, ({ one }) => ({
  user: one(users, {
    fields: [automationWorkflows.userId],
    references: [users.id],
  }),
}));

export const platformIntegrationsRelations = relations(platformIntegrations, ({ one }) => ({
  user: one(users, {
    fields: [platformIntegrations.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertContentSchema = createInsertSchema(content).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertABTestSchema = createInsertSchema(abTests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAutomationWorkflowSchema = createInsertSchema(automationWorkflows).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPerformanceAnalyticsSchema = createInsertSchema(performanceAnalytics).omit({
  id: true,
  createdAt: true,
});

export const insertResearchInsightSchema = createInsertSchema(researchInsights).omit({
  id: true,
  createdAt: true,
});

export const insertPlatformIntegrationSchema = createInsertSchema(platformIntegrations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;

export type Campaign = typeof campaigns.$inferSelect;
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;

export type Content = typeof content.$inferSelect;
export type InsertContent = z.infer<typeof insertContentSchema>;

export type ABTest = typeof abTests.$inferSelect;
export type InsertABTest = z.infer<typeof insertABTestSchema>;

export type AutomationWorkflow = typeof automationWorkflows.$inferSelect;
export type InsertAutomationWorkflow = z.infer<typeof insertAutomationWorkflowSchema>;

export type PerformanceAnalytics = typeof performanceAnalytics.$inferSelect;
export type InsertPerformanceAnalytics = z.infer<typeof insertPerformanceAnalyticsSchema>;

export type ResearchInsight = typeof researchInsights.$inferSelect;
export type InsertResearchInsight = z.infer<typeof insertResearchInsightSchema>;

export type PlatformIntegration = typeof platformIntegrations.$inferSelect;
export type InsertPlatformIntegration = z.infer<typeof insertPlatformIntegrationSchema>;
