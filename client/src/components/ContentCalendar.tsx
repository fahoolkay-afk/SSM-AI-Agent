import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { CalendarDay } from "@/types";

interface ContentCalendarProps {
  userId: string;
}

export default function ContentCalendar({ userId }: ContentCalendarProps) {
  const [selectedView, setSelectedView] = useState<'week' | 'month'>('week');

  // Generate sample calendar data for the current week
  const generateCalendarDays = (): CalendarDay[] => {
    const days: CalendarDay[] = [];
    const startDate = 15; // Starting from day 15 for demo

    for (let i = 0; i < 7; i++) {
      const date = startDate + i;
      const hasContent = Math.random() > 0.3; // 70% chance of having content
      const contentCount = hasContent ? Math.floor(Math.random() * 6) + 1 : 0;
      const isHighEngagement = contentCount >= 5;
      const isEmpty = contentCount === 0;

      days.push({
        date,
        hasContent,
        contentCount,
        isHighEngagement,
        isEmpty
      });
    }

    return days;
  };

  const [calendarDays] = useState<CalendarDay[]>(generateCalendarDays);

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getGradientForDay = (day: CalendarDay) => {
    if (day.isEmpty) return 'from-gray-600 to-gray-700';
    if (day.isHighEngagement) return 'from-coral-pink to-quantum-purple';
    if (day.contentCount >= 3) return 'from-quantum-blue to-caribbean-teal';
    return 'from-caribbean-teal to-coral-pink';
  };

  const handleAddContent = (date: number) => {
    console.log(`Adding content for day ${date}`);
  };

  return (
    <Card className="glass-effect border-white/10" data-testid="content-calendar">
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Intelligent Content Calendar</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant={selectedView === 'week' ? 'default' : 'ghost'}
              onClick={() => setSelectedView('week')}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                selectedView === 'week'
                  ? 'bg-quantum-blue/20 text-quantum-blue border-quantum-blue/30'
                  : 'bg-transparent text-gray-400 border-gray-600 hover:border-quantum-blue/30 hover:text-quantum-blue'
              }`}
              data-testid="button-view-week"
            >
              This Week
            </Button>
            <Button
              variant={selectedView === 'month' ? 'default' : 'ghost'}
              onClick={() => setSelectedView('month')}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                selectedView === 'month'
                  ? 'bg-quantum-blue/20 text-quantum-blue border-quantum-blue/30'
                  : 'bg-transparent text-gray-400 border-gray-600 hover:border-quantum-blue/30 hover:text-quantum-blue'
              }`}
              data-testid="button-view-month"
            >
              This Month
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="overflow-x-auto">
          <div className="grid grid-cols-7 gap-4 mb-4 min-w-full">
            {/* Calendar Headers */}
            {dayNames.map((day, index) => (
              <div 
                key={day}
                className="text-center text-sm font-medium text-gray-400 py-2"
                data-testid={`calendar-header-${index}`}
              >
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {calendarDays.map((day, index) => (
              <div
                key={`day-${day.date}`}
                className={`group min-h-24 p-2 rounded-lg border border-white/10 hover:border-quantum-blue/30 transition-colors cursor-pointer ${
                  day.isHighEngagement ? 'bg-quantum-blue/10' : ''
                }`}
                onClick={() => !day.isEmpty && console.log(`Selected day ${day.date}`)}
                data-testid={`calendar-day-${day.date}`}
              >
                <div className={`text-sm font-medium mb-2 ${
                  day.isHighEngagement ? 'text-quantum-blue' : 'text-white'
                }`}>
                  {day.date}
                </div>
                
                {day.hasContent ? (
                  <div className="space-y-1">
                    <div className={`w-full h-1 bg-gradient-to-r ${getGradientForDay(day)} rounded-full`}></div>
                    <p className={`text-xs ${
                      day.isHighEngagement ? 'text-quantum-blue' : 'text-gray-400'
                    }`}>
                      {day.contentCount} post{day.contentCount !== 1 ? 's' : ''} 
                      {day.isHighEngagement ? ' - High Engagement' : ' scheduled'}
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddContent(day.date);
                      }}
                      className="w-6 h-6 text-gray-500 hover:text-quantum-blue"
                      data-testid={`button-add-content-${day.date}`}
                    >
                      <i className="fas fa-plus text-lg"></i>
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Legend */}
        <div className="flex items-center justify-center space-x-6 mt-6 p-4 rounded-lg glass-effect">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-quantum-blue to-caribbean-teal"></div>
            <span className="text-sm text-gray-400">Standard Content</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-coral-pink to-quantum-purple"></div>
            <span className="text-sm text-gray-400">High Engagement</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-gray-600"></div>
            <span className="text-sm text-gray-400">No Content</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
