import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import type { GeneratedContent } from "@/types";

interface ContentGenerationWorkspaceProps {
  userId: string;
}

export default function ContentGenerationWorkspace({ userId }: ContentGenerationWorkspaceProps) {
  const [contentType, setContentType] = useState("LinkedIn Professional Post");
  const [targetAudience, setTargetAudience] = useState("clients");
  const [campaignTheme, setCampaignTheme] = useState("");
  const [keyMessage, setKeyMessage] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const generateContentMutation = useMutation({
    mutationFn: api.generateContent,
    onSuccess: (data) => {
      setGeneratedContent(data);
      toast({
        title: "Content Generated Successfully",
        description: "Your AI-powered content is ready for review.",
      });
    },
    onError: (error) => {
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate content",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = () => {
    if (!contentType || !targetAudience || !platform) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    generateContentMutation.mutate({
      contentType,
      targetAudience,
      campaignTheme,
      keyMessage,
      platform,
      userId
    });
  };

  const handleApprove = () => {
    // In a real app, this would save the content
    toast({
      title: "Content Approved",
      description: "Content has been saved to your library.",
    });
  };

  const handleRefine = () => {
    // In a real app, this would open refinement options
    toast({
      title: "Refinement Options",
      description: "Opening content refinement interface...",
    });
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="content-generation-workspace">
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold mb-6">Content Generation Workspace</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Content Type</label>
              <Select value={contentType} onValueChange={setContentType}>
                <SelectTrigger 
                  className="w-full p-3 rounded-lg glass-effect border border-white/20 text-white focus:border-quantum-blue focus:ring-1 focus:ring-quantum-blue"
                  data-testid="select-content-type"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LinkedIn Professional Post">LinkedIn Professional Post</SelectItem>
                  <SelectItem value="Instagram Story Sequence">Instagram Story Sequence</SelectItem>
                  <SelectItem value="Facebook Lead Generation Ad">Facebook Lead Generation Ad</SelectItem>
                  <SelectItem value="TikTok Viral Video Script">TikTok Viral Video Script</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Target Audience</label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={targetAudience === "clients" ? "default" : "ghost"}
                  onClick={() => setTargetAudience("clients")}
                  className={`p-3 rounded-lg font-medium text-sm transition-colors ${
                    targetAudience === "clients" 
                      ? "bg-quantum-blue/20 text-quantum-blue border border-quantum-blue/30" 
                      : "bg-transparent text-gray-400 border border-gray-600 hover:border-caribbean-teal/30 hover:text-caribbean-teal"
                  }`}
                  data-testid="button-audience-clients"
                >
                  US/CA Businesses
                </Button>
                <Button
                  variant={targetAudience === "candidates" ? "default" : "ghost"}
                  onClick={() => setTargetAudience("candidates")}
                  className={`p-3 rounded-lg font-medium text-sm transition-colors ${
                    targetAudience === "candidates" 
                      ? "bg-quantum-blue/20 text-quantum-blue border border-quantum-blue/30" 
                      : "bg-transparent text-gray-400 border border-gray-600 hover:border-caribbean-teal/30 hover:text-caribbean-teal"
                  }`}
                  data-testid="button-audience-candidates"
                >
                  Caribbean Professionals
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Campaign Theme</label>
              <Input 
                type="text" 
                placeholder="e.g., Cost Savings Success Story" 
                value={campaignTheme}
                onChange={(e) => setCampaignTheme(e.target.value)}
                className="w-full p-3 rounded-lg glass-effect border border-white/20 text-white placeholder-gray-400 focus:border-quantum-blue focus:ring-1 focus:ring-quantum-blue"
                data-testid="input-campaign-theme"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Key Message Focus</label>
              <Textarea 
                rows={3} 
                placeholder="Describe the main message or story you want to tell..." 
                value={keyMessage}
                onChange={(e) => setKeyMessage(e.target.value)}
                className="w-full p-3 rounded-lg glass-effect border border-white/20 text-white placeholder-gray-400 focus:border-quantum-blue focus:ring-1 focus:ring-quantum-blue resize-none"
                data-testid="textarea-key-message"
              />
            </div>

            <Button 
              onClick={handleGenerate}
              disabled={generateContentMutation.isPending}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-quantum-blue to-caribbean-teal text-white font-semibold hover:from-quantum-blue/80 hover:to-caribbean-teal/80 transition-all quantum-glow disabled:opacity-50"
              data-testid="button-generate-content"
            >
              {generateContentMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Generating...
                </>
              ) : (
                <>
                  <i className="fas fa-magic mr-2"></i>
                  Generate AI Content
                </>
              )}
            </Button>
          </div>

          {/* Preview Panel */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Live Preview</h3>
            
            <div className="p-6 rounded-xl bg-gradient-to-br from-quantum-dark/60 to-quantum-purple/10 border border-white/10">
              {generatedContent ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-quantum-blue to-caribbean-teal flex items-center justify-center">
                      <i className="fab fa-linkedin text-white"></i>
                    </div>
                    <div>
                      <h4 className="font-medium">StorkForce Recruitment</h4>
                      <p className="text-gray-400 text-xs">Promoted • Sponsored</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {generatedContent.title && (
                      <h4 className="font-semibold text-quantum-blue">{generatedContent.title}</h4>
                    )}
                    
                    <p className="text-gray-200 leading-relaxed text-sm" data-testid="generated-content-body">
                      {generatedContent.body}
                    </p>

                    {generatedContent.callToAction && (
                      <div className="p-3 rounded-lg bg-quantum-blue/20 border border-quantum-blue/30">
                        <p className="text-quantum-blue text-sm font-medium">
                          <i className="fas fa-external-link-alt mr-2"></i>
                          {generatedContent.callToAction}
                        </p>
                      </div>
                    )}

                    {generatedContent.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {generatedContent.hashtags.map((tag, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 glass-effect text-quantum-blue text-xs rounded"
                            data-testid={`hashtag-${index}`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-magic text-4xl text-gray-500 mb-4"></i>
                  <p className="text-gray-400">Generated content will appear here</p>
                </div>
              )}
            </div>

            {/* Generation Controls */}
            {generatedContent && (
              <div className="grid grid-cols-3 gap-3">
                <Button 
                  onClick={handleApprove}
                  className="py-2 px-3 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 text-sm hover:bg-green-500/30 transition-colors"
                  data-testid="button-approve-content"
                >
                  <i className="fas fa-check mr-1"></i>Approve
                </Button>
                <Button 
                  onClick={handleRefine}
                  className="py-2 px-3 rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-sm hover:bg-yellow-500/30 transition-colors"
                  data-testid="button-refine-content"
                >
                  <i className="fas fa-edit mr-1"></i>Refine
                </Button>
                <Button 
                  onClick={handleRegenerate}
                  className="py-2 px-3 rounded-lg bg-quantum-purple/20 text-quantum-purple border border-quantum-purple/30 text-sm hover:bg-quantum-purple/30 transition-colors"
                  data-testid="button-regenerate-content"
                >
                  <i className="fas fa-sync mr-1"></i>Regenerate
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
