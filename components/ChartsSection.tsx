
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { UserData } from '../types';

interface ChartsSectionProps {
  userData: UserData;
  mode: 'today' | 'weekly';
}

const ChartsSection: React.FC<ChartsSectionProps> = ({ userData, mode }) => {
  // Generate slightly randomized weekly data for the visual
  const weeklyData = [
    { name: 'Mon', screen: 6, productive: 4, sleep: 7 },
    { name: 'Tue', screen: 5, productive: 5, sleep: 8 },
    { name: 'Wed', screen: 8, productive: 3, sleep: 6 },
    { name: 'Thu', screen: 4, productive: 6, sleep: 7.5 },
    { name: 'Fri', screen: 9, productive: 2, sleep: 5.5 },
    { name: 'Sat', screen: 10, productive: 1, sleep: 9 },
    { name: 'Today', screen: userData.totalScreenTime, productive: userData.productiveHours, sleep: userData.sleepHours },
  ];

  const todayData = [
    { name: 'Social', hours: userData.socialMedia, color: '#3B82F6' },
    { name: 'Productive', hours: userData.productiveHours, color: '#10B981' },
    { name: 'Other Apps', hours: userData.otherApps, color: '#94A3B8' },
    { name: 'Sleep', hours: userData.sleepHours, color: '#818CF8' },
  ];

  const radarData = [
    { subject: 'Sleep', A: (userData.sleepHours / 8) * 100, fullMark: 100 },
    { subject: 'Study', A: (userData.productiveHours / 6) * 100, fullMark: 100 },
    { subject: 'Social', A: Math.max(0, 100 - (userData.socialMedia / 4) * 100), fullMark: 100 },
    { subject: 'Total Use', A: Math.max(0, 100 - (userData.totalScreenTime / 10) * 100), fullMark: 100 },
    { subject: 'Balance', A: 85, fullMark: 100 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[350px]">
      <div className="w-full h-full">
        <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">
          {mode === 'today' ? 'Daily Allocation' : 'Weekly Trends'}
        </h4>
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'today' ? (
            <BarChart data={todayData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="hours" radius={[6, 6, 0, 0]} barSize={40}>
                {todayData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="screen" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Screen Time" />
              <Bar dataKey="productive" fill="#10B981" radius={[4, 4, 0, 0]} name="Productive" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="w-full h-full border-l border-slate-50 pl-0 md:pl-8">
        <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Balance Radar</h4>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Student Habits"
              dataKey="A"
              stroke="#2563EB"
              fill="#2563EB"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartsSection;
