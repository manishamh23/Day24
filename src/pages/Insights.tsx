import React, { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

interface TimeBlock {
  id: string;
  title: string;
  category: string;
  duration: number; // in hours or minutes
  type?: 'focus' | 'leak' | 'neutral';
}

export const Insights: React.FC = () => {
  const [totalFocusTime, setTotalFocusTime] = useState<string>('0h 0m');
  const [scheduleAdherence, setScheduleAdherence] = useState<number>(0);
  const [timeLeaks, setTimeLeaks] = useState<string>('0h 0m');
  const [categoryData, setCategoryData] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    // Fetch actual logged data from localStorage
    const savedBlocks = localStorage.getItem('day24_timeblocks');
    if (savedBlocks) {
      try {
        const blocks: TimeBlock[] = JSON.parse(savedBlocks);
        
        let focusMinutes = 0;
        let leakMinutes = 0;
        const categories: { [key: string]: number } = {};

        blocks.forEach((block) => {
          const duration = block.duration || 60; // default to 60 mins if not specified
          
          // Aggregate category hours
          const cat = block.category || 'General';
          categories[cat] = (categories[cat] || 0) + (duration / 60);

          // Track focus vs leaks based on category or type
          if (block.type === 'leak' || cat.toLowerCase().includes('social') || cat.toLowerCase().includes('break')) {
            leakMinutes += duration;
          } else {
            focusMinutes += duration;
          }
        });

        // Format focus time
        const fHours = Math.floor(focusMinutes / 60);
        const fMins = focusMinutes % 60;
        setTotalFocusTime(`${fHours}h ${fMins}m`);

        // Format time leaks
        const lHours = Math.floor(leakMinutes / 60);
        const lMins = leakMinutes % 60;
        setTimeLeaks(`${lHours}h ${lMins}m`);

        // Calculate a dynamic adherence score based on focus vs total blocks
        const total = focusMinutes + leakMinutes;
        const adherence = total > 0 ? Math.round((focusMinutes / total) * 100) : 100;
        setScheduleAdherence(adherence);

        setCategoryData(categories);
      } catch (err) {
        console.error('Failed to parse time blocks', err);
      }
    }
  }, []);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Time Insights & Analytics</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Real-time breakdown of your live time distribution patterns.</p>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-500" /> Total Focus Time
          </span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">{totalFocusTime}</div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Calculated from active logs
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-indigo-500" /> Schedule Adherence
          </span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">{scheduleAdherence}%</div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Efficiency ratio score</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-500" /> Detected Time Leaks
          </span>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">{timeLeaks}</div>
          <p className="text-xs text-amber-600 dark:text-amber-400">Unstructured or break intervals</p>
        </div>
      </div>

      {/* Dynamic Category Breakdown Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Live Category Time Distribution (Hours)
        </h3>

        {Object.keys(categoryData).length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            No time blocks logged yet. Start tracking your day to generate real-time analytics!
          </div>
        ) : (
          <div className="space-y-4 pt-4">
            {Object.entries(categoryData).map(([category, hours]) => (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{category}</span>
                  <span className="text-slate-500 dark:text-slate-400">{hours.toFixed(1)} hrs</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (hours / 24) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};