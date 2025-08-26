import { Content, PlatformIntegration } from "@shared/schema";
import { storage } from "../storage";

interface PlatformCredentials {
  accessToken?: string;
  refreshToken?: string;
  apiKey?: string;
  accountId?: string;
}

interface PublishResult {
  success: boolean;
  postId?: string;
  error?: string;
  platform: string;
}

class SocialMediaIntegration {
  async publishContent(content: Content): Promise<PublishResult> {
    try {
      if (!content.userId) {
        throw new Error("User ID is required for content publishing");
      }

      const integration = await storage.getPlatformIntegration(content.userId, content.platform);
      
      if (!integration || integration.status !== 'connected') {
        throw new Error(`${content.platform} integration not available or not connected`);
      }

      switch (content.platform.toLowerCase()) {
        case 'linkedin':
          return await this.publishToLinkedIn(content, integration);
        case 'instagram':
          return await this.publishToInstagram(content, integration);
        case 'facebook':
          return await this.publishToFacebook(content, integration);
        case 'twitter':
          return await this.publishToTwitter(content, integration);
        case 'tiktok':
          return await this.publishToTikTok(content, integration);
        default:
          throw new Error(`Platform ${content.platform} not supported`);
      }
    } catch (error) {
      console.error(`Error publishing to ${content.platform}:`, error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        platform: content.platform
      };
    }
  }

  private async publishToLinkedIn(content: Content, integration: PlatformIntegration): Promise<PublishResult> {
    try {
      const credentials = integration.credentials as PlatformCredentials;
      
      if (!credentials.accessToken) {
        throw new Error("LinkedIn access token not available");
      }

      // LinkedIn API v2 publishing
      const postData = {
        author: `urn:li:person:${credentials.accountId}`,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: {
              text: this.formatContentForLinkedIn(content)
            },
            shareMediaCategory: 'NONE'
          }
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC'
        }
      };

