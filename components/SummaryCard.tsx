
import React from 'react';
import { Target, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string;
  description: string;
  type: 'score' | 'status';
  level: 'success' | 'warning' | 'danger';
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, description, type, level }) => {
  const getColors = () => {
    switch(level) {
      case 'success': return { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100', icon: <ShieldCheck className="text-green-600" /> };
      case 'warning': return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100', icon: <AlertTriangle className="text-amber-600" /> };
      case 'danger': return { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100', icon: <Activity className="text-red-600" /> };
      default: return { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', icon: <Target className="text-blue-600" /> };
    }
  };

  const colors = getColors();

  return (
    <div className={`p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-start transition-all hover:shadow-md`}>
      <div className={`p-2 rounded-xl mb-4 ${colors.bg}`}>
        {colors.icon}
      </div>
      <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
      <div className={`text-3xl font-bold mb-2 ${colors.text}`}>
        {value}
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default SummaryCard;
