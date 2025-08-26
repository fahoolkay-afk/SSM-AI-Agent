import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

interface CampaignOrchestrationProps {
  userId: string;
}

export default function CampaignOrchestration({ userId }: CampaignOrchestrationProps) {
  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['/api/campaigns', { userId }],
    refetchInterval: 30000,
  });

  const activeCampaigns = campaigns?.filter(campaign => campaign.status === 'active') || [];

  const handleCreateCampaign = () => {
    console.log("Creating new campaign...");
  };

  const handleScheduleContent = () => {
    console.log("Scheduling content...");
  };

  const handleViewAnalytics = () => {
    console.log("Viewing analytics...");
  };

  const handleOptimizeContent = () => {
    console.log("Optimizing content...");
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="campaign-orchestration">
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold mb-6">Campaign Orchestration</h2>

        {/* Active Campaigns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {isLoading ? (
            <div className="col-span-2 text-center py-8">
              <div className="w-8 h-8 border-2 border-quantum-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Loading campaigns...</p>
            </div>
          ) : activeCampaigns.length > 0 ? (
            activeCampaigns.map((campaign) => (
              <div 
                key={campaign.id}
                className="p-5 rounded-xl bg-gradient-to-br from-quantum-blue/10 to-transparent border border-quantum-blue/20"
                data-testid={`campaign-${campaign.id}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">{campaign.name}</h3>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    {campaign.status === 'active' ? 'Live' : campaign.status}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Platforms:</span>
                    <span>{campaign.platforms.join(', ') || 'Not specified'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Target:</span>
                    <span>{campaign.targetAudience === 'clients' ? 'US/CA Businesses' : 'Caribbean Professionals'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Performance:</span>
                    <span className="text-quantum-blue">
                      {campaign.performanceScore ? `${campaign.performanceScore}%` : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8">
              <i className="fas fa-rocket text-4xl text-gray-500 mb-4"></i>
              <p className="text-gray-400 mb-4">No active campaigns found</p>
              <Button 
                onClick={handleCreateCampaign}
                className="bg-quantum-blue/20 text-quantum-blue border border-quantum-blue/30 hover:bg-quantum-blue/30"
              >
                Create Your First Campaign
              </Button>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button 
            onClick={handleCreateCampaign}
            className="p-3 rounded-lg bg-quantum-purple/20 text-quantum-purple border border-quantum-purple/30 hover:bg-quantum-purple/30 transition-colors text-center"
            data-testid="button-new-campaign"
          >
            <i className="fas fa-plus mb-2 block"></i>
            <p className="text-sm font-medium">New Campaign</p>
          </Button>

          <Button 
            onClick={handleScheduleContent}
            className="p-3 rounded-lg bg-quantum-blue/20 text-quantum-blue border border-quantum-blue/30 hover:bg-quantum-blue/30 transition-colors text-center"
            data-testid="button-schedule"
          >
            <i className="fas fa-calendar mb-2 block"></i>
            <p className="text-sm font-medium">Schedule</p>
          </Button>

          <Button 
            onClick={handleViewAnalytics}
            className="p-3 rounded-lg bg-caribbean-teal/20 text-caribbean-teal border border-caribbean-teal/30 hover:bg-caribbean-teal/30 transition-colors text-center"
            data-testid="button-analytics"
          >
            <i className="fas fa-chart-line mb-2 block"></i>
            <p className="text-sm font-medium">Analytics</p>
          </Button>

          <Button 
            onClick={handleOptimizeContent}
            className="p-3 rounded-lg bg-coral-pink/20 text-coral-pink border border-coral-pink/30 hover:bg-coral-pink/30 transition-colors text-center"
            data-testid="button-optimize"
          >
            <i className="fas fa-magic mb-2 block"></i>
            <p className="text-sm font-medium">Optimize</p>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