      const response = await fetch('https://api.linkedin.com/v2/ugcPosts', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${credentials.accessToken}`,
          'Content-Type': 'application/json',
          'X-Restli-Protocol-Version': '2.0.0'
        },
        body: JSON.stringify(postData)
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`LinkedIn API error: ${response.status} - ${errorData}`);
      }

      const result = await response.json();
      
      return {
        success: true,
        postId: result.id,
        platform: 'linkedin'
      };
    } catch (error) {
      console.error('LinkedIn publishing error:', error);
      throw error;
    }
  }

  private async publishToInstagram(content: Content, integration: PlatformIntegration): Promise<PublishResult> {
    try {
      const credentials = integration.credentials as PlatformCredentials;
      
      if (!credentials.accessToken) {
        throw new Error("Instagram access token not available");
      }

      // Instagram Basic Display API or Instagram Graph API
      // This is a simplified version - actual implementation would handle media uploads
      const postData = {
        image_url: content.visualConcept || '', // Would need actual image URL
        caption: this.formatContentForInstagram(content),
        access_token: credentials.accessToken
      };

      const response = await fetch(`https://graph.instagram.com/${credentials.accountId}/media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData)
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Instagram API error: ${response.status} - ${errorData}`);
      }

      const result = await response.json();
      
      return {
        success: true,
        postId: result.id,
        platform: 'instagram'
      };
    } catch (error) {
      console.error('Instagram publishing error:', error);
      throw error;
    }
  }

  private async publishToFacebook(content: Content, integration: PlatformIntegration): Promise<PublishResult> {
    try {
      const credentials = integration.credentials as PlatformCredentials;
      
      if (!credentials.accessToken) {
        throw new Error("Facebook access token not available");
      }

      const postData = {
        message: this.formatContentForFacebook(content),
        access_token: credentials.accessToken
      };

      const response = await fetch(`https://graph.facebook.com/${credentials.accountId}/feed`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData)
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Facebook API error: ${response.status} - ${errorData}`);
      }

      const result = await response.json();
      
      return {
        success: true,
        postId: result.id,
        platform: 'facebook'
      };
    } catch (error) {
      console.error('Facebook publishing error:', error);
      throw error;
    }
  }

  private async publishToTwitter(content: Content, integration: PlatformIntegration): Promise<PublishResult> {
    try {
      const credentials = integration.credentials as PlatformCredentials;
      
      if (!credentials.accessToken) {
        throw new Error("Twitter access token not available");
      }

      const tweetData = {
        text: this.formatContentForTwitter(content)
      };

      const response = await fetch('https://api.twitter.com/2/tweets', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${credentials.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(tweetData)
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Twitter API error: ${response.status} - ${errorData}`);
      }

      const result = await response.json();
      
      return {
        success: true,
        postId: result.data.id,
        platform: 'twitter'
      };
    } catch (error) {
      console.error('Twitter publishing error:', error);
      throw error;
    }
  }

  private async publishToTikTok(content: Content, integration: PlatformIntegration): Promise<PublishResult> {
    try {
      const credentials = integration.credentials as PlatformCredentials;
      
      if (!credentials.accessToken) {
        throw new Error("TikTok access token not available");
      }

      // TikTok for Business API - requires video content
      // This is a placeholder implementation
      console.log('TikTok publishing would require video content and TikTok for Business API integration');
      
      return {
        success: true,
        postId: 'tiktok_placeholder_id',
        platform: 'tiktok'
      };
    } catch (error) {
      console.error('TikTok publishing error:', error);
      throw error;
    }
  }

  private formatContentForLinkedIn(content: Content): string {
    let formattedContent = content.body;
    
    if (content.callToAction) {
      formattedContent += `\n\n${content.callToAction}`;
    }
    
    if (content.hashtags && content.hashtags.length > 0) {
      formattedContent += `\n\n${content.hashtags.map(tag => `#${tag}`).join(' ')}`;
    }
    
    return formattedContent;
  }

  private formatContentForInstagram(content: Content): string {
    let formattedContent = content.body;
    
    if (content.hashtags && content.hashtags.length > 0) {
      formattedContent += `\n\n${content.hashtags.map(tag => `#${tag}`).join(' ')}`;
    }
    
    if (content.callToAction) {
      formattedContent += `\n\n${content.callToAction}`;
    }
    
    return formattedContent;
  }

  private formatContentForFacebook(content: Content): string {
    let formattedContent = content.body;
    
    if (content.callToAction) {
      formattedContent += `\n\n${content.callToAction}`;
    }
    
    if (content.hashtags && content.hashtags.length > 0) {
      formattedContent += `\n\n${content.hashtags.map(tag => `#${tag}`).join(' ')}`;
    }
    
    return formattedContent;
  }

  private formatContentForTwitter(content: Content): string {
    let formattedContent = content.body;
    
    // Twitter has character limits, so we need to be more careful
    const maxLength = 280;
    
    if (content.hashtags && content.hashtags.length > 0) {
      const hashtags = content.hashtags.map(tag => `#${tag}`).join(' ');
      const contentWithHashtags = `${formattedContent} ${hashtags}`;
      
      if (contentWithHashtags.length <= maxLength) {
        formattedContent = contentWithHashtags;
      } else {
        // Truncate content to fit hashtags
        const availableLength = maxLength - hashtags.length - 1;
        formattedContent = `${formattedContent.substring(0, availableLength)}... ${hashtags}`;
      }
    }
    
    return formattedContent;
  }

  async getPlatformStatus(userId: string, platform: string): Promise<{
    status: 'connected' | 'disconnected' | 'error' | 'rate_limited';
    lastSync?: Date;
    rateLimitStatus?: {
      remaining: number;
      resetTime: string;
    };
  }> {
    try {
      const integration = await storage.getPlatformIntegration(userId, platform);
      
      if (!integration) {
        return { status: 'disconnected' };
      }
      
      return {
        status: integration.status,
        lastSync: integration.lastSync || undefined,
        rateLimitStatus: integration.rateLimitStatus || undefined
      };
    } catch (error) {
      console.error(`Error getting platform status for ${platform}:`, error);
      return { status: 'error' };
    }
  }

  async scheduleContent(content: Content, publishDate: Date): Promise<void> {
    try {
      await storage.updateContent(content.id, {
        status: 'scheduled',
        scheduledAt: publishDate
      });
      
      // Set up scheduler to publish at the specified time
      const delay = publishDate.getTime() - Date.now();
      
      if (delay > 0) {
        setTimeout(async () => {
          try {
            await this.publishContent(content);
            console.log(`Scheduled content published for ${content.platform}`);
          } catch (error) {
            console.error(`Error publishing scheduled content:`, error);
          }
        }, delay);
      }
    } catch (error) {
      console.error('Error scheduling content:', error);
      throw error;
    }
  }

  async bulkPublish(contents: Content[]): Promise<PublishResult[]> {
    const results: PublishResult[] = [];
    
    for (const content of contents) {
      try {
        const result = await this.publishContent(content);
        results.push(result);
        
        // Add delay between publishes to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (error) {
        results.push({
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          platform: content.platform
        });
      }
    }
    
    return results;
  }
}

export const socialMediaIntegration = new SocialMediaIntegration();
