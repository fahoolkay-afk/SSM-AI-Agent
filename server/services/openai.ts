import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

interface ContentGenerationOptions {
  prompt: string;
  platform: string;
  targetAudience: string;
  maxTokens?: number;
  temperature?: number;
}

interface GeneratedContentResponse {
  title?: string;
  body: string;
  hashtags: string[];
  visualConcept: string;
  callToAction: string;
  researchInsights?: string;
}

export class OpenAIService {
  async generateContent(options: ContentGenerationOptions): Promise<GeneratedContentResponse> {
    try {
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
            content: options.prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1500
      });

      const generatedContent = JSON.parse(response.choices[0].message.content || '{}');

      return {
        title: generatedContent.title,
        body: generatedContent.body,
        hashtags: generatedContent.hashtags || [],
        visualConcept: generatedContent.visualConcept,
        callToAction: generatedContent.callToAction,
        researchInsights: generatedContent.researchInsights
      };
    } catch (error) {
      console.error("Error generating content with OpenAI:", error);
      throw new Error("Failed to generate content");
    }
  }

  async analyzePerformance(contentText: string, metrics: any): Promise<{
    insights: string[];
    recommendations: string[];
    optimizationSuggestions: string[];
  }> {
    try {
      const prompt = `Analyze this social media content performance and provide insights:

      Content: ${contentText}
      Metrics: ${JSON.stringify(metrics)}
      
      Provide analysis in JSON format with insights, recommendations, and optimization suggestions for StorkForce's Caribbean talent recruitment focus.`;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are a performance analytics expert for StorkForce recruitment agency. Analyze content performance and provide actionable insights."
          },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3
      });

      return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
      console.error("Error analyzing performance:", error);
      throw new Error("Failed to analyze performance");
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

  async generateImage(prompt: string): Promise<{ url: string }> {
    try {
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      });

      return { url: response.data[0].url || "" };
    } catch (error) {
      console.error("Error generating image:", error);
      throw new Error("Failed to generate image");
    }
  }

  async optimizeContent(
    originalContent: string, 
    platform: string, 
    targetMetric: 'engagement' | 'conversion' | 'reach'
  ): Promise<GeneratedContentResponse> {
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
}

export const openaiService = new OpenAIService();
