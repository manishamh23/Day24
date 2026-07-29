import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Clock, PlayCircle, Target, BarChart3, BookOpen, Settings } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'My Day', path: '/day', icon: Clock },
  { label: 'Track', path: '/track', icon: PlayCircle },
  { label: 'Goals', path: '/goals', icon: Target },
  { label: 'Insights', path: '/insights', icon: BarChart3 },
  { label: 'Reflection', path: '/reflection', icon: BookOpen },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-200">
        <h1 className="text-xl font-bold tracking-tight text-blue-600">DAY24</h1>
        <p className="text-xs text-slate-500 mt-1">Plan. Track. Understand.</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};