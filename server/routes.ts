import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contentGenerator } from "./services/contentGenerator";
import { performanceAnalytics } from "./services/performanceAnalytics";
import { automationEngine } from "./services/automationEngine";
import { socialMediaIntegration } from "./services/socialMediaIntegration";
import { insertCampaignSchema, insertContentSchema, insertABTestSchema, insertAutomationWorkflowSchema } from "@shared/schema";
import { WebSocketServer } from "ws";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  // WebSocket server for real-time updates
  const wss = new WebSocketServer({ server: httpServer });
  
  wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');
    
    ws.on('close', () => {
      console.log('Client disconnected from WebSocket');
    });
    
    // Send initial connection message
    ws.send(JSON.stringify({ type: 'connected', message: 'WebSocket connection established' }));
  });

  // Broadcast function for real-time updates
  const broadcast = (data: any) => {
    wss.clients.forEach((client) => {
      if (client.readyState === 1) { // OPEN
        client.send(JSON.stringify(data));
      }
    });
  };

  // Dashboard metrics endpoint
  app.get('/api/dashboard/metrics', async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }

      const metrics = await storage.getDashboardMetrics(userId);
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  // Campaign routes
  app.get('/api/campaigns', async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }

      const campaigns = await storage.getCampaigns(userId);
      res.json(campaigns);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  app.post('/api/campaigns', async (req, res) => {
    try {
      const campaignData = insertCampaignSchema.parse(req.body);
      const campaign = await storage.createCampaign(campaignData);
      
      broadcast({
        type: 'campaign_created',
        data: campaign
      });
      
      res.status(201).json(campaign);
    } catch (error) {
      console.error("Error creating campaign:", error);
      res.status(500).json({ message: "Failed to create campaign" });
    }
  });

  app.put('/api/campaigns/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const campaign = await storage.updateCampaign(id, updates);
      
      broadcast({
        type: 'campaign_updated',
        data: campaign
      });
      
      res.json(campaign);
    } catch (error) {
      console.error("Error updating campaign:", error);
      res.status(500).json({ message: "Failed to update campaign" });
    }
  });

  // Content generation routes
  app.post('/api/content/generate', async (req, res) => {
    try {
      const { contentType, targetAudience, campaignTheme, keyMessage, platform } = req.body;
      
      if (!contentType || !targetAudience || !platform) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const generatedContent = await contentGenerator.generateContent({
        contentType,
        targetAudience,
        campaignTheme,
        keyMessage,
        platform
      });

      broadcast({
        type: 'content_generated',
        data: generatedContent
      });

      res.json(generatedContent);
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(500).json({ message: "Failed to generate content" });
    }
  });

  app.get('/api/content', async (req, res) => {
    try {
      const { campaignId, userId } = req.query;
      const content = await storage.getContent(
        campaignId as string, 
        userId as string
      );
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  app.post('/api/content', async (req, res) => {
    try {
      const contentData = insertContentSchema.parse(req.body);
      const content = await storage.createContent(contentData);
      
      broadcast({
        type: 'content_created',
        data: content
      });
      
      res.status(201).json(content);
    } catch (error) {
      console.error("Error creating content:", error);
      res.status(500).json({ message: "Failed to create content" });
    }
  });

  // A/B Testing routes
  app.get('/api/ab-tests', async (req, res) => {
    try {
      const { campaignId } = req.query;
      const abTests = await storage.getABTests(campaignId as string);
      res.json(abTests);
    } catch (error) {
      console.error("Error fetching A/B tests:", error);
      res.status(500).json({ message: "Failed to fetch A/B tests" });
    }
  });

  app.post('/api/ab-tests', async (req, res) => {
    try {
      const abTestData = insertABTestSchema.parse(req.body);
      const abTest = await storage.createABTest(abTestData);
      
      broadcast({
        type: 'ab_test_created',
        data: abTest
      });
      
      res.status(201).json(abTest);
    } catch (error) {
      console.error("Error creating A/B test:", error);
      res.status(500).json({ message: "Failed to create A/B test" });
    }
  });

  // Automation workflow routes
  app.get('/api/automation/workflows', async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }

      const workflows = await storage.getAutomationWorkflows(userId);
      res.json(workflows);
    } catch (error) {
      console.error("Error fetching automation workflows:", error);
      res.status(500).json({ message: "Failed to fetch automation workflows" });
    }
  });

  app.post('/api/automation/workflows', async (req, res) => {
    try {
      const workflowData = insertAutomationWorkflowSchema.parse(req.body);
      const workflow = await storage.createAutomationWorkflow(workflowData);
      
      // Start the workflow if it's active
      if (workflow.status === 'active') {
        await automationEngine.startWorkflow(workflow.id);
      }
      
      broadcast({
        type: 'workflow_created',
        data: workflow
      });
      
      res.status(201).json(workflow);
    } catch (error) {
      console.error("Error creating automation workflow:", error);
      res.status(500).json({ message: "Failed to create automation workflow" });
    }
  });

  // Performance analytics routes
  app.get('/api/analytics/performance', async (req, res) => {
    try {
      const { entityType, entityId, startDate, endDate } = req.query;
      
      if (!entityType || !entityId) {
        return res.status(400).json({ message: "entityType and entityId are required" });
      }

      const analytics = await storage.getPerformanceAnalytics(
        entityType as string,
        entityId as string,
        startDate ? new Date(startDate as string) : undefined,
        endDate ? new Date(endDate as string) : undefined
      );
      
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching performance analytics:", error);
      res.status(500).json({ message: "Failed to fetch performance analytics" });
    }
  });

  // Research insights routes
  app.get('/api/research/insights', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const insights = await storage.getResearchInsights(limit);
      res.json(insights);
    } catch (error) {
      console.error("Error fetching research insights:", error);
      res.status(500).json({ message: "Failed to fetch research insights" });
    }
  });

  // Platform integration routes
  app.get('/api/integrations', async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }

      const integrations = await storage.getPlatformIntegrations(userId);
      res.json(integrations);
    } catch (error) {
      console.error("Error fetching platform integrations:", error);
      res.status(500).json({ message: "Failed to fetch platform integrations" });
    }
  });

  // Webhook endpoints for n8n integration
  app.post('/api/webhooks/campaign-trigger', async (req, res) => {
    try {
      const { campaignId, action, data } = req.body;
      
      if (!campaignId || !action) {
        return res.status(400).json({ message: "campaignId and action are required" });
      }

      // Process webhook based on action
      switch (action) {
        case 'start_campaign':
          // Logic to start campaign
          broadcast({
            type: 'campaign_started',
            data: { campaignId, ...data }
          });
          break;
        case 'generate_content':
          // Trigger content generation
          const content = await contentGenerator.generateFromWebhook(data);
          broadcast({
            type: 'webhook_content_generated',
            data: content
          });
          break;
        case 'update_analytics':
          // Update performance analytics
          await performanceAnalytics.updateMetrics(campaignId, 'campaign', data.platform || 'unknown', data);
          broadcast({
            type: 'analytics_updated',
            data: { campaignId, metrics: data }
          });
          break;
        default:
          return res.status(400).json({ message: "Unknown action" });
      }

      res.json({ success: true, message: `Webhook processed for action: ${action}` });
    } catch (error) {
      console.error("Error processing webhook:", error);
      res.status(500).json({ message: "Failed to process webhook" });
    }
  });

  // API status endpoint
  app.get('/api/status', (req, res) => {
    res.json({
      status: 'online',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      integrations: {
        openai: process.env.OPENAI_API_KEY ? 'connected' : 'disconnected',
        database: 'connected'
      }
    });
  });

  return httpServer;
}
