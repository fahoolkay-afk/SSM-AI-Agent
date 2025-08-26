import { storage } from "../storage";
import { contentGenerator } from "./contentGenerator";
import { performanceAnalytics } from "./performanceAnalytics";
import { socialMediaIntegration } from "./socialMediaIntegration";
import { AutomationWorkflow } from "@shared/schema";

interface WorkflowTrigger {
  type: 'scheduled' | 'content_published' | 'engagement_threshold' | 'performance_metric' | 'manual';
  conditions: any[];
}

interface WorkflowAction {
  type: 'generate_content' | 'publish_content' | 'send_email' | 'update_crm' | 'create_ab_test' | 'webhook_call';
  parameters: any;
  order: number;
}

class AutomationEngine {
  private activeWorkflows: Map<string, NodeJS.Timeout> = new Map();

  async startWorkflow(workflowId: string): Promise<void> {
    try {
      const workflow = await storage.getAutomationWorkflow(workflowId);
      if (!workflow) {
        throw new Error(`Workflow ${workflowId} not found`);
      }

      if (workflow.status !== 'active') {
        throw new Error(`Workflow ${workflowId} is not active`);
      }

      console.log(`Starting automation workflow: ${workflow.name}`);

      // Set up trigger monitoring based on trigger type
      await this.setupTriggerMonitoring(workflow);

      console.log(`Workflow ${workflowId} started successfully`);
    } catch (error) {
      console.error(`Error starting workflow ${workflowId}:`, error);
      throw error;
    }
  }

  async stopWorkflow(workflowId: string): Promise<void> {
    try {
      const timeout = this.activeWorkflows.get(workflowId);
      if (timeout) {
        clearTimeout(timeout);
        this.activeWorkflows.delete(workflowId);
      }

      await storage.updateAutomationWorkflow(workflowId, { status: 'paused' });
      console.log(`Workflow ${workflowId} stopped`);
    } catch (error) {
      console.error(`Error stopping workflow ${workflowId}:`, error);
      throw error;
    }
  }

  private async setupTriggerMonitoring(workflow: AutomationWorkflow): Promise<void> {
    const trigger = workflow.trigger as WorkflowTrigger;

    switch (trigger.type) {
      case 'scheduled':
        await this.setupScheduledTrigger(workflow);
        break;
      case 'content_published':
        await this.setupContentPublishedTrigger(workflow);
        break;
      case 'engagement_threshold':
        await this.setupEngagementThresholdTrigger(workflow);
        break;
      case 'performance_metric':
        await this.setupPerformanceMetricTrigger(workflow);
        break;
      default:
        console.log(`Trigger type ${trigger.type} monitoring set up for workflow ${workflow.id}`);
    }
  }

  private async setupScheduledTrigger(workflow: AutomationWorkflow): Promise<void> {
    const trigger = workflow.trigger as WorkflowTrigger;
    const schedule = trigger.conditions[0]; // Assuming first condition contains schedule info

    if (schedule.interval) {
      const intervalMs = this.parseInterval(schedule.interval);
      const timeout = setInterval(async () => {
        await this.executeWorkflow(workflow);
      }, intervalMs);

      this.activeWorkflows.set(workflow.id, timeout as any);
    }
  }

  private async setupContentPublishedTrigger(workflow: AutomationWorkflow): Promise<void> {
    // This would be integrated with the content publishing system
    // For now, we'll set up a polling mechanism
    const timeout = setInterval(async () => {
      await this.checkContentPublishedTrigger(workflow);
    }, 60000); // Check every minute

    this.activeWorkflows.set(workflow.id, timeout as any);
  }

  private async setupEngagementThresholdTrigger(workflow: AutomationWorkflow): Promise<void> {
    // Monitor engagement metrics and trigger when threshold is met
    const timeout = setInterval(async () => {
      await this.checkEngagementThreshold(workflow);
    }, 300000); // Check every 5 minutes

    this.activeWorkflows.set(workflow.id, timeout as any);
  }

