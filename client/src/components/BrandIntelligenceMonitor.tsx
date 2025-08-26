import { Card, CardContent } from "@/components/ui/card";
import type { BrandInsight } from "@/types";

interface BrandIntelligenceMonitorProps {
  userId: string;
}

export default function BrandIntelligenceMonitor({ userId }: BrandIntelligenceMonitorProps) {
  const brandInsights: BrandInsight[] = [
    {
      metric: "Brand Voice Alignment",
      score: 96,
      status: "excellent",
      description: "Caribbean hospitality tone detected"
    },
    {
      metric: "EST Timezone Messaging",
      score: 100,
      status: "excellent", 
      description: "Consistently highlighting time alignment"
    },
    {
      metric: "ROI Focus",
      score: 89,
      status: "good",
      description: "Cost savings emphasis in client content"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'green-400';
      case 'good':
        return 'quantum-blue';
      case 'needs_improvement':
        return 'coral-pink';
      default:
        return 'gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'fas fa-check';
      case 'good':
        return 'fas fa-globe';
      case 'needs_improvement':
        return 'fas fa-chart-line';
      default:
        return 'fas fa-info';
    }
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="brand-intelligence-monitor">
      <CardContent className="p-6">
        <h2 className="text-xl font-bold mb-6">Brand Intelligence Monitor</h2>

        {/* Brand Voice Consistency */}
        <div className="space-y-4">
          {brandInsights.map((insight, index) => {
            const statusColor = getStatusColor(insight.status);
            const statusIcon = getStatusIcon(insight.status);
            
            return (
              <div 
                key={insight.metric}
                className={`flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-${statusColor}/10 to-${statusColor === 'green-400' ? 'green-400' : statusColor}/5 border border-${statusColor}/20`}
                data-testid={`brand-insight-${index}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg bg-${statusColor}/20 flex items-center justify-center`}>
                    <i className={`${statusIcon} text-${statusColor}`}></i>
                  </div>
                  <div>
                    <h3 className="font-medium">{insight.metric}</h3>
                    <p className="text-gray-400 text-sm">{insight.description}</p>
                  </div>
                </div>
                <span className={`text-${statusColor} font-bold`} data-testid={`score-${index}`}>
                  {insight.score}%
                </span>
              </div>
            );
          })}
        </div>

        {/* StorkForce Brand Guidelines Summary */}
        <div className="mt-6 p-4 rounded-lg glass-effect border border-white/5">
          <h3 className="font-medium mb-3 text-quantum-blue">Brand Guidelines Compliance</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Core Message Consistency</span>
              <span className="text-green-400">✓ Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Caribbean Value Proposition</span>
              <span className="text-green-400">✓ Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Cost Savings Emphasis</span>
              <span className="text-quantum-blue">✓ Optimized</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Professional Tone</span>
              <span className="text-green-400">✓ Maintained</span>
            </div>
          </div>
        </div>

        {/* Real-time Brand Monitoring */}
        <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-quantum-purple/5 to-coral-pink/5 border border-white/5">
          <h3 className="font-medium mb-3">Real-time Brand Monitoring</h3>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-300">All content aligns with StorkForce brand voice</p>
              <p className="text-xs text-gray-400">Last checked: 2 minutes ago</p>
            </div>
            <span className="text-green-400 text-sm font-medium">Compliant</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
