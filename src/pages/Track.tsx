import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Activity } from '../types';
import { demoActivities } from '../data/demoData';
import { Timer, Play, Plus, Trash2 } from 'lucide-react';

export const Track: React.FC = () => {
  const [activities, setActivities] = useLocalStorage<Activity[]>('day24_activities', demoActivities);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Coding' | 'Study' | 'Meeting' | 'Break'>('Coding');
  const [durationMinutes, setDurationMinutes] = useState(30);

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newActivity: Activity = {
      id: Date.now().toString(),
      title,
      category,
      durationMinutes,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setActivities([newActivity, ...activities]);
    setTitle('');
  };

  const deleteActivity = (id: string) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Activity Tracker</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Log focused deep work sessions and track your active time blocks.</p>
      </div>

      <form onSubmit={handleAddActivity} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Timer className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Start New Activity
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Activity Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., React Component Build..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Category</label>
            <select
              value={category}
              onChange={(e: any) => setCategory(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Coding">Coding</option>
              <option value="Study">Study</option>
              <option value="Meeting">Meeting</option>
              <option value="Break">Break</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Duration (Minutes)</label>
            <input
              type="number"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={5}
              step={5}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl py-3 text-sm flex items-center justify-center gap-2 transition-colors mt-2"
        >
          <Play className="w-4 h-4 fill-current" /> Log Activity Session
        </button>
      </form>

      {/* History List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Recent Activities Log</h3>
        <div className="space-y-3">
          {activities.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">No activities recorded yet.</p>
          ) : (
            activities.map((act) => (
              <div key={act.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div>
                  <h4 className="font-medium text-sm text-slate-900 dark:text-white">{act.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Logged at {act.timestamp} • <span className="font-medium text-blue-600 dark:text-blue-400">{act.category}</span>
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300">
                    {act.durationMinutes} mins
                  </span>
                  <button onClick={() => deleteActivity(act.id)} className="text-slate-400 hover:text-rose-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};