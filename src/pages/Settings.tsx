import React from 'react';
import { Palette, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Application Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Customize appearance and manage local storage persistence.</p>
      </div>

      {/* Appearance & Theme */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Palette className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Appearance & Theme
        </h3>

        <div className="flex justify-between items-center pt-2">
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white text-sm">Interface Theme</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Switch between light and dark visual modes.</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </div>
    </div>
  );
};