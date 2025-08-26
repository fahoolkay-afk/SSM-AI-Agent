import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { DashboardMetrics } from "@/types";

interface PerformanceAnalyticsProps {
  userId: string;
  metrics?: DashboardMetrics;
}

export default function PerformanceAnalytics({ userId, metrics }: PerformanceAnalyticsProps) {
  const platformPerformance = [
    { 
      name: "LinkedIn", 
      icon: "fab fa-linkedin", 
      color: "blue-400", 
      engagementRate: 8.2,
      percentage: 82
    },
    { 
      name: "Instagram", 
      icon: "fab fa-instagram", 
      color: "pink-400", 
      engagementRate: 6.7,
      percentage: 67
    },
    { 
      name: "Facebook", 
      icon: "fab fa-facebook", 
      color: "blue-500", 
      engagementRate: 5.4,
      percentage: 54
    }
  ];

  const funnelData = {
    impressions: metrics?.totalImpressions || 24567,
    clicks: metrics?.totalClicks || 1847,
    qualifiedLeads: metrics?.qualifiedLeads || 342,
    conversions: metrics?.totalConversions || 67,
    conversionRate: metrics?.conversionRate || 19.6
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="performance-analytics">
      <CardContent className="p-6">
        <h2 className="text-xl font-bold mb-6">Real-Time Performance</h2>

        {/* Performance Chart Area */}
        <div className="h-48 bg-gradient-to-br from-quantum-purple/5 to-caribbean-teal/5 rounded-xl border border-white/5 p-4 mb-6 relative overflow-hidden">
          {/* Simulated chart background */}
          <div className="absolute inset-0 bg-gradient-to-t from-quantum-dark/80 to-transparent rounded-lg"></div>
          <div className="absolute bottom-4 left-4 right-4 z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-quantum-blue" data-testid="engagement-rate">
                  +47%
                </p>
                <p className="text-sm text-gray-300">Engagement Rate</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-caribbean-teal" data-testid="leads-today">
                  {Math.floor((funnelData.qualifiedLeads * 0.5))}
                </p>
                <p className="text-sm text-gray-300">Leads Today</p>
              </div>
            </div>
          </div>
          {/* Decorative chart visualization */}
          <div className="absolute inset-4 flex items-end justify-between opacity-30">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i}
                className="bg-gradient-to-t from-quantum-blue to-caribbean-teal rounded-t"
                style={{ 
                  height: `${20 + (i * 10) + Math.random() * 20}%`,
                  width: '8%'
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Platform Performance */}
        <div className="space-y-3 mb-6">
          {platformPerformance.map((platform) => (
            <div 
              key={platform.name}
              className="flex items-center justify-between p-3 rounded-lg glass-effect"
              data-testid={`platform-performance-${platform.name.toLowerCase()}`}
            >
              <div className="flex items-center space-x-3">
                <i className={`${platform.icon} text-${platform.color}`}></i>
                <span className="font-medium">{platform.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">{platform.engagementRate}% ER</span>
                <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-quantum-blue to-caribbean-teal rounded-full"
                    style={{ width: `${platform.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lead Generation Funnel */}
        <div className="border-t border-white/10 pt-6">
          <h3 className="text-lg font-bold mb-4">Lead Generation Funnel</h3>
          
          <div className="space-y-4">
            <div className="relative">
              <div className="flex items-center justify-between p-4 rounded-lg bg-quantum-blue/10 border border-quantum-blue/30">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-eye text-quantum-blue"></i>
                  <span className="font-medium">Impressions</span>
                </div>
                <span className="text-xl font-bold text-quantum-blue" data-testid="funnel-impressions">
                  {funnelData.impressions.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-between p-4 rounded-lg bg-caribbean-teal/10 border border-caribbean-teal/30">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-mouse-pointer text-caribbean-teal"></i>
                  <span className="font-medium">Clicks</span>
                </div>
                <span className="text-xl font-bold text-caribbean-teal" data-testid="funnel-clicks">
                  {funnelData.clicks.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center justify-between p-4 rounded-lg bg-coral-pink/10 border border-coral-pink/30">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-user-plus text-coral-pink"></i>
                  <span className="font-medium">Qualified Leads</span>
                </div>
                <span className="text-xl font-bold text-coral-pink" data-testid="funnel-qualified-leads">
                  {funnelData.qualifiedLeads}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-quantum-purple/10 border border-quantum-purple/30">
              <div className="flex items-center space-x-3">
                <i className="fas fa-handshake text-quantum-purple"></i>
                <span className="font-medium">Conversions</span>
              </div>
              <span className="text-xl font-bold text-quantum-purple" data-testid="funnel-conversions">
                {funnelData.conversions}
              </span>
            </div>
          </div>

          {/* Conversion Rate */}
          <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-quantum-blue/5 to-caribbean-teal/5 border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Overall Conversion Rate</span>
              <span className="text-lg font-bold text-quantum-blue" data-testid="conversion-rate">
                {funnelData.conversionRate}%
              </span>
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-quantum-blue to-caribbean-teal rounded-full animate-pulse"
                style={{ width: `${Math.min(funnelData.conversionRate * 4, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-400 mt-2">Industry average: 12.3%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