  private async setupPerformanceMetricTrigger(workflow: AutomationWorkflow): Promise<void> {
    // Monitor performance metrics and trigger when conditions are met
    const timeout = setInterval(async () => {
      await this.checkPerformanceMetrics(workflow);
    }, 900000); // Check every 15 minutes

    this.activeWorkflows.set(workflow.id, timeout as any);
  }

  async executeWorkflow(workflow: AutomationWorkflow): Promise<void> {
    try {
      console.log(`Executing workflow: ${workflow.name}`);

      const actions = workflow.actions as WorkflowAction[];
      const sortedActions = actions.sort((a, b) => a.order - b.order);

      let executionSuccess = true;

      for (const action of sortedActions) {
        try {
          await this.executeAction(action, workflow);
          console.log(`Executed action ${action.type} for workflow ${workflow.id}`);
        } catch (error) {
          console.error(`Error executing action ${action.type}:`, error);
          executionSuccess = false;
          break;
        }
      }

      // Update execution statistics
      const currentCount = workflow.executionCount || 0;
      const currentSuccessRate = Number(workflow.successRate) || 0;
      const newSuccessRate = executionSuccess 
        ? ((currentSuccessRate * currentCount) + 100) / (currentCount + 1)
        : ((currentSuccessRate * currentCount) + 0) / (currentCount + 1);

      await storage.updateAutomationWorkflow(workflow.id, {
        executionCount: currentCount + 1,
        successRate: (Math.round(newSuccessRate * 100) / 100).toString(),
        lastExecuted: new Date()
      });

    } catch (error) {
      console.error(`Error executing workflow ${workflow.id}:`, error);
    }
  }

