import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

interface AgentControlCenterProps {
  userId: string;
}

export default function AgentControlCenter({ userId }: AgentControlCenterProps) {
  const [pipelineSteps] = useState([
    {
      id: 1,
      name: "Calendar Analysis",
      description: "Processing content calendar entries",
      status: "active",
      color: "quantum-blue"
    },
    {
      id: 2,
      name: "Research Enrichment", 
      description: "Gathering real-time data and insights",
      status: "active",
      color: "quantum-blue"
    },
    {
      id: 3,
      name: "Content Generation",
      description: "Creating platform-optimized content",
      status: "pending",
      color: "gray-400"
    }
  ]);

  const [platforms] = useState([
    { name: "LinkedIn", icon: "fab fa-linkedin", status: "Active", color: "blue-400" },
    { name: "Instagram", icon: "fab fa-instagram", status: "Active", color: "pink-400" },
    { name: "Facebook", icon: "fab fa-facebook", status: "Active", color: "blue-500" },
    { name: "TikTok", icon: "fab fa-tiktok", status: "Scheduled", color: "gray-300" }
  ]);

  const [isGenerating, setIsGenerating] = useState(false);

  const handleStartCampaign = () => {
    // In a real app, this would trigger campaign creation API
    console.log("Starting new campaign...");
  };

  const handleConfigure = () => {
    // In a real app, this would open configuration modal
    console.log("Opening configuration...");
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="agent-control-center">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Agent Control Center</h2>
          <div className="flex items-center space-x-3">
            <Button 
              onClick={handleStartCampaign}
              className="px-4 py-2 bg-quantum-blue/20 text-quantum-blue border border-quantum-blue/30 hover:bg-quantum-blue/30 transition-colors"
              data-testid="button-start-campaign"
            >
              <i className="fas fa-play mr-2"></i>Start Campaign
            </Button>
            <Button 
              onClick={handleConfigure}
              className="px-4 py-2 bg-coral-pink/20 text-coral-pink border border-coral-pink/30 hover:bg-coral-pink/30 transition-colors"
              data-testid="button-configure"
            >
              <i className="fas fa-cog mr-2"></i>Configure
            </Button>
          </div>
        </div>

        {/* Automation Workflow Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-quantum-blue mb-3">Content Generation Pipeline</h3>
            
            {/* Pipeline Steps */}
            <div className="space-y-3">
              {pipelineSteps.map((step, index) => (
                <div 
                  key={step.id}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-quantum-purple/10 to-caribbean-teal/10 border border-white/5"
                  data-testid={`pipeline-step-${step.id}`}
                >
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-quantum-blue to-caribbean-teal flex items-center justify-center`}>
                    <span className="text-white text-sm font-bold">{step.id}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{step.name}</h4>
                    <p className="text-gray-400 text-sm">{step.description}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    step.status === 'active' ? 'bg-green-400 animate-pulse' : 
                    step.status === 'processing' ? 'bg-quantum-blue animate-pulse' : 
                    'bg-gray-400'
                  }`}></div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-coral-pink mb-3">Multi-Platform Targeting</h3>
            
            {/* Platform Status */}
            <div className="grid grid-cols-2 gap-3">
              {platforms.map((platform) => (
                <div 
                  key={platform.name}
                  className="flex items-center space-x-3 p-3 rounded-lg glass-effect border border-white/5"
                  data-testid={`platform-${platform.name.toLowerCase()}`}
                >
                  <i className={`${platform.icon} text-${platform.color}`}></i>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{platform.name}</p>
                    <p className="text-xs text-gray-400">{platform.status}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    platform.status === 'Active' ? 'bg-green-400' : 'bg-yellow-400'
                  }`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
