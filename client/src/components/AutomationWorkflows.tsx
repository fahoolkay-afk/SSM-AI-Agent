import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

interface AutomationWorkflowsProps {
  userId: string;
}

export default function AutomationWorkflows({ userId }: AutomationWorkflowsProps) {
  const { data: workflows, isLoading } = useQuery({
    queryKey: ['/api/automation/workflows', { userId }],
    refetchInterval: 30000,
  });

  const integrations = [
    { 
      name: "OpenAI GPT-4", 
      icon: "fas fa-plug", 
      status: "Connected",
      statusColor: "green-400"
    },
    { 
      name: "SerpAPI Research", 
      icon: "fas fa-search", 
      status: "Connected",
      statusColor: "green-400"
    },
    { 
      name: "n8n Workflow", 
      icon: "fas fa-share-alt", 
      status: "Connected",
      statusColor: "green-400"
    },
    { 
      name: "DALL-E 3", 
      icon: "fas fa-image", 
      status: "Rate Limited",
      statusColor: "yellow-400"
    }
  ];

  const handleLaunchCampaign = () => {
    console.log("Launching campaign...");
  };

  const handleGenerateContent = () => {
    console.log("Generating content...");
  };

  const handleExportData = () => {
    console.log("Exporting data...");
  };

  const handleConfigureAgent = () => {
    console.log("Configuring agent...");
  };

  return (
    <div className="space-y-6">
      {/* Active Workflow */}
      <Card className="glass-effect border-white/10" data-testid="automation-workflows">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-6">Automation Workflows</h2>

          <div className="p-6 rounded-xl bg-gradient-to-r from-quantum-purple/10 to-coral-pink/10 border border-white/5 mb-6">
            <h3 className="font-semibold mb-4">Active Workflow: "Client Acquisition Pipeline"</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-quantum-blue flex items-center justify-center text-white text-sm font-bold">1</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Trigger: LinkedIn post published</p>
                  <p className="text-xs text-gray-400">Auto-detect high-engagement posts</p>
                </div>
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
              </div>

              <div className="ml-4 border-l-2 border-gray-600 h-6"></div>

              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-caribbean-teal flex items-center justify-center text-white text-sm font-bold">2</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Action: Generate follow-up email sequence</p>
                  <p className="text-xs text-gray-400">Personalized based on engagement type</p>
                </div>
                <div className="w-3 h-3 rounded-full bg-quantum-blue animate-pulse"></div>
              </div>

              <div className="ml-4 border-l-2 border-gray-600 h-6"></div>

              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-coral-pink flex items-center justify-center text-white text-sm font-bold">3</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Outcome: Schedule CRM follow-up</p>
                  <p className="text-xs text-gray-400">Integrate with HubSpot automation</p>
                </div>
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              </div>
            </div>
          </div>

          {/* Workflow Performance */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg glass-effect border border-white/5">
              <h4 className="font-medium text-sm mb-2">Workflow Triggers</h4>
              <p className="text-2xl font-bold text-quantum-blue" data-testid="workflow-triggers">47</p>
              <p className="text-xs text-gray-400">This week</p>
            </div>

            <div className="p-4 rounded-lg glass-effect border border-white/5">
              <h4 className="font-medium text-sm mb-2">Success Rate</h4>
              <p className="text-2xl font-bold text-caribbean-teal" data-testid="workflow-success-rate">94.3%</p>
              <p className="text-xs text-gray-400">Avg completion</p>
            </div>
          </div>

          {/* API Endpoints */}
          <div className="p-4 rounded-lg glass-effect border border-white/5">
            <h3 className="font-medium mb-3">API Endpoints Status</h3>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">POST /api/v1/generate-content</span>
                <span className="text-green-400">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">GET /api/v1/performance-metrics</span>
                <span className="text-green-400">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">POST /api/v1/webhook/campaign-trigger</span>
                <span className="text-green-400">Active</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Integration Health */}
      <Card className="glass-effect border-white/10" data-testid="integration-health">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-6">Integration Health</h2>

          <div className="space-y-4">
            {integrations.map((integration) => (
              <div 
                key={integration.name}
                className="flex items-center justify-between p-3 rounded-lg glass-effect"
                data-testid={`integration-${integration.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg bg-${integration.statusColor}/20 flex items-center justify-center`}>
                    <i className={`${integration.icon} text-${integration.statusColor} text-sm`}></i>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{integration.name}</p>
                    <p className="text-xs text-gray-400">{integration.status}</p>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full bg-${integration.statusColor} animate-pulse`}></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="glass-effect border-white/10" data-testid="quick-actions">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-6">Quick Actions</h2>

          <div className="grid grid-cols-1 gap-3">
            <Button 
              onClick={handleLaunchCampaign}
              className="p-4 rounded-xl bg-gradient-to-r from-quantum-blue/20 to-caribbean-teal/20 border border-quantum-blue/30 hover:border-quantum-blue/50 transition-all group text-left"
              data-testid="button-launch-campaign"
            >
              <div className="flex items-center space-x-3">
                <i className="fas fa-rocket text-quantum-blue group-hover:scale-110 transition-transform"></i>
                <div>
                  <p className="font-medium">Launch Campaign</p>
                  <p className="text-xs text-gray-400">Start new multi-platform campaign</p>
                </div>
              </div>
            </Button>

            <Button 
              onClick={handleGenerateContent}
              className="p-4 rounded-xl bg-gradient-to-r from-coral-pink/20 to-quantum-purple/20 border border-coral-pink/30 hover:border-coral-pink/50 transition-all group text-left"
              data-testid="button-generate-content"
            >
              <div className="flex items-center space-x-3">
                <i className="fas fa-magic text-coral-pink group-hover:scale-110 transition-transform"></i>
                <div>
                  <p className="font-medium">Generate Content</p>
                  <p className="text-xs text-gray-400">Create posts with AI</p>
                </div>
              </div>
            </Button>

            <Button 
              onClick={handleExportData}
              className="p-4 rounded-xl bg-gradient-to-r from-caribbean-teal/20 to-quantum-blue/20 border border-caribbean-teal/30 hover:border-caribbean-teal/50 transition-all group text-left"
              data-testid="button-export-data"
            >
              <div className="flex items-center space-x-3">
                <i className="fas fa-download text-caribbean-teal group-hover:scale-110 transition-transform"></i>
                <div>
                  <p className="font-medium">Export Data</p>
                  <p className="text-xs text-gray-400">Download performance reports</p>
                </div>
              </div>
            </Button>

            <Button 
              onClick={handleConfigureAgent}
              className="p-4 rounded-xl bg-gradient-to-r from-quantum-purple/20 to-coral-pink/20 border border-quantum-purple/30 hover:border-quantum-purple/50 transition-all group text-left"
              data-testid="button-configure-agent"
            >
              <div className="flex items-center space-x-3">
                <i className="fas fa-cog text-quantum-purple group-hover:scale-110 transition-transform"></i>
                <div>
                  <p className="font-medium">Configure Agent</p>
                  <p className="text-xs text-gray-400">Adjust AI parameters</p>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
