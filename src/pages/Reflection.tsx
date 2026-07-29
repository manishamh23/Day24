import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DailyReflection } from '../types';
import { BookOpen, CheckCircle, Save, Trash2 } from 'lucide-react';

export const Reflection: React.FC = () => {
  const [reflections, setReflections] = useLocalStorage<DailyReflection[]>('day24_reflections', []);
  const todayStr = new Date().toISOString().split('T')[0];

  const [accomplished, setAccomplished] = useState('');
  const [tookMoreTime, setTookMoreTime] = useState('');
  const [changeTomorrow, setChangeTomorrow] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    const newReflection: DailyReflection = {
      date: todayStr,
      accomplished,
      tookMoreTime,
      changeTomorrow
    };

    const filtered = reflections.filter(r => r.date !== todayStr);
    setReflections([newReflection, ...filtered]);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const deleteReflection = (dateToDelete: string) => {
    setReflections(reflections.filter(r => r.date !== dateToDelete));
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Daily Reflection</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Close out your day with mindful evaluation and intentional planning for tomorrow.</p>
      </div>

      <form onSubmit={handleSaveReflection} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Reflection for {todayStr}
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              What did you accomplish today?
            </label>
            <textarea
              value={accomplished}
              onChange={(e) => setAccomplished(e.target.value)}
              placeholder="Completed algorithm problems, designed architecture..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              What took more time than expected?
            </label>
            <textarea
              value={tookMoreTime}
              onChange={(e) => setTookMoreTime(e.target.value)}
              placeholder="Debugging router bugs, social media breaks..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              What will you change tomorrow?
            </label>
            <textarea
              value={changeTomorrow}
              onChange={(e) => setChangeTomorrow(e.target.value)}
              placeholder="Wake up 30 minutes earlier, eliminate distractions..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {saved && (
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
              <CheckCircle className="w-4 h-4" /> Reflection saved successfully!
            </span>
          )}
          <button
            type="submit"
            className="ml-auto bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2.5 text-sm flex items-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" /> Save Reflection
          </button>
        </div>
      </form>

      {/* Past Reflections List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Previous Reflections History</h3>
        <div className="space-y-4">
          {reflections.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">No past reflections recorded yet.</p>
          ) : (
            reflections.map((ref, idx) => (
              <div key={idx} className="border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 relative space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{ref.date}</span>
                  <button
                    onClick={() => deleteReflection(ref.date)}
                    className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                    title="Delete reflection"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300"><strong>Accomplished:</strong> {ref.accomplished}</p>
                <p className="text-xs text-slate-700 dark:text-slate-300"><strong>Challenge:</strong> {ref.tookMoreTime}</p>
                <p className="text-xs text-slate-700 dark:text-slate-300"><strong>Tomorrow Adjustment:</strong> {ref.changeTomorrow}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};