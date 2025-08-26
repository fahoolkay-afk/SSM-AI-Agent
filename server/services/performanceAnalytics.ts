import { storage } from "../storage";
import { InsertPerformanceAnalytics } from "@shared/schema";

interface PerformanceMetrics {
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
  [key: string]: number | undefined;
}

interface AnalyticsInsight {
  metric: string;
  value: number;
  trend: 'up' | 'down' | 'stable';
  percentageChange: number;
  period: string;
}

class PerformanceAnalytics {
  async updateMetrics(entityId: string, entityType: string, platform: string, metrics: PerformanceMetrics): Promise<void> {
    try {
      const analyticsData: InsertPerformanceAnalytics = {
        entityType: entityType as "campaign" | "content" | "workflow",
        entityId,
        platform,
        date: new Date(),
        metrics
      };

      await storage.createPerformanceAnalytics(analyticsData);
      
      // Calculate derived metrics
      if (metrics.clicks && metrics.impressions) {
        metrics.ctr = (metrics.clicks / metrics.impressions) * 100;
      }
      
      if (metrics.conversions && metrics.clicks) {
        metrics.conversionRate = (metrics.conversions / metrics.clicks) * 100;
      }

      console.log(`Performance metrics updated for ${entityType} ${entityId}`);
    } catch (error) {
      console.error("Error updating performance metrics:", error);
      throw new Error("Failed to update performance metrics");
    }
  }

  async getPerformanceInsights(entityId: string, entityType: string, period: number = 30): Promise<AnalyticsInsight[]> {
    try {
      const endDate = new Date();
      const startDate = new Date(Date.now() - period * 24 * 60 * 60 * 1000);
      const previousEndDate = new Date(startDate);
      const previousStartDate = new Date(previousEndDate.getTime() - period * 24 * 60 * 60 * 1000);

      // Get current period metrics
      const currentMetrics = await storage.getPerformanceAnalytics(entityType, entityId, startDate, endDate);
      
      // Get previous period for comparison
      const previousMetrics = await storage.getPerformanceAnalytics(entityType, entityId, previousStartDate, previousEndDate);

      const insights: AnalyticsInsight[] = [];

      // Calculate aggregate metrics for both periods
      const currentAgg = this.aggregateMetrics(currentMetrics);
      const previousAgg = this.aggregateMetrics(previousMetrics);

      // Generate insights for key metrics
      const keyMetrics = ['impressions', 'clicks', 'engagements', 'conversions', 'ctr', 'conversionRate'];
      
      for (const metric of keyMetrics) {
        const currentValue = (currentAgg as any)[metric] || 0;
        const previousValue = (previousAgg as any)[metric] || 0;
        
        let percentageChange = 0;
        let trend: 'up' | 'down' | 'stable' = 'stable';
        
        if (previousValue > 0) {
          percentageChange = ((currentValue - previousValue) / previousValue) * 100;
          trend = percentageChange > 5 ? 'up' : percentageChange < -5 ? 'down' : 'stable';
        } else if (currentValue > 0) {
          trend = 'up';
          percentageChange = 100;
        }

        insights.push({
          metric,
          value: currentValue,
          trend,
          percentageChange: Math.round(percentageChange * 100) / 100,
          period: `${period} days`
        });
      }

      return insights;
    } catch (error) {
      console.error("Error getting performance insights:", error);
      throw new Error("Failed to get performance insights");
    }
  }

  private aggregateMetrics(analyticsData: any[]): PerformanceMetrics {
    const aggregated: PerformanceMetrics = {
      impressions: 0,
      clicks: 0,
      engagements: 0,
      conversions: 0,
      reach: 0,
      shares: 0,
      comments: 0,
      likes: 0,
      cost: 0,
      revenue: 0
    };

    analyticsData.forEach(data => {
      const metrics = data.metrics;
      aggregated.impressions! += metrics.impressions || 0;
      aggregated.clicks! += metrics.clicks || 0;
      aggregated.engagements! += metrics.engagements || 0;
      aggregated.conversions! += metrics.conversions || 0;
      aggregated.reach! += metrics.reach || 0;
      aggregated.shares! += metrics.shares || 0;
      aggregated.comments! += metrics.comments || 0;
      aggregated.likes! += metrics.likes || 0;
      aggregated.cost! += metrics.cost || 0;
      aggregated.revenue! += metrics.revenue || 0;
    });

    // Calculate derived metrics
    if (aggregated.clicks! > 0 && aggregated.impressions! > 0) {
      aggregated.ctr = (aggregated.clicks! / aggregated.impressions!) * 100;
    }

    if (aggregated.conversions! > 0 && aggregated.clicks! > 0) {
      aggregated.conversionRate = (aggregated.conversions! / aggregated.clicks!) * 100;
    }

    return aggregated;
  }

