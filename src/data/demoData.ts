import { TimeBlock, Activity, Goal } from '../types';

export const demoTimeBlocks: TimeBlock[] = [
  { id: 'tb-1', title: 'Deep Sleep', category: 'Sleep', startTime: '00:00', endTime: '07:30', durationMinutes: 450, priority: 'High', completed: true },
  { id: 'tb-2', title: 'DSA Practice', category: 'Study', startTime: '09:00', endTime: '11:30', durationMinutes: 150, priority: 'High', completed: false }
];

export const demoActivities: Activity[] = [
  { id: 'act-1', title: 'LeetCode Arrays', category: 'Study', durationMinutes: 90, timestamp: '09:00 AM' }
];

export const demoGoals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Crack Software Engineering Placement',
    description: 'Master data structures, algorithms, and build production-grade frontend apps.',
    category: 'Study',
    targetDate: '2026-12-31',
    completed: false,
    milestones: [
      { id: 'm-1', title: 'Complete Array & Strings Module', completed: true },
      { id: 'm-2', title: 'Build 3 React Portfolio Projects', completed: false }
    ]
  }
];