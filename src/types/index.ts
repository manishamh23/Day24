export type Category = string;

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface TimeBlock {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  category: Category;
  priority?: 'High' | 'Medium' | 'Low';
  completed: boolean;
  durationMinutes?: number;
}

export interface Activity {
  id: string;
  title: string;
  category: Category;
  durationMinutes?: number;
  durationSeconds?: number;
  timestamp?: string;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: Category;
  targetDate?: string;
  completed: boolean;
  milestones?: Milestone[];
}

export interface DailyReflection {
  date: string;
  accomplished: string;
  tookMoreTime: string;
  changeTomorrow: string;
}