  private async executeAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    switch (action.type) {
      case 'generate_content':
        await this.executeGenerateContentAction(action, workflow);
        break;
      case 'publish_content':
        await this.executePublishContentAction(action, workflow);
        break;
      case 'send_email':
        await this.executeSendEmailAction(action, workflow);
        break;
      case 'update_crm':
        await this.executeUpdateCRMAction(action, workflow);
        break;
      case 'create_ab_test':
        await this.executeCreateABTestAction(action, workflow);
        break;
      case 'webhook_call':
        await this.executeWebhookCallAction(action, workflow);
        break;
      default:
        console.log(`Unknown action type: ${action.type}`);
    }
  }

  private async executeGenerateContentAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    const params = action.parameters;
    
    const generatedContent = await contentGenerator.generateContent({
      contentType: params.contentType || 'Social Media Post',
      targetAudience: params.targetAudience || 'clients',
      platform: params.platform || 'linkedin',
      campaignTheme: params.campaignTheme,
      keyMessage: params.keyMessage,
      userId: workflow.userId || undefined
    });

    // Save generated content
    await storage.createContent({
      userId: workflow.userId || undefined,
      platform: params.platform || 'linkedin',
      contentType: params.contentType || 'Social Media Post',
      body: generatedContent.body,
      hashtags: generatedContent.hashtags,
      visualConcept: generatedContent.visualConcept,
      callToAction: generatedContent.callToAction,
      targetAudience: params.targetAudience || 'clients',
      status: 'draft'
    });
  }

  private async executePublishContentAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    const params = action.parameters;
    
    if (params.contentId) {
      const content = await storage.getContentById(params.contentId);
      if (content) {
        await socialMediaIntegration.publishContent(content);
        await storage.updateContent(params.contentId, {
          status: 'published',
          publishedAt: new Date()
        });
      }
    }
  }

  private async executeSendEmailAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    // Integration with email service would go here
    console.log(`Email action executed for workflow ${workflow.id}:`, action.parameters);
  }

  private async executeUpdateCRMAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    // Integration with CRM system would go here
    console.log(`CRM update action executed for workflow ${workflow.id}:`, action.parameters);
  }

  private async executeCreateABTestAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    const params = action.parameters;
    
    await storage.createABTest({
      campaignId: params.campaignId,
      name: params.name || 'Automated A/B Test',
      description: params.description,
      status: 'running',
      variantA: params.variantA,
      variantB: params.variantB,
      startDate: new Date()
    });
  }

  private async executeWebhookCallAction(action: WorkflowAction, workflow: AutomationWorkflow): Promise<void> {
    const params = action.parameters;
    
    try {
      const response = await fetch(params.url, {
        method: params.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...params.headers
        },
        body: JSON.stringify(params.payload)
      });

      if (!response.ok) {
        throw new Error(`Webhook call failed: ${response.statusText}`);
      }

      console.log(`Webhook called successfully for workflow ${workflow.id}`);
    } catch (error) {
      console.error(`Webhook call failed for workflow ${workflow.id}:`, error);
      throw error;
    }
  }

  private async checkContentPublishedTrigger(workflow: AutomationWorkflow): Promise<void> {
    // Check for recently published content that matches trigger conditions
    const trigger = workflow.trigger as WorkflowTrigger;
    const conditions = trigger.conditions[0];

    if (conditions.platform || conditions.contentType) {
      const recentContent = await storage.getContent(undefined, workflow.userId);
      const triggeredContent = recentContent.filter(content => {
        const isRecent = content.publishedAt && 
          (Date.now() - new Date(content.publishedAt).getTime()) < 300000; // Last 5 minutes
        const matchesPlatform = !conditions.platform || content.platform === conditions.platform;
        const matchesType = !conditions.contentType || content.contentType === conditions.contentType;
        
        return isRecent && matchesPlatform && matchesType;
      });

      if (triggeredContent.length > 0) {
        await this.executeWorkflow(workflow);
      }
    }
  }

  private async checkEngagementThreshold(workflow: AutomationWorkflow): Promise<void> {
    const trigger = workflow.trigger as WorkflowTrigger;
    const conditions = trigger.conditions[0];

    if (conditions.metric && conditions.threshold) {
      // This would check actual engagement metrics from social platforms
      // For now, we'll simulate the check
      console.log(`Checking engagement threshold for workflow ${workflow.id}`);
    }
  }

  private async checkPerformanceMetrics(workflow: AutomationWorkflow): Promise<void> {
    const trigger = workflow.trigger as WorkflowTrigger;
    const conditions = trigger.conditions[0];

    if (conditions.entityId && conditions.metric && conditions.threshold) {
      const insights = await performanceAnalytics.getPerformanceInsights(
        conditions.entityId,
        conditions.entityType || 'campaign'
      );

      const relevantInsight = insights.find(insight => insight.metric === conditions.metric);
      
      if (relevantInsight && relevantInsight.value >= conditions.threshold) {
        await this.executeWorkflow(workflow);
      }
    }
  }

  private parseInterval(interval: string): number {
    // Parse interval strings like "5m", "1h", "1d" into milliseconds
    const match = interval.match(/^(\d+)([mhd])$/);
    if (!match) return 60000; // Default to 1 minute

    const value = parseInt(match[1]);
    const unit = match[2];

    switch (unit) {
      case 'm': return value * 60 * 1000;
      case 'h': return value * 60 * 60 * 1000;
      case 'd': return value * 24 * 60 * 60 * 1000;
      default: return 60000;
    }
  }

  async getWorkflowStatus(workflowId: string): Promise<{
    isActive: boolean;
    lastExecuted: Date | null;
    executionCount: number;
    successRate: number;
  }> {
    const workflow = await storage.getAutomationWorkflow(workflowId);
    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`);
    }

    return {
      isActive: this.activeWorkflows.has(workflowId),
      lastExecuted: workflow.lastExecuted,
      executionCount: workflow.executionCount || 0,
      successRate: workflow.successRate || 0
    };
  }
}

export const automationEngine = new AutomationEngine();
