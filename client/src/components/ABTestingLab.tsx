import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

interface ABTestingLabProps {
  userId: string;
}

export default function ABTestingLab({ userId }: ABTestingLabProps) {
  const { data: abTests, isLoading } = useQuery({
    queryKey: ['/api/ab-tests'],
    refetchInterval: 30000,
  });

  // Sample A/B test data for demonstration
  const sampleTests = [
    {
      id: "1",
      title: "Hook Optimization: \"Cost Savings vs. Efficiency\"",
      description: "Testing two approaches for LinkedIn client acquisition",
      winnerLift: 23,
      versionA: {
        content: "Your hiring costs are bleeding your profits. Here's how Caribbean talent fixes it...",
        ctr: 4.2
      },
      versionB: {
        content: "Increase efficiency with our Caribbean remote team solutions...",
        ctr: 3.4
      },
      isWinner: true
    }
  ];

  const tests = abTests && abTests.length > 0 ? abTests : sampleTests;

  const handleCreateTest = () => {
    console.log("Creating new A/B test...");
  };

  const handleAnalyzeResults = () => {
    console.log("Analyzing A/B test results...");
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="ab-testing-lab">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">A/B Testing Laboratory</h2>
          <Button
            onClick={handleCreateTest}
            className="px-4 py-2 bg-quantum-purple/20 text-quantum-purple border border-quantum-purple/30 hover:bg-quantum-purple/30 transition-colors"
            data-testid="button-create-ab-test"
          >
            <i className="fas fa-plus mr-2"></i>New Test
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-2 border-quantum-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading A/B tests...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tests.map((test, index) => (
              <div 
                key={test.id || index}
                className="p-6 rounded-xl bg-gradient-to-r from-coral-pink/10 to-quantum-purple/10 border border-white/5"
                data-testid={`ab-test-${index}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{test.title}</h3>
                    <p className="text-gray-400 text-sm">{test.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-coral-pink" data-testid={`winner-lift-${index}`}>
                      +{test.winnerLift}%
                    </span>
                    <p className="text-xs text-gray-400">Winner CTR</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`p-4 rounded-lg glass-effect border ${
                    test.isWinner && test.versionA.ctr > test.versionB.ctr 
                      ? 'border-green-500/30' 
                      : 'border-gray-600/30'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">
                        Version A {test.isWinner && test.versionA.ctr > test.versionB.ctr && '- Winner'}
                      </span>
                      <span className={`text-sm ${
                        test.isWinner && test.versionA.ctr > test.versionB.ctr 
                          ? 'text-green-400' 
                          : 'text-gray-400'
                      }`} data-testid={`version-a-ctr-${index}`}>
                        {test.versionA.ctr}% CTR
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm italic">"{test.versionA.content}"</p>
                  </div>

                  <div className={`p-4 rounded-lg glass-effect border ${
                    test.isWinner && test.versionB.ctr > test.versionA.ctr 
                      ? 'border-green-500/30' 
                      : 'border-gray-600/30'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">
                        Version B {test.isWinner && test.versionB.ctr > test.versionA.ctr && '- Winner'}
                      </span>
                      <span className={`text-sm ${
                        test.isWinner && test.versionB.ctr > test.versionA.ctr 
                          ? 'text-green-400' 
                          : 'text-gray-400'
                      }`} data-testid={`version-b-ctr-${index}`}>
                        {test.versionB.ctr}% CTR
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm italic">"{test.versionB.content}"</p>
                  </div>
                </div>

                {/* Test Actions */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>
                      <i className="fas fa-eye mr-1"></i>
                      Statistical Significance: 95%+
                    </span>
                    <span>
                      <i className="fas fa-calendar mr-1"></i>
                      Running for 7 days
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={handleAnalyzeResults}
                      className="px-3 py-1 bg-quantum-blue/20 text-quantum-blue border border-quantum-blue/30 hover:bg-quantum-blue/30 transition-colors text-sm"
                      data-testid={`button-analyze-${index}`}
                    >
                      Analyze
                    </Button>
                    <Button
                      className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-colors text-sm"
                      data-testid={`button-implement-winner-${index}`}
                    >
                      Implement Winner
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {tests.length === 0 && (
              <div className="text-center py-8">
                <i className="fas fa-flask text-4xl text-gray-500 mb-4"></i>
                <p className="text-gray-400 mb-4">No A/B tests running</p>
                <Button 
                  onClick={handleCreateTest}
                  className="bg-quantum-purple/20 text-quantum-purple border border-quantum-purple/30 hover:bg-quantum-purple/30"
                >
                  Create Your First A/B Test
                </Button>
              </div>
            )}
          </div>
        )}

        {/* A/B Testing Insights */}
        <div className="mt-6 p-4 rounded-lg glass-effect border border-white/5">
          <h3 className="font-medium mb-3 text-quantum-blue">Testing Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <p className="text-2xl font-bold text-quantum-blue">15%</p>
              <p className="text-gray-400">Avg Improvement</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-caribbean-teal">95%</p>
              <p className="text-gray-400">Confidence Level</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-coral-pink">12</p>
              <p className="text-gray-400">Tests Completed</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
