import Header from "@/components/Header";
import AgentControlCenter from "@/components/AgentControlCenter";
import ContentGenerationWorkspace from "@/components/ContentGenerationWorkspace";
import CampaignOrchestration from "@/components/CampaignOrchestration";
import PerformanceAnalytics from "@/components/PerformanceAnalytics";
import AutomationWorkflows from "@/components/AutomationWorkflows";
import BrandIntelligenceMonitor from "@/components/BrandIntelligenceMonitor";
import ContentCalendar from "@/components/ContentCalendar";
import ABTestingLab from "@/components/ABTestingLab";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  // Mock user ID for demo - in real app this would come from auth
  const userId = "demo-user-id";

  const { data: dashboardMetrics, isLoading } = useQuery({
    queryKey: ['/api/dashboard/metrics', { userId }],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-quantum-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading Quantum AI Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Agent Status Overview */}
        <div className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Active Campaigns */}
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-quantum-blue/20 flex items-center justify-center">
                    <i className="fas fa-rocket text-quantum-blue text-xl"></i>
                  </div>
                  <span className="text-quantum-blue text-sm font-medium">
                    {dashboardMetrics?.activeCampaigns > 0 ? `+${dashboardMetrics.activeCampaigns}` : '0'} active
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1" data-testid="metric-active-campaigns">
                  {dashboardMetrics?.activeCampaigns || 0}
                </h3>
                <p className="text-gray-400 text-sm">Active Campaigns</p>
              </CardContent>
            </Card>

            {/* Generated Content */}
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-caribbean-teal/20 flex items-center justify-center">
                    <i className="fas fa-edit text-caribbean-teal text-xl"></i>
                  </div>
                  <span className="text-caribbean-teal text-sm font-medium">
                    +{Math.floor((dashboardMetrics?.generatedContent || 0) * 0.1)} today
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1" data-testid="metric-generated-content">
                  {dashboardMetrics?.generatedContent || 0}
                </h3>
                <p className="text-gray-400 text-sm">Posts Generated</p>
              </CardContent>
            </Card>

            {/* Lead Conversion */}
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-coral-pink/20 flex items-center justify-center">
                    <i className="fas fa-users text-coral-pink text-xl"></i>
                  </div>
                  <span className="text-coral-pink text-sm font-medium">
                    {dashboardMetrics?.conversionRate ? `${dashboardMetrics.conversionRate.toFixed(1)}%` : '0%'} CTR
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1" data-testid="metric-qualified-leads">
                  {dashboardMetrics?.qualifiedLeads || 0}
                </h3>
                <p className="text-gray-400 text-sm">Qualified Leads</p>
              </CardContent>
            </Card>

            {/* AI Performance Score */}
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-quantum-purple/20 flex items-center justify-center">
                    <i className="fas fa-brain text-quantum-purple text-xl"></i>
                  </div>
                  <span className="text-quantum-purple text-sm font-medium">Optimal</span>
                </div>
                <h3 className="text-2xl font-bold mb-1" data-testid="metric-ai-performance">
                  {dashboardMetrics?.aiPerformance || 94.7}%
                </h3>
                <p className="text-gray-400 text-sm">AI Performance</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column: Agent Control & Campaign Management */}
          <div className="xl:col-span-2 space-y-6">
            <AgentControlCenter userId={userId} />
            <ContentGenerationWorkspace userId={userId} />
            <CampaignOrchestration userId={userId} />
            <ContentCalendar userId={userId} />
            <ABTestingLab userId={userId} />
          </div>

          {/* Right Column: Analytics & Intelligence */}
          <div className="space-y-6">
            <PerformanceAnalytics userId={userId} metrics={dashboardMetrics} />
            <BrandIntelligenceMonitor userId={userId} />
            <AutomationWorkflows userId={userId} />
          </div>
        </div>

        {/* Additional Features Section */}
        <div className="mt-8">
          <Card className="glass-effect border-white/10">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-8">Quantum-Level Intelligence Features</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Chain-of-Thought Processing */}
                <div className="text-center p-6 rounded-xl bg-gradient-to-b from-quantum-purple/20 to-transparent border border-quantum-purple/30">
                  <div className="w-full h-32 bg-gradient-to-br from-quantum-purple/20 to-caribbean-teal/10 rounded-lg mb-4 flex items-center justify-center">
                    <i className="fas fa-brain text-4xl text-quantum-purple"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Chain-of-Thought</h3>
                  <p className="text-gray-400 text-sm">Advanced reasoning for complex content decisions</p>
                </div>

                {/* Multi-Modal Generation */}
                <div className="text-center p-6 rounded-xl bg-gradient-to-b from-quantum-blue/20 to-transparent border border-quantum-blue/30">
                  <div className="w-full h-32 bg-gradient-to-br from-quantum-blue/20 to-caribbean-teal/10 rounded-lg mb-4 flex items-center justify-center">
                    <i className="fas fa-magic text-4xl text-quantum-blue"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Multi-Modal Content</h3>
                  <p className="text-gray-400 text-sm">Text, images, video scripts, and interactive content</p>
                </div>

                {/* Predictive Analytics */}
                <div className="text-center p-6 rounded-xl bg-gradient-to-b from-caribbean-teal/20 to-transparent border border-caribbean-teal/30">
                  <div className="w-full h-32 bg-gradient-to-br from-caribbean-teal/20 to-coral-pink/10 rounded-lg mb-4 flex items-center justify-center">
                    <i className="fas fa-chart-line text-4xl text-caribbean-teal"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Predictive Modeling</h3>
                  <p className="text-gray-400 text-sm">ML-powered performance prediction and optimization</p>
                </div>

                {/* Audience Psychology */}
                <div className="text-center p-6 rounded-xl bg-gradient-to-b from-coral-pink/20 to-transparent border border-coral-pink/30">
                  <div className="w-full h-32 bg-gradient-to-br from-coral-pink/20 to-quantum-purple/10 rounded-lg mb-4 flex items-center justify-center">
                    <i className="fas fa-users text-4xl text-coral-pink"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Psychological Profiling</h3>
                  <p className="text-gray-400 text-sm">Dynamic audience segmentation and persuasion mapping</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 glass-effect">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-quantum-blue to-caribbean-teal flex items-center justify-center">
                <i className="fas fa-robot text-white text-sm"></i>
              </div>
              <p className="text-gray-400 text-sm">Powered by StorkForce AI Agent Technology</p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>API Rate: <span className="text-quantum-blue" data-testid="api-rate-limit">47/100</span></span>
              <span>Uptime: <span className="text-green-400" data-testid="system-uptime">99.9%</span></span>
              <span>Last Updated: <span data-testid="last-update">2 min ago</span></span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
