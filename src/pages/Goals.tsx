import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Goal } from '../types';
import { demoGoals } from '../data/demoData';
import { Target, Plus, CheckCircle2, Trash2 } from 'lucide-react';

export const Goals: React.FC = () => {
  const [goals, setGoals] = useLocalStorage<Goal[]>('day24_goals', demoGoals);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Career' | 'Health' | 'Coding' | 'Personal'>('Career');

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newGoal: Goal = {
      id: Date.now().toString(),
      title,
      category,
      completed: false,
    };

    setGoals([...goals, newGoal]);
    setTitle('');
  };

  const toggleGoal = (id: string) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Long-term Goals</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Set milestones and track your major objectives.</p>
      </div>

      <form onSubmit={handleAddGoal} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Create New Goal
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">Goal Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Master System Design..."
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
              <option value="Career">Career</option>
              <option value="Coding">Coding</option>
              <option value="Health">Health</option>
              <option value="Personal">Personal</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl py-3 text-sm flex items-center justify-center gap-2 transition-colors mt-2"
        >
          <Plus className="w-4 h-4" /> Add Goal
        </button>
      </form>

      {/* Goals List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Active Objectives</h3>
        <div className="space-y-3">
          {goals.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">No goals defined yet.</p>
          ) : (
            goals.map((goal) => (
              <div key={goal.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleGoal(goal.id)} className="text-blue-600 dark:text-blue-400">
                    {goal.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />}
                  </button>
                  <span className={`text-sm font-medium text-slate-900 dark:text-white ${goal.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                    {goal.title}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300">
                    {goal.category}
                  </span>
                  <button onClick={() => deleteGoal(goal.id)} className="text-slate-400 hover:text-rose-600 transition-colors">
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