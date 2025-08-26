import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // In a real app, this would toggle the dark class on document.documentElement
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="glass-effect border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-quantum-blue to-caribbean-teal flex items-center justify-center quantum-glow">
              <i className="fas fa-robot text-white text-lg"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-quantum-blue to-caribbean-teal bg-clip-text text-transparent">
                StorkForce AI Agent
              </h1>
              <p className="text-sm text-gray-400">Autonomous Lead Generation Control Center</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#dashboard" 
              className="text-quantum-blue font-medium hover:text-caribbean-teal transition-colors"
              data-testid="nav-dashboard"
            >
              Dashboard
            </a>
            <a 
              href="#automation" 
              className="text-gray-300 hover:text-quantum-blue transition-colors"
              data-testid="nav-automation"
            >
              Automation
            </a>
            <a 
              href="#analytics" 
              className="text-gray-300 hover:text-quantum-blue transition-colors"
              data-testid="nav-analytics"
            >
              Analytics
            </a>
            <a 
              href="#campaigns" 
              className="text-gray-300 hover:text-quantum-blue transition-colors"
              data-testid="nav-campaigns"
            >
              Campaigns
            </a>
          </nav>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-lg glass-effect border border-white/10 hover:bg-quantum-blue/20 transition-colors"
              data-testid="button-theme-toggle"
            >
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-gray-300`}></i>
            </Button>
            
            {/* Status Indicator */}
            <div className="flex items-center space-x-2 glass-effect rounded-lg px-3 py-2 border border-white/10">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse quantum-glow"></div>
              <span className="text-sm text-gray-300" data-testid="agent-status">Agent Active</span>
            </div>

            {/* Profile */}
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-coral-pink to-quantum-purple hover:scale-105 transition-transform"
              data-testid="button-profile"
            >
              <i className="fas fa-user text-white text-sm"></i>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
