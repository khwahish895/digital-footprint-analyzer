
export interface UserData {
  socialMedia: number;
  otherApps: number;
  totalScreenTime: number;
  sleepHours: number;
  productiveHours: number;
}

export interface AnalysisResults {
  productivityScore: number;
  overloadScore: 'Low' | 'Medium' | 'High';
  balanceStatus: 'Good' | 'Needs Attention' | 'At Risk';
  insights: string;
}

export interface AuthUser {
  name: string;
  email: string;
}

export enum Page {
  Landing = 'landing',
  Auth = 'auth',
  Input = 'input',
  Dashboard = 'dashboard',
  Report = 'report'
}