  async generatePerformanceReport(entityId: string, entityType: string, period: number = 30): Promise<{
    summary: PerformanceMetrics;
    insights: AnalyticsInsight[];
    recommendations: string[];
  }> {
    try {
      const endDate = new Date();
      const startDate = new Date(Date.now() - period * 24 * 60 * 60 * 1000);
      
      const analyticsData = await storage.getPerformanceAnalytics(entityType, entityId, startDate, endDate);
      const summary = this.aggregateMetrics(analyticsData);
      const insights = await this.getPerformanceInsights(entityId, entityType, period);
      
      const recommendations = this.generateRecommendations(summary, insights);

      return {
        summary,
        insights,
        recommendations
      };
    } catch (error) {
      console.error("Error generating performance report:", error);
      throw new Error("Failed to generate performance report");
    }
  }

  private generateRecommendations(summary: PerformanceMetrics, insights: AnalyticsInsight[]): string[] {
    const recommendations: string[] = [];

    // CTR recommendations
    const ctrInsight = insights.find(i => i.metric === 'ctr');
    if (ctrInsight && ctrInsight.value < 2) {
      recommendations.push("Consider improving headlines and hooks to increase click-through rate. Test more compelling value propositions.");
    }

    // Conversion rate recommendations
    const conversionInsight = insights.find(i => i.metric === 'conversionRate');
    if (conversionInsight && conversionInsight.value < 5) {
      recommendations.push("Optimize landing pages and calls-to-action to improve conversion rate. Consider A/B testing different offers.");
    }

    // Engagement recommendations
    const engagementInsight = insights.find(i => i.metric === 'engagements');
    if (engagementInsight && engagementInsight.trend === 'down') {
      recommendations.push("Engagement is declining. Try more interactive content formats and community engagement strategies.");
    }

    // Platform-specific recommendations
    if (summary.impressions && summary.impressions > 10000 && summary.clicks && summary.clicks < 200) {
      recommendations.push("High impressions but low clicks suggest content may not be resonating. Consider revising messaging to better align with audience needs.");
    }

    return recommendations;
  }

  async trackConversionFunnel(campaignId: string): Promise<{
    impressions: number;
    clicks: number;
    qualifiedLeads: number;
    conversions: number;
    conversionRate: number;
  }> {
    try {
      const analyticsData = await storage.getPerformanceAnalytics("campaign", campaignId);
      const aggregated = this.aggregateMetrics(analyticsData);

      const qualifiedLeads = Math.floor((aggregated.conversions || 0) * 5); // Estimation based on conversion patterns

      return {
        impressions: aggregated.impressions || 0,
        clicks: aggregated.clicks || 0,
        qualifiedLeads,
        conversions: aggregated.conversions || 0,
        conversionRate: aggregated.conversionRate || 0
      };
    } catch (error) {
      console.error("Error tracking conversion funnel:", error);
      throw new Error("Failed to track conversion funnel");
    }
  }

  async getPlatformPerformance(platforms: string[], period: number = 7): Promise<Record<string, {
    engagementRate: number;
    status: 'connected' | 'disconnected' | 'error' | 'rate_limited';
  }>> {
    const endDate = new Date();
    const startDate = new Date(Date.now() - period * 24 * 60 * 60 * 1000);
    
    const performance: Record<string, { engagementRate: number; status: 'connected' | 'disconnected' | 'error' | 'rate_limited' }> = {};

    for (const platform of platforms) {
      try {
        // Get all analytics for this platform in the period
        const analytics = await storage.getPerformanceAnalytics("content", "", startDate, endDate);
        const platformAnalytics = analytics.filter(a => a.platform === platform);
        
        const aggregated = this.aggregateMetrics(platformAnalytics);
        const engagementRate = aggregated.impressions && aggregated.impressions > 0 
          ? ((aggregated.engagements || 0) / aggregated.impressions) * 100 
          : 0;

        performance[platform] = {
          engagementRate: Math.round(engagementRate * 100) / 100,
          status: 'connected' // This would be determined by actual platform integration status
        };
      } catch (error) {
        performance[platform] = {
          engagementRate: 0,
          status: 'error'
        };
      }
    }

    return performance;
  }
}

export const performanceAnalytics = new PerformanceAnalytics();
