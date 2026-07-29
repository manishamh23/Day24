import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TimeBlock } from '../types';
import { demoTimeBlocks } from '../data/demoData';
import { Calendar as CalendarIcon, Plus, CheckCircle2, Clock, Trash2 } from 'lucide-react';

export const MyDay: React.FC = () => {
  const [timeBlocks, setTimeBlocks] = useLocalStorage<TimeBlock[]>('day24_timeblocks', demoTimeBlocks);
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [category, setCategory] = useState<'Deep Work' | 'Shallow Work' | 'Break' | 'Learning'>('Deep Work');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newBlock: TimeBlock = {
      id: Date.now().toString(),
      title,
      startTime,
      endTime,
      category,
      priority,
      completed: false,
    };

    setTimeBlocks([...timeBlocks, newBlock]);
    setTitle('');
  };

  const toggleComplete = (id: string) => {
    setTimeBlocks(timeBlocks.map(b => b.id === id ? { ...b, completed: !b.completed } : b));
  };

  const deleteBlock = (id: string) => {
    setTimeBlocks(timeBlocks.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Plan Your Day</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Organize your schedule into structured time blocks and maintain peak focus.</p>
      </div>

      <form onSubmit={handleAddBlock} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Add New Time Block
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Task Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Algorithm practice..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Start</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">End</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Category</label>
            <select
              value={category}
              onChange={(e: any) => setCategory(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Deep Work">Deep Work</option>
              <option value="Shallow Work">Shallow Work</option>
              <option value="Learning">Learning</option>
              <option value="Break">Break</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Priority</label>
            <select
              value={priority}
              onChange={(e: any) => setPriority(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl py-3 text-sm flex items-center justify-center gap-2 transition-colors mt-2"
        >
          <Plus className="w-4 h-4" /> Add Time Block
        </button>
      </form>

      {/* Time Blocks List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Today's Schedule</h3>
        <div className="space-y-3">
          {timeBlocks.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">No time blocks scheduled for today yet.</p>
          ) : (
            timeBlocks.map((block) => (
              <div
                key={block.id}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  block.completed
                    ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-75'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleComplete(block.id)} className="text-blue-600 dark:text-blue-400">
                    {block.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                    )}
                  </button>
                  <div>
                    <h4 className={`font-medium text-sm text-slate-900 dark:text-white ${block.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                      {block.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <Clock className="w-3.5 h-3.5" /> {block.startTime} - {block.endTime} • <span className="font-medium text-blue-600 dark:text-blue-400">{block.category}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    block.priority === 'High' ? 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-300' :
                    block.priority === 'Medium' ? 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-300' :
                    'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}>
                    {block.priority}
                  </span>
                  <button onClick={() => deleteBlock(block.id)} className="text-slate-400 hover:text-rose-600 transition-colors">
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