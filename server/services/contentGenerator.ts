import OpenAI from "openai";
import { storage } from "../storage";
import { InsertContent } from "@shared/schema";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

interface ContentGenerationRequest {
  contentType: string;
  targetAudience: string;
  campaignTheme?: string;
  keyMessage?: string;
  platform: string;
  campaignId?: string;
  userId?: string;
}

interface GeneratedContent {
  title?: string;
  body: string;
  hashtags: string[];
  visualConcept: string;
  callToAction: string;
  researchInsights?: string;
  brandInsights?: string;
}

class ContentGenerator {
  async generateContent(request: ContentGenerationRequest): Promise<GeneratedContent> {
    try {
      // Get recent research insights to enrich content
      const researchInsights = await storage.getResearchInsights(5);
      const researchContext = researchInsights
        .map(insight => `${insight.source}: ${insight.content}`)
        .join('\n');

      // Build the prompt based on StorkForce brand and Caribbean focus
      const prompt = this.buildPrompt(request, researchContext);

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: `You are a quantum-level marketing AI agent for StorkForce, a recruitment agency specializing in Caribbean remote work outsourcing. 
            
            StorkForce Brand Voice:
            - Core Message: "Hire Worldwide Talent... at a Fraction of the Cost"
            - Primary Value Proposition: Combines human expertise with cutting-edge technology to help businesses scale quickly and cost-effectively
            - Key Differentiators: Effortless streamlined process, custom team building, scalable solutions, dedicated account management, 24/7 support, performance tracking
            - Tone: Professional, empathetic, solution-oriented, inspiring, with Caribbean hospitality
            - Focus: Cost savings (40-60%), EST timezone alignment, quality talent, cultural fit
            
            Always emphasize the economic advantages, timezone benefits, and cultural alignment of Caribbean talent. Use data-driven insights and success stories when possible.
            
            Respond with a JSON object containing the requested content elements.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 1500
      });

      const generatedContent = JSON.parse(response.choices[0].message.content || '{}');

      return {
        title: generatedContent.title,
        body: generatedContent.body,
        hashtags: generatedContent.hashtags || [],
        visualConcept: generatedContent.visualConcept,
        callToAction: generatedContent.callToAction,
        researchInsights: researchContext,
        brandInsights: "StorkForce brand voice and messaging applied"
      };

    } catch (error) {
      console.error("Error generating content:", error);
      throw new Error("Failed to generate content");
    }
  }

  private buildPrompt(request: ContentGenerationRequest, researchContext: string): string {
    return `Generate ${request.contentType} content for ${request.platform} targeting ${request.targetAudience}.

    Campaign Theme: ${request.campaignTheme || 'Caribbean talent advantages'}
    Key Message: ${request.keyMessage || 'Cost-effective remote talent from the Caribbean'}
    
    Recent Research Insights:
    ${researchContext}
    
    Requirements:
    1. Create compelling, platform-optimized content that drives engagement and conversions
    2. Incorporate StorkForce brand messaging and value propositions
    3. Emphasize Caribbean talent advantages (cost savings, timezone, quality)
    4. Include relevant statistics or data points from research insights
    5. Use persuasive copywriting techniques appropriate for the target audience
    
    Generate content with the following structure:
    {
      "title": "Compelling headline/hook (if applicable for platform)",
      "body": "Main content body optimized for ${request.platform}",
      "hashtags": ["relevant", "hashtags", "for", "platform"],
      "visualConcept": "Detailed description of visual elements/media concept",
      "callToAction": "Clear, action-oriented CTA with specific next step"
    }
    
    Platform-specific optimizations for ${request.platform}:
    - LinkedIn: Professional tone, industry insights, thought leadership
    - Instagram: Visual storytelling, emotional connection, behind-the-scenes
    - Facebook: Community building, detailed explanations, social proof
    - TikTok: Engaging, trend-aware, quick hooks, entertainment value
    - Twitter: Concise, timely, conversation-starting
    
    Target Audience: ${request.targetAudience}
    - Clients: Focus on ROI, efficiency, business growth, competitive advantage
    - Candidates: Focus on opportunities, career growth, work-life balance, global exposure`;
  }

  async generateFromWebhook(data: any): Promise<GeneratedContent> {
    // Handle webhook-triggered content generation
    const request: ContentGenerationRequest = {
      contentType: data.contentType || 'Social Media Post',
      targetAudience: data.targetAudience || 'clients',
      platform: data.platform || 'linkedin',
      campaignTheme: data.campaignTheme,
      keyMessage: data.keyMessage,
      campaignId: data.campaignId,
      userId: data.userId
    };

    return await this.generateContent(request);
  }

  async generateMultiPlatformContent(
    baseRequest: ContentGenerationRequest, 
    platforms: string[]
  ): Promise<Record<string, GeneratedContent>> {
    const results: Record<string, GeneratedContent> = {};

    for (const platform of platforms) {
      const platformRequest = { ...baseRequest, platform };
      results[platform] = await this.generateContent(platformRequest);
      
      // Add small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    return results;
  }

  async optimizeContent(
    originalContent: string, 
    platform: string, 
    targetMetric: 'engagement' | 'conversion' | 'reach'
  ): Promise<GeneratedContent> {
    try {
      const prompt = `Optimize this ${platform} content for ${targetMetric}:

      Original Content: ${originalContent}
      
      StorkForce Brand Guidelines:
      - Emphasize cost savings and ROI
      - Highlight Caribbean talent advantages
      - Professional but approachable tone
      - Data-driven messaging
      
      Provide an optimized version with improved ${targetMetric} potential while maintaining brand voice.
      
      Return JSON format with optimized content elements.`;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an expert content optimization AI for StorkForce recruitment agency. Optimize content for maximum performance while maintaining brand integrity."
          },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.5
      });

      return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
      console.error("Error optimizing content:", error);
      throw new Error("Failed to optimize content");
    }
  }

  async generateVisualPrompt(contentBody: string, platform: string): Promise<string> {
    try {
      const prompt = `Create a detailed visual concept prompt for DALL-E 3 based on this ${platform} content:

      Content: ${contentBody}
      
      Generate a professional, engaging visual concept that:
      1. Represents Caribbean talent and remote work
      2. Conveys professionalism and success
      3. Is appropriate for business/recruitment context
      4. Optimized for ${platform} format
      
      Return a detailed DALL-E prompt for image generation.`;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: "You are an expert visual content creator for professional marketing materials." },
          { role: "user", content: prompt }
        ],
        temperature: 0.6
      });

      return response.choices[0].message.content || "";
    } catch (error) {
      console.error("Error generating visual prompt:", error);
      throw new Error("Failed to generate visual prompt");
    }
  }
}

export const contentGenerator = new ContentGenerator();
