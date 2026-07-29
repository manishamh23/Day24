import React, { useState, useEffect } from 'react';
import { calculateDayProgress, calculateProductivityScore } from '../utils/calculations';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TimeBlock, Activity } from '../types';
import { demoTimeBlocks, demoActivities } from '../data/demoData';
import { Sparkles, Clock, CheckCircle2, Play, Plus, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [timeBlocks, setTimeBlocks] = useLocalStorage<TimeBlock[]>('day24_timeblocks', demoTimeBlocks);
  const [activities, setActivities] = useLocalStorage<Activity[]>('day24_activities', demoActivities);
  const [progress, setProgress] = useState(calculateDayProgress());

  useEffect(() => {
    const timer = setInterval(() => setProgress(calculateDayProgress()), 1000);
    return () => clearInterval(timer);
  }, []);

  const completedCount = timeBlocks.filter(b => b.completed).length;
  const score = timeBlocks.length > 0 ? calculateProductivityScore(completedCount, timeBlocks.length) : 0;
  const currentActivity = activities.length > 0 ? activities[0] : null;
  const nextPendingBlock = timeBlocks.find(b => !b.completed) || timeBlocks[0];

  // Quick action: Toggle task completion directly from dashboard
  const toggleQuickComplete = (id: string) => {
    setTimeBlocks(timeBlocks.map(b => b.id === id ? { ...b, completed: !b.completed } : b));
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner with Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Good day, Creator</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your time intelligence briefing is active and running.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/day')}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" /> Plan Day
          </button>
          <button
            onClick={() => navigate('/track')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <Play className="w-4 h-4 fill-current" /> Start Focus
          </button>
        </div>
      </div>

      {/* 24-Hour Timeline Status */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">24-Hour Timeline Status</h3>
          </div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{progress.percentage}% completed</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
          <div className="bg-blue-600 dark:bg-blue-500 h-full transition-all duration-1000 rounded-full" style={{ width: `${progress.percentage}%` }} />
        </div>
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{progress.passedHoursFormatted} Passed</span>
          <span>{progress.remainingHoursFormatted} Remaining</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Dynamic Score Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">Today's Score</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">{score}</span>
              <span className="text-slate-400 text-sm">/100</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">{completedCount} of {timeBlocks.length} tasks completed</p>
        </div>

        {/* Dynamic Active Focus Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">Active Focus</span>
            <h4 className="font-semibold text-lg mt-2 text-slate-900 dark:text-white truncate">
              {currentActivity ? currentActivity.title : 'No active activity'}
            </h4>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Category: {currentActivity ? currentActivity.category : 'None'}
          </div>
        </div>

        {/* Dynamic Next Best Action Card */}
        <div className="bg-blue-600 dark:bg-blue-700 text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-blue-200 text-xs font-medium uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Next Best Action
            </div>
            <h4 className="font-semibold text-lg mt-2">
              {nextPendingBlock ? nextPendingBlock.title : 'All tasks completed!'}
            </h4>
          </div>
          <p className="text-xs text-blue-100 mt-4 opacity-90">
            {nextPendingBlock 
              ? `Priority: ${nextPendingBlock.priority} • Scheduled at ${nextPendingBlock.startTime}` 
              : 'Enjoy the rest of your day.'}
          </p>
        </div>
      </div>

      {/* Interactive Quick Task Checklist widget */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500" /> Quick Task Checklist
        </h3>
        <div className="space-y-2">
          {timeBlocks.slice(0, 3).map(block => (
            <div key={block.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <button onClick={() => toggleQuickComplete(block.id)} className="text-blue-600 dark:text-blue-400">
                  {block.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />}
                </button>
                <span className={`text-sm font-medium text-slate-800 dark:text-slate-200 ${block.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                  {block.title}
                </span>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300">
                {block.startTime}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};